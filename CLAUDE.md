# rod bot — regras para o Claude

Bookmarklet do Blip Desk. A página de instalação é `rodbot-final.html`.

## Quem usa

O dono do projeto tem TDAH: respostas **curtas**, em **pt-BR**, com tópicos e palavras simples. Nada de textão.

## Regras (não quebre)

- **Nunca edite `rodbot-final.html` nem o `javascript:` à mão.** Edite `src/js/` ou `src/pagina/instalacao.html` e rode
  `npm run build`. O HTML regerado vai **no mesmo commit** que `src/`. (Um hook bloqueia a edição manual.)
- O código é **uma função única (IIFE)** feita da concatenação dos trechos na ordem de `src/js/ordem.txt`. Não são
  módulos: tudo compartilha variáveis (`rodando`, `pausado`, `modoAtual`, `CONFIG`, `auto`…).
- `src/js/puro/` = funções sem DOM, testadas no Node (`test/unidade/`).
- **Teste primeiro**: teste que reproduz o bug → falha → corrige → passa.
- Commits em pt-BR: `fix(…): …`, `feat(…): …`, `test(…): …`, `docs: …`.
- Não apague `rodbot-anterior.html` (versão antiga que o BM ainda usa).

## Comandos

| Comando | Faz |
|---|---|
| `npm run build` | `src/` → `rodbot-final.html` |
| `npm test` | testes de unidade (segundos) |
| `npm run e2e` | testes de tela no Blip falso (Playwright) |
| `npm run verificar` | unidade + e2e |
| `npm run comparar-bundle [ref]` | prova que um commit só moveu linhas |

## Blip real × Blip falso

Tudo é testado numa **página falsa** (`test/e2e/blip-falso/`). O que nunca foi conferido no site real está em
`docs/plano/entrega-piloto.md` §3. Se a mudança toca algo dessa lista, avise o usuário.

## Documentos

`docs/plano/`: spec (`spec-piloto.md`), plano, entrega (`entrega-piloto.md`), pausas.

## Automações do Claude neste repo

- Hook: bloqueia edição de `rodbot-final.html`.
- Hook: depois de editar `src/`, roda `npm run build` + `npm test` sozinho.
- `/verificar` — build, unidade, e2e e checagem do HTML.
- `/corrigir-bug <descrição>` — fluxo completo de correção com teste primeiro.
- Subagente `revisor-blip` — aponta riscos no Blip real antes de entregar.
