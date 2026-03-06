## ADDED Requirements

### Requirement: Downloader cria diretório de saída automaticamente
O sistema SHALL criar o diretório de saída se ele não existir antes de iniciar o download.

#### Scenario: Diretório não existe
- **WHEN** `--output ./meus-videos` e o diretório não existe
- **THEN** o sistema cria `./meus-videos/` automaticamente antes de baixar

#### Scenario: Diretório já existe
- **WHEN** diretório de saída já existe
- **THEN** o sistema usa o diretório existente sem erro

### Requirement: Downloader baixa cada vídeo do ranking
O sistema SHALL baixar cada vídeo do top N usando `yt-dlp`, salvando no formato `.mp4` no diretório de saída.

#### Scenario: Download bem-sucedido
- **WHEN** downloader recebe URL válida de vídeo Instagram
- **THEN** salva arquivo `.mp4` no diretório de saída com nome no formato `<account>_<date>_<id>.mp4`

#### Scenario: Download falha
- **WHEN** download de um vídeo específico falha (rede, vídeo removido)
- **THEN** exibe aviso `Warning: Failed to download <id>, skipping` e continua para o próximo vídeo

### Requirement: Downloader exibe progresso por vídeo
O sistema SHALL exibir feedback de progresso para cada vídeo sendo baixado.

#### Scenario: Download em andamento
- **WHEN** download de vídeo iniciado
- **THEN** terminal exibe `Downloading [1/5] nasa_20240115_ABC123.mp4...`

#### Scenario: Download concluído
- **WHEN** todos os downloads finalizados
- **THEN** terminal exibe resumo: `Downloaded N videos to <output-dir>/`

### Requirement: Downloader evita re-download de vídeos já existentes
O sistema SHALL verificar se o arquivo de destino já existe e SHALL pular o download nesse caso.

#### Scenario: Arquivo já existe no diretório de saída
- **WHEN** arquivo `nasa_20240115_ABC123.mp4` já existe em `./output/`
- **THEN** exibe `Skipping nasa_20240115_ABC123.mp4 (already exists)` e passa para o próximo
