## Why

Não existe atualmente nenhuma ferramenta no projeto para baixar e analisar vídeos de contas públicas do Instagram via linha de comando. A necessidade é ter um CLI simples que permita extrair, ranquear e baixar vídeos de forma automatizada, sem depender de interfaces gráficas ou ferramentas pagas.

## What Changes

- Novo CLI executável (`instagram-extractor`) com suporte a flags e subcomandos
- Comando principal para baixar vídeos de uma conta pública do Instagram
- Flag `--account` (ou `-a`) para especificar o username da conta alvo
- Flag `--limit` (ou `-n`) para controlar a quantidade de vídeos baixados (padrão: 10)
- Flag `--output` (ou `-o`) para definir o diretório de destino (padrão: `./output`)
- Flag `--sort` para ordenar por `views` ou `likes` antes do download
- Comando `--help` com descrição de todas as flags e exemplo de uso real (conta da NASA)
- Download dos vídeos ranqueados para o diretório de saída com nome de arquivo informativo

## Capabilities

### New Capabilities

- `cli-interface`: Interface de linha de comando com flags, help e exemplo de uso
- `instagram-scraper`: Extração de metadados de vídeos (views, likes, URL) de contas públicas
- `video-ranker`: Ordenação e ranking de vídeos por views ou likes
- `video-downloader`: Download dos vídeos ranqueados para diretório local

### Modified Capabilities

<!-- Nenhuma capability existente será modificada — projeto está em estado inicial -->

## Impact

- Dependências novas: biblioteca de scraping do Instagram (ex: `instaloader` via CLI ou `instagram-scraper` npm), biblioteca de download de vídeo (ex: `yt-dlp` ou equivalente), parser de argumentos CLI (`commander` ou `yargs`)
- Criação do ponto de entrada `src/index.js` como executável CLI
- Diretório `output/` criado automaticamente no momento do download
- Sem API pública oficial: scraping de contas públicas, sujeito a limitações de rate-limit do Instagram
