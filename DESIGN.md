# DESIGN: Centro de Treinamento ZN

Mundo: **a lousa do box**. Fundo branco-frio com quadrícula, tinta marinho do logo, marcador vermelho riscando o que importa, etiquetas coloridas por modalidade (legenda do flyer). Tokens em `src/styles/global.css` (`@theme`).

## Cores (OKLCH, por papel)
| Papel | Valor | Hex aprox. | Uso |
|---|---|---|---|
| fundo | `oklch(0.975 0.004 255)` | #f5f6f9 | página |
| superficie | `oklch(0.945 0.008 258)` | #eceef3 | mapa vazio |
| quadricula | `oklch(0.925 0.012 260)` | #e4e7ef | linhas de 2 rem do hero |
| tinta | `oklch(0.22 0.083 269)` | #0c1540 | texto, títulos (marinho do logo) |
| tinta-suave | `oklch(0.42 0.04 268)` | #4a5170 | texto secundário (7,6:1) |
| borda | `oklch(0.86 0.015 265)` | #cfd3df | divisórias |
| acao | `oklch(0.48 0.16 29)` | #a7281f | botão principal (branco 6,9:1) |
| foco | `oklch(0.5 0.2 265)` | — | anel de foco |
| marinho / sobre-marinho / sobre-marinho-suave | `0.22 0.083 269` / `0.97 0.01 265` / `0.8 0.04 265` | — | assinatura, HYROX, rodapé |
| marcador | `oklch(0.6 0.2 29)` | #e5392d | risco do marcador, "h" do relógio, "próxima" |
| mod-crossfit / hyrox / ginasticos / kids / lpo | marinho / acao / `0.5 0.13 140` / `0.48 0.22 265` / `0.55 0.15 52` | — | etiquetas (sempre com o nome escrito) |

Estratégia: **Comprometida**. Branco-frio de base; marinho em ~35% da Home (assinatura + rodapé); vermelho só para ação e marcador.

## Tipografia
- **Display:** Archivo variável (`public/fonts/archivo.woff2`, eixos wght + wdth), peso 500, `font-stretch` 112–125%. Largura dá o contraste, não o peso.
- **Texto:** Hanken Grotesk variável (`public/fonts/hanken-grotesk.woff2`), 400 e 600. Fallbacks com `size-adjust`.
- Escala: H1 `clamp(2.5rem, 7vw, 7.25rem)`, entrelinha 0,95, tracking -0,035em; H2 `clamp(1.75rem, 3.4vw, 3rem)`; H3 20–22 px; endereço `clamp(2rem, 4.6vw, 4.25rem)`; relógio `clamp(3rem, 15vw, 7.5rem)`, sempre no fluxo (nunca `position: absolute`); corpo 17/16 px, 1,6; rótulos 13–14 px em caixa alta com 0,06em.
- Numerais tabulares (`.numeros`) em horários e telefone.

## Forma e espaço
- Raio único 6 px (`--raio`); etiquetas 3 px. Sem sombras; profundidade por blocos de cor.
- Laterais `clamp(1.25rem, 4vw, 3rem)`; seção `clamp(4rem, 10vw, 8rem)`; largura máxima 80 rem.
- Listas com linha de 2 px no topo e 1 px entre itens (régua da lousa). Nunca cards de ícone.

## Componentes
- **Botão** (`.botao`): vermelho, Archivo 112%, 48 px de altura; hover escurece 14% e sobe 1 px; ativo 0,985.
- **Link de navegação:** sublinhado de marcador de 3 px que desenha da esquerda (250 ms).
- **Etiqueta** (`.etiqueta[data-mod]`): fita colorida com o nome; no fundo marinho, CrossFit vira branco com texto marinho.
- **Barra do celular:** só em `conversao`, depois do CTA do hero, some perto de outro CTA e do rodapé.
- **Logo:** `src/components/Logo.astro`, redesenho provisório em SVG (trocar pelo vetor do cliente).

## Movimento (nível 2, JS de movimento 0 KB)
- **Assinatura "A grade de hoje"** (`DiaNoCt.astro`): seção de altura normal, **sem palco preso no scroll** (a versão com palco sticky de 230 vh e relógio no scrub foi descartada: dava a sensação de página travada e o Safari não anima `@property` inteiro, o relógio ficava em "00"). O relógio mostra a hora real de São Paulo ("18h40", rótulo "Agora no Tucuruvi"), no fluxo normal, abaixo do H2. Quando o painel de hoje entra na tela (IntersectionObserver, threshold 0,3, uma vez), o marcador risca em sequência as turmas que já passaram: `scaleX(0→1) rotate(-4deg)`, 380 ms `--ease-saida`, atraso `120 ms + ordem·90 ms`. A próxima turma ganha a barra vermelha e o rótulo "próxima". Trocar de dia: linhas sobem 0,5 rem em cascata (320 ms, 35 ms por linha), só transform.
  - Leitor de tela: "(já passou)" e "(próxima turma)" em `sr-only`.
  - Longhands + `animation-timeline: var(...)` onde houver scroll-driven (modalidades): o minificador funde `animation-timeline` no atalho `animation` e o Chrome descarta a regra.
- **Apoios:** entrada do hero (receita 01: linhas em máscara 700 ms, stagger 80 ms; marcador desenha com `stroke-dashoffset` 700 ms a partir de 450 ms; falha segura em 1,6 s); modalidades (receita 02 adaptada: sobe 24 px e a fita da modalidade desenha, sem mexer na opacidade do texto); transição entre páginas (receita 14, CSS nativo).
- **Reduced motion:** riscos aparecem já no estado final, sem cascata; nada sobe.
- **Sem JS:** relógio mostra "Funcionamento 6h30–22h", turmas sem risco.
- **Sem JS:** abas e filtro somem; grade de segunda e grade da semana completa visíveis.
- **Responsividade:** `qa/sobreposicao.mjs` checa sobreposição de textos, saída lateral e fim da página sob a barra fixa em 320–1440 px nas 4 páginas.
- **Medido:** JS total da Home 2,6 KB gzip (funcional); CLS 0 no scroll; nenhuma tarefa longa.

## Interações
Abas do dia (abrem hoje, fuso São Paulo, setas/Home/End), "próxima turma" (hero e grade), "aberto agora" (visita), filtro por modalidade em `/aulas` com retorno em `aria-live`.

## Não mudar / proibido neste cliente
Grade sempre em texto (nunca imagem); ação principal com uma redação ("Ligar para o CT"); nada de fundo preto com condensada em caixa alta, eyebrow acima de título, faixa de números, foto de banco, promessa de corpo, preço ou aula experimental sem confirmação.
