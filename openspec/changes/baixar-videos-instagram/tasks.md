## 1. Setup do Projeto

- [x] 1.1 Instalar dependências: `commander` (CLI parser) via npm
- [x] 1.2 Configurar `package.json` com campo `bin` apontando para `src/index.js`
- [x] 1.3 Adicionar shebang `#!/usr/bin/env node` ao `src/index.js`
- [x] 1.4 Criar estrutura de arquivos: `src/scraper.js`, `src/ranker.js`, `src/downloader.js`, `src/utils.js`

## 2. CLI Interface (`src/index.js`)

- [x] 2.1 Configurar `commander` com nome, descrição e versão do programa
- [x] 2.2 Adicionar flag `--account` / `-a` como obrigatória com validação
- [x] 2.3 Adicionar flag `--limit` / `-n` com padrão 10 e validação de inteiro positivo
- [x] 2.4 Adicionar flag `--output` / `-o` com padrão `./output`
- [x] 2.5 Adicionar flag `--sort` com valores permitidos `views` | `likes` e padrão `views`
- [x] 2.6 Implementar verificação de presença do `yt-dlp` no PATH antes de executar
- [x] 2.7 Adicionar exemplo de uso no help: `instagram-extractor --account nasa --limit 5 --sort views`

## 3. Scraper (`src/scraper.js`)

- [x] 3.1 Implementar função `fetchVideos(username)` que chama `yt-dlp --dump-json` para a URL da conta
- [x] 3.2 Parsear output JSON do yt-dlp para extrair `id`, `webpage_url`, `view_count`, `like_count`, `upload_date`
- [x] 3.3 Mapear campos para formato interno: `{ id, url, views, likes, timestamp }`
- [x] 3.4 Implementar tratamento de erro para conta privada/inexistente
- [x] 3.5 Adicionar delay de 2 segundos entre requisições de paginação
- [x] 3.6 Exibir feedback de progresso durante scraping

## 4. Ranker (`src/ranker.js`)

- [x] 4.1 Implementar função `rankVideos(videos, sortBy, limit)` que ordena por `views` ou `likes` (decrescente)
- [x] 4.2 Implementar desempate por timestamp (mais recente primeiro)
- [x] 4.3 Aplicar slice para retornar apenas os top N vídeos
- [x] 4.4 Exibir tabela de ranking no terminal com colunas `#`, `ID`, `Date`, `Views`, `Likes`
- [x] 4.5 Adicionar aviso quando lista de vídeos for menor que o limite solicitado

## 5. Downloader (`src/downloader.js`)

- [x] 5.1 Implementar função `downloadVideos(videos, account, outputDir)` que itera sobre o ranking
- [x] 5.2 Criar diretório de saída automaticamente com `fs.mkdirSync(..., { recursive: true })`
- [x] 5.3 Gerar nome de arquivo no formato `<account>_<date>_<id>.mp4`
- [x] 5.4 Verificar se arquivo já existe e pular com aviso se for o caso
- [x] 5.5 Chamar `yt-dlp -o <filename> <url>` para cada vídeo
- [x] 5.6 Exibir progresso `Downloading [X/N] <filename>...` para cada vídeo
- [x] 5.7 Tratar falhas individuais de download sem encerrar o processo (continue com próximo)
- [x] 5.8 Exibir resumo final com quantidade de vídeos baixados e diretório de saída

## 6. Utils (`src/utils.js`)

- [x] 6.1 Implementar `checkYtDlp()` que verifica se `yt-dlp` está no PATH via `which`/`where`
- [x] 6.2 Implementar `formatDate(uploadDate)` que converte `YYYYMMDD` para `YYYY-MM-DD`
- [x] 6.3 Implementar `sanitizeFilename(str)` que remove caracteres inválidos de nomes de arquivo

## 7. Testes Manuais

- [x] 7.1 Executar `instagram-extractor --help` e verificar output com exemplo da NASA
- [ ] 7.2 Executar `instagram-extractor --account nasa --limit 3 --sort views` e verificar download de 3 vídeos em `./output/`
- [ ] 7.3 Testar flag `--output` com diretório customizado
- [ ] 7.4 Testar comportamento com conta inexistente
- [x] 7.5 Testar comportamento sem `yt-dlp` instalado
