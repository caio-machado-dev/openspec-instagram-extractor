# instagram-extractor

CLI em Node.js para extrair, ranquear e baixar os melhores vídeos de contas públicas do Instagram via linha de comando.

---

## Visão Geral

O `instagram-extractor` resolve um problema prático: não existe uma forma simples de baixar automaticamente os vídeos mais populares de um perfil público do Instagram sem depender de interfaces gráficas ou ferramentas pagas.

Esta ferramenta:
1. **Escaneia** os posts mais recentes de um perfil público
2. **Coleta metadados** (views, likes, data de publicação)
3. **Ranqueia** os vídeos por views ou likes
4. **Baixa** os top N vídeos para um diretório local

---

## Arquitetura

```
src/
├── index.js                  ← Entry point: parse de args e orquestração do fluxo
├── scraper.js                ← Extração de metadados via instaloader (Python)
├── ranker.js                 ← Ordenação e ranking dos vídeos
├── downloader.js             ← Download dos vídeos via yt-dlp
├── utils.js                  ← Helpers: detecção de executáveis, formatação
└── instaloader_helper.py     ← Script Python que usa instaloader para scraping
```

Cada módulo é independente e tem responsabilidade única:

| Módulo | Responsabilidade |
|--------|-----------------|
| `index.js` | Valida argumentos CLI, verifica dependências, orquestra o fluxo |
| `scraper.js` | Invoca o helper Python, parseia JSON lines de saída |
| `instaloader_helper.py` | Acessa Instagram via instaloader, emite metadados como JSON lines |
| `ranker.js` | Ordena array de vídeos, aplica limite, exibe tabela de ranking |
| `downloader.js` | Baixa cada vídeo com yt-dlp, gerencia nomes de arquivo e erros |
| `utils.js` | Detecta executáveis Python/yt-dlp, formata datas, sanitiza nomes |

### Fluxo de Dados

```
CLI args
    │
    ▼
index.js ──► scraper.js ──► instaloader_helper.py ──► Instagram (instaloader)
                │
                ▼ array de vídeos com metadados
            ranker.js  ──► tabela de ranking no terminal
                │
                ▼ top N vídeos
           downloader.js ──► yt-dlp ──► arquivos .mp4 no diretório de saída
```

---

## Pré-requisitos

| Dependência | Finalidade | Como instalar |
|-------------|-----------|---------------|
| Node.js 18+ | Runtime da aplicação | https://nodejs.org |
| Python 3.8+ | Runtime do helper de scraping | https://python.org ou `winget install Python.Python.3` |
| instaloader | Scraping do Instagram | `pip install instaloader` |
| yt-dlp | Download dos vídeos | `winget install yt-dlp` |

---

## Instalação

```bash
# 1. Clone ou baixe o repositório
cd instagram-extractor

# 2. Instale dependências Node.js
npm install

# 3. Instale dependências Python
pip install instaloader
```

---

## Autenticação

O Instagram bloqueia requisições sem login. É necessário criar uma sessão do instaloader uma única vez:

```bash
py -m instaloader --login=seu_usuario_instagram
```

Será solicitado sua senha e código 2FA (se ativo). A sessão é salva localmente em:
- Windows: `C:\Users\<usuario>\AppData\Local\Instaloader\session-<usuario>`
- Linux/Mac: `~/.config/instaloader/session-<usuario>`

Você só precisa fazer isso uma vez. A sessão persiste entre execuções.

---

## Uso

### Sintaxe

```bash
node src/index.js --account <username> [opções]
```

### Opções

| Flag | Alias | Padrão | Descrição |
|------|-------|--------|-----------|
| `--account` | `-a` | (obrigatório) | Username do Instagram |
| `--limit` | `-n` | `10` | Número de vídeos a baixar |
| `--output` | `-o` | `./output` | Diretório de destino |
| `--sort` | — | `views` | Ordenar por `views` ou `likes` |
| `--session` | — | — | Username da sessão instaloader para autenticação |

### Exemplos

