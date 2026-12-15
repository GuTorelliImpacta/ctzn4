# Starter da genius (Astro + TypeScript + Tailwind v4 + GSAP)

Base de todo site institucional da genius. Saída estática: o `dist/` roda em qualquer hospedagem.

## Comandos

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # gera dist/ (inclui sitemap, robots.txt e og.png)
npm run preview   # serve o dist/
npm run check     # astro check (tipos)
npm run lint      # ESLint
npm run format    # Prettier
```

Node 22.23.4 ou mais novo (exigência do Astro 7).

## Onde mexer

| O quê | Arquivo |
|---|---|
| Fatos do negócio (NAP, horários, WhatsApp, ação principal) | `src/content/site.ts` |
| Copy das páginas | `src/content/*.ts` (um arquivo por página) |
| Tokens (cores por papel, fontes, easings, escala) | `src/styles/global.css` (`@theme`), espelhando o `DESIGN.md` |
| Fontes | `astro.config.mjs` → `fonts` (Fonts API) e `--font-display` / `--font-texto` |
| Imagem de compartilhamento | `src/pages/og.png.ts` (fonte e cores do OG) |
| CSP | `astro.config.mjs` → `security.csp` (domínio novo de iframe, fonte ou API entra aqui) |
| SEO e JSON-LD | `src/components/Seo.astro`, `src/lib/schema.ts` |
| Movimento | `src/lib/motion.ts` (GSAP), `src/lib/mq.ts` (preferências, carregamento tardio) e `src/components/receitas/` |

## Regras que o código já cumpre

- `<main data-page-role="conversao|informacao|acao|legal">` em toda página (o `Base.astro` pede o `papel`).
- Todo botão da ação principal leva `data-cta="primary"`. A barra fixa do celular só existe em páginas de conversão, aparece depois do CTA do hero e não volta depois do primeiro toque.
- Conteúdo visível sem JavaScript; `html.js` só é adicionada quando o script roda.
- `prefers-reduced-motion` desliga transições globais; cada receita traz a própria versão em repouso.
- Mapa do Google incorporado na página (`MapEmbed`), WhatsApp a um toque, endereço também em texto.
- Alvos de toque de 44 px; foco visível; link de pular para o conteúdo; `lang="pt-BR"`.

## Armadilhas do Astro

- **Estilo de elemento criado por script precisa de `:global(...)`.** O `<style>` de um `.astro` é escopado e não alcança nós criados com `document.createElement`.
- **Pin do GSAP conta como layout shift.** Para palco fixo durante o scroll, use seção alta + filho `position: sticky` + `scrub` (as receitas 09–12 fazem assim).
- **Sticky não funciona dentro de `overflow: hidden`.** Use `overflow-x: clip`.
- **Inline `style=` precisa de `'unsafe-inline'` em `style-src-attr`** (já liberado no `astro.config.mjs`); script inline nunca.
- **Erro que some no blur desloca o botão sob o dedo.** Mensagem de erro de formulário fica abaixo do botão ou com espaço reservado.

## Headers de segurança

A CSP vai em `<meta>` gerada pelo Astro. HSTS, `nosniff`, `Referrer-Policy`, `Permissions-Policy` e `frame-ancestors` dependem da hospedagem: veja `docs/headers-seguranca.md`.
