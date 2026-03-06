# O Processo OpenSpec

## O que é o OpenSpec?

OpenSpec é uma metodologia de desenvolvimento guiado por especificação, projetada para estruturar a comunicação entre humanos e modelos de IA durante o desenvolvimento de software.

O problema que ele resolve é simples: quando você pede a uma IA para "construir uma feature", ela tende a tomar decisões técnicas silenciosamente, sem rastrear o raciocínio, e o resultado final muitas vezes diverge do que foi imaginado. O OpenSpec cria um contrato explícito antes do código existir.

---

## Por que usar OpenSpec com IA?

Modelos de linguagem têm memória de contexto limitada. Sem estrutura, cada conversa começa do zero — a IA não sabe quais decisões já foram tomadas, por quê certas abordagens foram descartadas, nem o que ainda falta implementar.

O OpenSpec resolve isso ao criar **artefatos persistentes** que servem como memória do projeto:

- O modelo sabe exatamente o que construir (specs)
- O modelo sabe por que certas decisões foram tomadas (design)
- O modelo sabe o que já foi feito e o que falta (tasks)
- O humano mantém controle sobre direção e prioridades

---

## Estrutura de Artefatos

Cada feature (chamada de **change**) gera quatro tipos de artefatos:

```
openspec/changes/<nome-da-feature>/
├── proposal.md       ← Por que essa mudança existe
├── design.md         ← Como será implementada (decisões técnicas)
├── specs/            ← O que o sistema deve fazer (comportamento)
│   └── <capability>/
│       └── spec.md
└── tasks.md          ← Checklist de implementação
```

### proposal.md — O "Por quê"

Define o problema a ser resolvido, as mudanças que serão feitas e o impacto esperado. É o ponto de partida antes de qualquer decisão técnica.

```markdown
## Why
Não existe ferramenta para baixar vídeos do Instagram via CLI...

## What Changes
- Novo CLI com flags --account, --limit, --sort, --output
- Download dos vídeos ranqueados para diretório local

## Impact
- Dependências externas: instaloader, yt-dlp, commander
```

### design.md — O "Como"

Documenta as decisões de arquitetura com raciocínio explícito. Cada decisão inclui alternativas consideradas, a escolha feita e o trade-off aceito.

```markdown
### Decisão: Scraping com instaloader vs yt-dlp

**Decisão**: usar yt-dlp como motor principal.
**Rationale**: amplamente mantido, suporta Instagram, extrai metadados e faz download.
**Trade-off**: dependência externa; mitigado pela verificação no startup.
```

Isso é crucial: quando a IA retoma o trabalho em uma nova sessão, ela lê o design.md e não repropõe soluções já descartadas.

### specs/ — O "O quê"

Especificações comportamentais no formato **Given/When/Then**. Descrevem o que o sistema deve fazer, não como implementar.

```markdown
### Requirement: CLI aceita flag de limite de vídeos

#### Scenario: Limite com valor inválido
- WHEN usuário passa --limit abc ou --limit -1
- THEN o CLI exibe "Error: --limit must be a positive integer" e encerra com exit code 1
```

A IA implementa para satisfazer os cenários, não para adivinhar intenções.

### tasks.md — O Progresso

Lista granular de tarefas com checkboxes. Permite que a IA retome implementação exatamente de onde parou, sem re-examinar código desnecessariamente.

```markdown
## 3. Scraper
- [x] 3.1 Implementar função fetchVideos(username)
- [x] 3.2 Parsear output JSON do yt-dlp
- [ ] 3.3 Adicionar suporte a autenticação via cookies
```

---

## O Ciclo de Trabalho

```
Ideia
  │
  ▼
openspec-propose ──► proposal.md + design.md + specs/ + tasks.md gerados
  │
  ▼
openspec-apply-change ──► IA implementa task por task, marcando [x]
  │
  ▼
Testes e ajustes
  │
  ▼
openspec-archive-change ──► Change arquivada, histórico preservado
```

### Comandos disponíveis (Claude Code skills)

| Comando | Quando usar |
|---------|------------|
| `/openspec-propose` | Para descrever uma nova feature e gerar todos os artefatos |
| `/openspec-explore` | Para pensar através de um problema antes de propor |
| `/openspec-apply-change` | Para iniciar ou continuar a implementação de uma change |
| `/openspec-archive-change` | Para finalizar e arquivar uma change completa |

---

## Exemplo Prático: instagram-extractor

Neste projeto, o OpenSpec guiou a construção de uma CLI do zero:

**1. Proposta** (`proposal.md`): identificou a ausência de uma ferramenta CLI para Instagram e definiu as quatro capabilities necessárias: `cli-interface`, `instagram-scraper`, `video-ranker`, `video-downloader`.

**2. Design** (`design.md`): documentou a decisão de usar `yt-dlp` (e depois `instaloader` quando o yt-dlp quebrou), a escolha do `commander` para parsing de CLI, a arquitetura modular em quatro arquivos, e o formato de metadados intermediário entre módulos.

**3. Specs** (`specs/*/spec.md`): cada capability tem seus próprios cenários comportamentais. Quando a IA implementou o CLI, ela implementou para satisfazer exatamente os cenários de `cli-interface/spec.md` — não mais, não menos.

**4. Tasks** (`tasks.md`): 38 tarefas distribuídas em 7 grupos. A IA implementou grupo por grupo, marcando cada tarefa concluída. Em sessões subsequentes, retomou exatamente de onde parou.

---

## Benefícios Observados

**Para o desenvolvedor:**
- Clareza sobre o que está sendo construído antes de escrever código
- Controle sobre decisões de arquitetura (você aprova, a IA executa)
- Histórico de raciocínio preservado para referência futura

**Para a IA:**
- Contexto estruturado reduz alucinações e desvios
- Tasks explícitas eliminam o problema de "o que fazer agora"
- Design documentado evita repropostas de soluções já descartadas

**Para o projeto:**
- Código gerado tem intenção rastreável
- Mudanças futuras têm base para comparação
- Onboarding facilitado — qualquer pessoa lê o design.md e entende as decisões
