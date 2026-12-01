---
name: corrigir-bug
description: Corrige um bug do rod bot do jeito do projeto — pergunta os detalhes, escreve o teste que reproduz, vê falhar, corrige em src/, vê passar, regera o HTML e commita em pt-BR.
disable-model-invocation: true
argument-hint: "[descrição curta do bug]"
---

# Corrigir bug do rod bot

Bug relatado: $ARGUMENTS

## 1. Entender (não mexa em nada ainda)

Se faltar informação, pergunte ao usuário — **poucas perguntas, curtas**:
- Qual modo/fluxo estava usando?
- O que esperava e o que aconteceu?
- Foi no **Blip real** ou na página falsa?
- Texto do log da aba 📊 Acompanhar.

Leia só o necessário: `docs/plano/entrega-piloto.md` §3 (o que nunca foi testado no Blip real) e a parte da
`docs/plano/spec-piloto.md` ligada ao bug.

## 2. Teste primeiro

- Lógica sem DOM → teste em `test/unidade/` contra `src/js/puro/`.
- Comportamento de tela → teste em `test/e2e/` usando o Blip falso (`test/e2e/blip-falso/`, dados fictícios).
- Rode e **veja falhar** pelo motivo certo. Mostre a linha do erro.

## 3. Corrigir

- Edite **só** `src/js/` (ou `src/pagina/instalacao.html`). **Nunca** `rodbot-final.html`.
- Lembre que o código é uma função única concatenada (`src/js/ordem.txt`): as variáveis são compartilhadas.
- Se o Blip falso não imita bem o site real, corrija o Blip falso também e marque como suposição.

## 4. Verificar

Rode a skill `/verificar`. Tudo verde antes de seguir.

## 5. Commit

- Mensagem em pt-BR: `fix(<área>): <o que muda para quem usa>`.
- `src/`, teste e `rodbot-final.html` regerado **no mesmo commit**.
- Se a correção depende de algo nunca visto no Blip real, atualize a §3 de `docs/plano/entrega-piloto.md`.

## Resposta final ao usuário

Curta, em tópicos: o que era o bug, o que mudou, se precisa testar no Blip real e como.
