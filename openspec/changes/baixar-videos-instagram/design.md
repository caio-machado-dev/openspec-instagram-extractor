## Context

O projeto `instagram-extractor` é um CLI Node.js em estado inicial (apenas `package.json` e `src/index.js` vazio). O objetivo é construir uma ferramenta de linha de comando que scrape vídeos de contas públicas do Instagram, ranqueie-os por views ou likes, e baixe os melhores para um diretório local.

A principal restrição é que o Instagram não oferece API pública para consumo de conteúdo de terceiros. O scraping precisa contornar isso usando ferramentas já estabelecidas pela comunidade.

## Goals / Non-Goals

**Goals:**
- CLI funcional com flags documentadas e help com exemplo de uso (conta da NASA)
- Scraping de metadados de vídeos (views, likes, URL) de contas públicas
- Ranking dos vídeos por views ou likes
- Download dos top N vídeos para diretório configurável
- Zero configuração obrigatória além do username da conta

**Non-Goals:**
- Autenticação com conta Instagram (apenas contas públicas)
- Download de Stories, Reels em formato diferente de vídeo, ou fotos
- Interface gráfica ou web
- Armazenamento persistente de histórico de downloads
- Suporte a múltiplas contas simultaneamente num único comando

## Decisions

### 1. Scraping: `instaloader` via child_process (CLI Python) ou biblioteca Node.js?

**Decisão**: Usar `yt-dlp` (executável externo) como motor de download e scraping.

**Rationale**: `yt-dlp` é amplamente mantido, suporta Instagram publicamente, extrai metadados (views, likes) e faz download em uma única ferramenta. Alternativas Node.js puras (`instagram-scraper`, `instafetch`) quebram frequentemente com mudanças do Instagram. `yt-dlp` tem histórico de manutenção ativa.

**Trade-off**: Requer `yt-dlp` instalado no sistema do usuário (dependência externa). Mitigação: verificar presença no PATH na inicialização e instruir o usuário no help.

### 2. Parser CLI: `commander` vs `yargs` vs `minimist`

**Decisão**: `commander` (npm package).

**Rationale**: API declarativa, geração automática de help, suporte a subcomandos e aliases de flags. Menor overhead que `yargs`, mais ergonômico que `minimist`. É o padrão de facto para CLIs Node.js modernos.

### 3. Arquitetura de módulos

```
src/
  index.js          ← entry point, parse CLI args
  scraper.js        ← chama yt-dlp para extrair metadados JSON
  ranker.js         ← ordena array de vídeos por views/likes
  downloader.js     ← chama yt-dlp para baixar arquivo de vídeo
  utils.js          ← helpers (criar diretório, formatar nome de arquivo)
```

Cada módulo é independente e testável isoladamente.

### 4. Formato de metadados intermediário

Antes do download, o scraper coleta todos os metadados disponíveis e retorna um array de objetos:
```json
[
  {
    "id": "ABC123",
    "url": "https://www.instagram.com/p/ABC123/",
    "views": 1500000,
    "likes": 45000,
    "timestamp": "2024-01-15",
    "filename": "nasa_20240115_ABC123.mp4"
  }
]
```
O ranker opera sobre esse array e o downloader recebe os top N itens.

### 5. Nome de arquivo de saída

Formato: `<account>_<date>_<id>.mp4`

Exemplo: `nasa_20240115_ABC123.mp4`

Evita colisões, facilita identificação por conta e data.

## Risks / Trade-offs

- **Rate limiting do Instagram** → Mitigação: adicionar delay entre requests (configurável internamente, ~2s)
- **Mudanças na estrutura do Instagram** → Mitigação: dependência em `yt-dlp` que tem updates frequentes; usuário deve manter `yt-dlp` atualizado
- **Metadados de views indisponíveis** → Mitigação: fallback para ordenar por likes se views = 0; avisar o usuário
- **yt-dlp não instalado** → Mitigação: verificar no startup e exibir mensagem clara de instalação
- **Contas privadas** → Fora de escopo; exibir erro claro se conta não for pública
