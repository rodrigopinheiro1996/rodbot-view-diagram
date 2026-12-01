---
name: verificar
description: Verificação completa antes de commitar ou entregar o rod bot — build, testes de unidade, e2e no Blip falso e (opcional) comparar-bundle. Use antes de todo commit que mexe em src/.
---

# Verificar o rod bot

Rode os passos **nesta ordem** e pare no primeiro que falhar. Mostre ao usuário só o resultado de cada passo, curto.

1. `npm run build` — regera `rodbot-final.html` a partir de `src/`.
2. `npm test` — testes de unidade (segundos). Inclui `html-sincronizado`.
3. `npm run e2e` — testes de tela no Blip falso (Playwright, um por vez).
4. `git status --short rodbot-final.html` — se mudou, o HTML regerado **tem que entrar no mesmo commit** que `src/`.
5. Só se o usuário passar um argumento (`/verificar <ref>`) ou o commit disser que "só move linhas":
   `npm run comparar-bundle <ref>` (padrão `HEAD`). Prova que o bundle ficou igual.

## Resposta final

Uma tabela curta:

| Passo | Resultado |
|---|---|
| build | ✅ / ❌ |
| unidade | ✅ N passaram / ❌ quais falharam |
| e2e | ✅ / ❌ quais falharam |
| HTML no commit | ✅ / ⚠️ falta adicionar |

Se algo falhou, diga **qual teste** e **a linha do erro**, nada mais. Não tente corrigir sem o usuário pedir.

Lembre: tudo isso roda só na **página falsa do Blip**. Se a mudança toca algo da seção 3 de
`docs/plano/entrega-piloto.md`, avise que precisa ser conferido no Blip real.