```bash
# Top 5 vídeos da NASA por views (com sessão)
node src/index.js --account nasa --limit 5 --sort views --session caio.terto

# Top 10 vídeos por likes, salvos em pasta personalizada
node src/index.js --account nasa --limit 10 --sort likes --output ./nasa-videos --session caio.terto

# Ver ajuda
node src/index.js --help
```

### Saída esperada

```
Fetching videos from @nasa...
Loaded session for caio.terto.
Scanning up to 15 most recent posts...
  Scanned 15/15 posts, 8 video(s) found...
Done. Found 8 video(s) in 15 posts scanned.

Top 5 videos ranked by Views:
──────────────────────────────────────────────────────────────────────
#   ID            Date          Views         Likes
──────────────────────────────────────────────────────────────────────
1   ABC123456789  2024-03-01    4500000       98000
2   DEF987654321  2024-02-15    3200000       74000
3   GHI111222333  2024-01-30    2800000       61000
4   JKL444555666  2024-01-10    1900000       43000
5   MNO777888999  2023-12-20    1500000       35000
──────────────────────────────────────────────────────────────────────

Downloading [1/5] nasa_20240301_ABC123456789.mp4...
Downloading [2/5] nasa_20240215_DEF987654321.mp4...
...
Downloaded 5 video(s) to ./output/
```

### Formato dos arquivos de saída

```
<account>_<YYYYMMDD>_<shortcode>.mp4

Exemplo: nasa_20240301_ABC123456789.mp4
```

---

## Tratamento de Erros

| Situação | Comportamento |
|----------|--------------|
| `--account` não informado | Exibe erro e encerra com exit code 1 |
| `--limit` inválido (não-numérico ou negativo) | Exibe erro e encerra com exit code 1 |
| `--sort` com valor inválido | Exibe erro e encerra com exit code 1 |
| Python não instalado | Exibe erro com instruções de instalação |
| instaloader não instalado | Exibe erro com instrução `pip install instaloader` |
| yt-dlp não instalado | Exibe erro com instrução `winget install yt-dlp` |
| Conta inexistente | Exibe `Error: Profile @<username> not found` |
| Sessão não encontrada | Avisa e continua sem autenticação (pode falhar) |
| Falha no download de vídeo individual | Avisa e continua com os próximos |
| Arquivo já existente | Pula com aviso `Skipping <filename> (already exists)` |

---

## Detalhes de Implementação

### Por que instaloader em vez de yt-dlp para scraping?

O `yt-dlp` foi a escolha original para scraping, mas o extractor do Instagram foi marcado como **broken** na versão `stable@2026.03.03`. O `instaloader` é uma biblioteca Python mantida ativamente e especificamente focada no Instagram, sendo mais resiliente a mudanças na plataforma.

O `yt-dlp` é mantido apenas para o **download dos vídeos** (URLs individuais de posts), onde ainda funciona corretamente.

### Limite de posts escaneados

Para evitar escanear milhares de posts em contas grandes (ex: NASA tem 3000+ posts), o helper escaneia apenas `max(limit * 3, 30)` posts recentes. Isso garante um pool suficiente para ranking sem tempo de execução excessivo.

### Detecção de Python no Windows

O Windows usa o comando `py` (Python Launcher) em vez de `python` ou `python3`. O `utils.js` tenta os três em sequência: `py`, `python`, `python3`.

---

## Estrutura do OpenSpec

Este projeto foi desenvolvido seguindo o processo **OpenSpec**, uma metodologia de desenvolvimento guiado por especificação. Para entender como a feature foi planejada e implementada, consulte:

```
openspec/
└── changes/
    └── baixar-videos-instagram/
        ├── proposal.md      ← Por que e o que muda
        ├── design.md        ← Decisões técnicas e arquitetura
        ├── tasks.md         ← Checklist de implementação
        └── specs/
            ├── cli-interface/spec.md
            ├── instagram-scraper/spec.md
            ├── video-ranker/spec.md
            └── video-downloader/spec.md
```

---

## Limitações Conhecidas

- Funciona apenas para contas públicas
- O número de posts escaneados é limitado (posts mais antigos podem ter mais views)
- Sujeito a mudanças no Instagram que podem quebrar o scraping
- Não suporta Stories ou conteúdo efêmero
- Rate limiting pode causar lentidão em contas com muitos posts
