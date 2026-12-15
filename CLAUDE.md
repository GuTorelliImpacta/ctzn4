# CLAUDE.md

## Site institucional: skill genius

- Qualquer pedido neste repositório sobre o site (página nova, redesign, texto, visual, movimento, revisão) passa pela skill `genius`. Nenhuma outra skill de site institucional é usada aqui.
- Antes de mudar qualquer coisa, leia `PRODUCT.md`, `DESIGN.md` e a spec em `docs/spec/`. Atualize o `DESIGN.md` se o sistema visual ou de movimento mudar.
- Ajustes usam os modos da genius (`critique`, `polish`, `so-copy`, `so-movimento`, `bolder`, `quieter`, `distill`, `harden`, `audit`, `adapt`, `optimize`).
- Movimento: nível e assinatura estão no `DESIGN.md`. Novo efeito só de uma receita da genius, dentro do orçamento do nível, com fallback sem JS e reduced motion. Palco fixo no scroll com `position: sticky` + scrub, nunca `pin`.
- Antes de qualquer PR: `node <skill>/scripts/qa-completo.mjs --nivel=<N>` verde. PR só quando o dono pedir.
- Padrões fixos: nada inventado, `[CONFIRMAR]` nunca visível, mapa do Google incorporado, WhatsApp a um toque, ação principal com uma redação só.
