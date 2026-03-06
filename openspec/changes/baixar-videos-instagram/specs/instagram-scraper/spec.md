## ADDED Requirements

### Requirement: Scraper extrai lista de vídeos de conta pública
O sistema SHALL usar `yt-dlp` para extrair metadados de todos os vídeos disponíveis de uma conta pública do Instagram, retornando um array de objetos com id, url, views, likes, timestamp.

#### Scenario: Conta pública com vídeos
- **WHEN** scraper recebe username `nasa`
- **THEN** retorna array de objetos com campos `id`, `url`, `views`, `likes`, `timestamp` para cada vídeo encontrado

#### Scenario: Conta sem vídeos
- **WHEN** scraper recebe username de conta sem posts de vídeo
- **THEN** retorna array vazio e exibe aviso `No videos found for account <username>`

### Requirement: Scraper trata conta privada ou inexistente
O sistema SHALL detectar quando uma conta é privada ou não existe e SHALL encerrar com mensagem de erro clara.

#### Scenario: Conta privada
- **WHEN** scraper tenta acessar conta privada
- **THEN** exibe `Error: Account <username> is private or does not exist` e encerra com exit code 1

#### Scenario: Conta inexistente
- **WHEN** username não corresponde a nenhuma conta
- **THEN** exibe `Error: Account <username> not found` e encerra com exit code 1

### Requirement: Scraper aplica delay entre requisições
O sistema SHALL aguardar pelo menos 2 segundos entre chamadas à API do Instagram para evitar rate limiting.

#### Scenario: Múltiplas páginas de vídeos
- **WHEN** conta tem mais de 12 vídeos (paginação necessária)
- **THEN** o scraper aguarda 2 segundos entre cada página de resultados

### Requirement: Scraper exibe progresso durante extração
O sistema SHALL exibir feedback de progresso no terminal enquanto coleta metadados.

#### Scenario: Extração em andamento
- **WHEN** scraping está em execução
- **THEN** terminal exibe `Fetching videos from @<username>...` com indicador de progresso
