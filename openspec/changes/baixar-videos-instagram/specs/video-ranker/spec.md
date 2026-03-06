## ADDED Requirements

### Requirement: Ranker ordena vídeos por critério especificado
O sistema SHALL ordenar o array de vídeos em ordem decrescente pelo campo `views` ou `likes` conforme o valor do flag `--sort`.

#### Scenario: Ordenação por views
- **WHEN** `--sort views` e lista de vídeos com views diferentes
- **THEN** retorna lista ordenada do maior para o menor número de views

#### Scenario: Ordenação por likes
- **WHEN** `--sort likes` e lista de vídeos com likes diferentes
- **THEN** retorna lista ordenada do maior para o menor número de likes

### Requirement: Ranker limita resultado ao top N
O sistema SHALL retornar apenas os primeiros N vídeos após a ordenação, onde N é o valor de `--limit`.

#### Scenario: Lista com mais vídeos que o limite
- **WHEN** 50 vídeos disponíveis e `--limit 5`
- **THEN** retorna apenas os 5 vídeos com maior pontuação

#### Scenario: Lista com menos vídeos que o limite
- **WHEN** 3 vídeos disponíveis e `--limit 10`
- **THEN** retorna todos os 3 vídeos e exibe aviso `Only 3 videos available, downloading all`

### Requirement: Ranker trata empate em views/likes
O sistema SHALL usar timestamp como critério de desempate (mais recente primeiro).

#### Scenario: Vídeos com mesmo número de views
- **WHEN** dois vídeos têm exatamente o mesmo número de views
- **THEN** o vídeo mais recente aparece primeiro no ranking

### Requirement: Ranker exibe tabela de ranking antes do download
O sistema SHALL exibir no terminal uma tabela com os top N vídeos antes de iniciar o download, mostrando posição, id, data, views e likes.

#### Scenario: Ranking exibido
- **WHEN** ranking calculado com 5 vídeos
- **THEN** terminal exibe tabela com colunas `#`, `ID`, `Date`, `Views`, `Likes` para os 5 vídeos
