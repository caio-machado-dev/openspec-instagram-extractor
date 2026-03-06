## ADDED Requirements

### Requirement: CLI aceita flag de conta obrigatória
O sistema SHALL exigir o flag `--account` (alias `-a`) com o username da conta Instagram. Sem ele, o CLI SHALL exibir mensagem de erro e encerrar com código de saída 1.

#### Scenario: Flag de conta fornecida
- **WHEN** usuário executa `instagram-extractor --account nasa`
- **THEN** o CLI inicia o processo de scraping para a conta `nasa`

#### Scenario: Flag de conta ausente
- **WHEN** usuário executa `instagram-extractor` sem `--account`
- **THEN** o CLI exibe `Error: --account is required` e encerra com exit code 1

### Requirement: CLI aceita flag de limite de vídeos
O sistema SHALL aceitar o flag `--limit` (alias `-n`) com valor numérico inteiro positivo. O valor padrão SHALL ser `10`.

#### Scenario: Limite especificado pelo usuário
- **WHEN** usuário executa `instagram-extractor --account nasa --limit 5`
- **THEN** o CLI baixa no máximo 5 vídeos

#### Scenario: Limite não especificado
- **WHEN** usuário executa `instagram-extractor --account nasa` sem `--limit`
- **THEN** o CLI usa o limite padrão de 10 vídeos

#### Scenario: Limite com valor inválido
- **WHEN** usuário passa `--limit abc` ou `--limit -1`
- **THEN** o CLI exibe `Error: --limit must be a positive integer` e encerra com exit code 1

### Requirement: CLI aceita flag de diretório de saída
O sistema SHALL aceitar o flag `--output` (alias `-o`) com caminho para diretório. O valor padrão SHALL ser `./output`.

#### Scenario: Diretório customizado especificado
- **WHEN** usuário executa `instagram-extractor --account nasa --output ./meus-videos`
- **THEN** os vídeos são salvos em `./meus-videos/`

#### Scenario: Diretório padrão usado
- **WHEN** usuário não especifica `--output`
- **THEN** os vídeos são salvos em `./output/`

### Requirement: CLI aceita flag de ordenação
O sistema SHALL aceitar o flag `--sort` com valores `views` ou `likes`. O valor padrão SHALL ser `views`.

#### Scenario: Ordenação por likes
- **WHEN** usuário executa `instagram-extractor --account nasa --sort likes`
- **THEN** o CLI ranqueia e baixa os vídeos com mais likes primeiro

#### Scenario: Valor de sort inválido
- **WHEN** usuário passa `--sort comments`
- **THEN** o CLI exibe `Error: --sort must be "views" or "likes"` e encerra com exit code 1

### Requirement: CLI exibe help completo com exemplo de uso
O sistema SHALL exibir help via `--help` ou `-h` com: descrição, todas as flags disponíveis com valores padrão, e um exemplo de uso real usando a conta `nasa`.

#### Scenario: Help exibido
- **WHEN** usuário executa `instagram-extractor --help`
- **THEN** o CLI exibe todas as flags documentadas e o exemplo: `instagram-extractor --account nasa --limit 5 --sort views`

### Requirement: CLI verifica presença do yt-dlp no PATH
O sistema SHALL verificar se `yt-dlp` está disponível no PATH antes de iniciar qualquer operação. Se ausente, SHALL exibir instruções de instalação e encerrar com exit code 1.

#### Scenario: yt-dlp ausente
- **WHEN** `yt-dlp` não está instalado no sistema
- **THEN** o CLI exibe `Error: yt-dlp not found. Install it from https://github.com/yt-dlp/yt-dlp` e encerra
