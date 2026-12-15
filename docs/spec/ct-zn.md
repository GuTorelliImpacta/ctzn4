# Centro de Treinamento ZN: site novo

## 0. Resumo
Site institucional do Centro de Treinamento ZN (CT ZN), box de CrossFit e HYROX no Tucuruvi, Zona Norte de São Paulo.
Público: quem mora ou trabalha na Zona Norte e procura um lugar para treinar em turma, perto de casa, num horário que caiba na rotina.

- **Conversão principal:** ligar para o CT (`tel:+551135674884`). Redação única: **"Ligar para o CT"**.
- **Secundárias:** traçar rota no Google Maps; abrir o Instagram.
- **Nível de movimento:** 2 (Expressivo), assinatura tipográfica (sem fotos utilizáveis).
- **Modo:** novo, autônomo. Páginas: Home, Aulas e horários, Privacidade, 404.
- **Suposições declaradas:** o telefone fixo é o canal de agendamento (nenhum WhatsApp confirmado); o nome público é "Centro de Treinamento ZN", como no logo. Se o cliente passar um WhatsApp, basta preencher `site.whatsapp` em `src/content/site.ts`: a ação principal vira "Chamar no WhatsApp" e a grade passa a montar a mensagem com a turma escolhida.

## 1. Fatos confirmados
| Fato | Valor | Fonte |
|---|---|---|
| Nome no logo | Centro de Treinamento ZN | Logo no flyer "Horários de aulas" (enviado pelo usuário) |
| Endereço | Av. Nova Cantareira, 4066, Tucuruvi, São Paulo - SP, 02330-000 | Print do Google Maps (usuário) |
| Telefone | (11) 3567-4884 | Print do Google Maps (usuário) |
| Funcionamento | seg a qui 06:30–22:00; sex 06:30–21:00; sáb 08:00–12:00; dom fechado | Print do Google Maps (usuário) |
| Grade de CrossFit, HYROX, Ginásticos, Cross Kids, LPO | ver §13 | Flyer "Horários de aulas" (usuário) |
| Instagram | @ct_zn_ | Link enviado pelo usuário |
| Modalidades no TotalPass: cross funcional e funcional | — | TotalPass, página "Centro de Treinamento ZN" (busca, dez/2026) — **diretório de terceiro, não vai para a página** |
| Venue antigo "Crossfit ZN 2" no mesmo endereço (nota 7,6/10, 15 avaliações) | — | Foursquare (busca, dez/2026) — **não usado** |
| HYROX: 8 km de corrida + 8 estações | — | Revista Oeste, "HYROX: 8 km de corrida + 8 exercícios de resistência" (2025) |

## 2. [CONFIRMAR] e falta
- [CONFIRMAR] Número de WhatsApp (o fixo atende WhatsApp Business?). Versão segura: só ligação.
- [CONFIRMAR] Aula experimental (existe? é gratuita?). Versão segura: "ligue para combinar o primeiro treino".
- [CONFIRMAR] Afiliação oficial CrossFit® (o flyer usa "CrossFit"; nenhum registro no diretório crossfit.com encontrado). Se não for afiliado, trocar "CrossFit" por "Cross training" em `src/content/aulas.ts`.
- [CONFIRMAR] Idade mínima e máxima do Cross Kids.
- [CONFIRMAR] Planos, preços e periodicidade. Versão segura: seção de planos não existe.
- [CONFIRMAR] Aceita TotalPass/Wellhub (TotalPass lista o CT). Versão segura: não citado.
- [CONFIRMAR] Nome dos coaches e CREF. Versão segura: equipe não aparece.
- [CONFIRMAR] Estrutura (vestiário, estacionamento, chuveiro). Versão segura: não citado.
- [CONFIRMAR] Desde quando o CT funciona; história. Versão segura: sem história.
- [CONFIRMAR] Domínio final (usado `https://www.ctzn.com.br` como provisório em `astro.config.mjs`).
- [CONFIRMAR] Nome exato da ficha do Google (NAP).
- **Fotos necessárias** (nenhuma foto utilizável recebida; o flyer tem 1206 px e fotos de terceiros na arte):
  1. fachada vista da avenida (≥ 1600 px), 2. box visto da porta, 3. turma treinando (com autorização), 4. detalhes: anilhas, rack, lousa do treino do dia, 5. turma de Cross Kids sem rostos identificáveis, 6. vídeo curto de 10–20 s de uma aula (celular serve).
- **Logo em vetor**: o site usa um redesenho em SVG feito a partir do flyer (`src/components/Logo.astro`). Trocar pelo arquivo original assim que o cliente enviar.

## 3. Marca
- **Nome:** "ZN" é a Zona Norte; o nome ancora o CT no bairro. Logo: círculo azul-marinho, anel vermelho, "ZN" branco com asas, "Centro de Treinamento" em arco.
- **Paleta amostrada** (`cores-do-logo.py` no recorte do logo + amostras do flyer):
  - marinho `#0c1540` oklch(22% 0.083 269) — cor de marca;
  - vermelho das etiquetas `#a7281f` oklch(48% 0.16 29) — ação (branco sobre ele 6,9:1);
  - azul do título `#1e46f5` — Cross Kids e realces;
  - legenda do flyer: CrossFit branco, Ginásticos verde-limão, Cross Kids azul, LPO laranja.
- **Personalidade:** enérgica, direta, de bairro. Voz de coach no quadro: frases curtas, horário e lugar.
- **Posicionamento:** turma com coach do começo ao fim do dia (6h30 às 22h), CrossFit e HYROX no mesmo lugar, na Nova Cantareira.
- **Presença digital atual:** só Instagram e ficha do Google; a grade circula como imagem (não indexável, ilegível no celular).

## 4. Nicho, mercado e voz dos clientes
- Perfil usado: `nichos/fitness.md` (academia, box, CrossFit e HYROX), nível inicial 2–3.
- **Tendência:** HYROX cresce como prova de "corrida fitness" e os boxes de CrossFit se cadastram como HYROX Training Club (Seu Dinheiro, 2025; Revista Oeste, 2025; O Povo, set/2026: Hybrid Race Brazil com 700 atletas). Ter turma específica de HYROX é diferencial a destacar.
- **Concorrência local** (mesma avenida e bairro): Cross Tremembé (Av. Nova Cantareira, 4794), Cross Nutrition Box Tucuruvi (Av. Guapira, 304), CF Tucuruvi, CrossFit Saurus Vila Guilherme. Nenhum site próprio com grade em texto encontrado nas buscas; a maioria aparece só em diretórios de apps de benefício.
- **Voz dos clientes:** nenhuma avaliação com texto encontrada (Foursquare sem dicas; Google não acessível daqui). Sem depoimentos no site.
- **O que converte:** grade clara por dia, saber se tem turma no horário da pessoa, telefone a um toque, endereço e mapa.
- **O que todos fazem igual (trilho a evitar):** fundo preto + suor + condensada em caixa alta; promessa de transformação corporal; antes/depois de corpo; grade como imagem.

## 5. Público e jornada
- Perfis: adulto que trabalha e treina antes (6h30/7h30) ou depois do expediente (18h–21h); quem treina no almoço (12h); pais que buscam turma para os filhos (Cross Kids); quem quer se preparar para uma prova de HYROX.
- Chegam pelo Instagram, pelo Google Maps ("crossfit tucuruvi", "hyrox zona norte") e por indicação; quase todos no celular.
- Precisam saber: que horas tem turma hoje, se tem HYROX, onde fica, como falar com o CT.
- Objeções: "sou iniciante" e "quanto custa" (sem dado confirmado: o telefone resolve).
- KPIs: toques no telefone, toques em "Traçar rota", visitas à página de aulas.

## 6. Referências e moodboard de movimento
Rede da sessão bloqueia os sites de referência (Bodytech, Cia Athletica): nada verificado ao vivo. Princípios usados a partir do perfil do nicho e do repertório da skill.

| Referência | O que foi visto | Princípio aproveitado | Como entra aqui | Ao vivo |
|---|---|---|---|---|
| Bodytech | grade por unidade e por dia | a grade é a informação principal | grade do dia na Home, semana em /aulas | não |
| Cia Athletica | modalidades com horário ao lado | modalidade + quando acontece juntos | linhas de modalidade com dias e horas | não |
| Placar e cronômetro de box (fora da web) | dígitos grandes de tempo | o relógio como herói tipográfico | relógio que passa as horas no scroll | — |

## 7. Conteúdo
- **Núcleo:** turmas de CrossFit e HYROX com coach, das 6h30 às 22h, na Av. Nova Cantareira, 4066.
- **Hierarquia:** o que é e onde (hero) → como chegar e quando abre (visita) → que turma tem hoje (grade) → quais modalidades (modalidades) → ligar.
- **Perguntas do cliente:**
  1. Tem CrossFit perto de casa, na Zona Norte? (hero)
  2. Onde fica e como chego? (visita)
  3. Está aberto agora? (visita)
  4. Que turma tem hoje no meu horário? (assinatura: o dia no CT)
  5. Tem HYROX? (modalidades, /aulas)
  6. Tem turma para criança? (modalidades)
  7. Qual a grade da semana inteira? (/aulas)
  8. Como falo com eles? (telefone em todo o site)
- **Ideia criativa central: "A lousa do box".** O quadro branco onde o coach escreve o treino do dia é o objeto que todo aluno de box conhece. O site é essa lousa: fundo branco-frio, tinta marinho, marcador vermelho riscando o que importa, etiquetas coloridas por modalidade (as cores da legenda do flyer). A seção-assinatura é o relógio do box passando o dia, das 06h às 22h, e o marcador riscando cada turma na hora dela.
- **Mapa de repetição:** endereço e telefone canônicos na seção Visita e no rodapé; grade do dia só na Home; grade da semana só em /aulas; ação principal: hero e fechamento (Home), uma vez em /aulas, barra fixa no celular.
- **Conteúdo provisório:** nenhum texto provisório; o logo é redesenho (trocar pelo vetor).

## 8. Arquitetura e plano de CTAs
| Página | Papel | Pergunta | Ação principal | Fim da página | Barra celular |
|---|---|---|---|---|---|
| `/` Home | conversao | onde, quando, que turma | hero + fechamento | fechamento "Primeiro treino" | sim |
| `/aulas` | conversao | grade da semana, o que é cada modalidade | uma vez, depois da grade | link "Ver endereço e mapa" | sim |
| `/privacidade` | legal | — | — | — | não |
| `/404` | informacao | — | — | link para a Home | não |

Menu (3 itens): Grade de hoje (`/#hoje`), Aulas e horários (`/aulas`), Endereço (`/#visita`). No desktop, o botão "Ligar para o CT" no menu; no celular, dentro do menu + barra fixa.

**Plano em telas da Home** (lugar, sem fotos → Home compacta, ~5 telas):
1. hero (1 tela): logo, H1 em duas linhas com o marcador vermelho sob "Tucuruvi", sublinha com o fato duro, linha viva "próxima turma", uma ação. Fundo com a quadrícula da lousa.
2. visita (1 tela): endereço grande linkado ao mapa, telefone, funcionamento com "aberto agora", mapa incorporado, "Traçar rota".
3. hoje — assinatura (altura normal, sem palco): fundo marinho; relógio com a hora real de São Paulo; ao aparecer, o marcador risca as turmas que já passaram e destaca a próxima; abas de dia.
4. modalidades (1 tela): cinco linhas com etiqueta de cor, nome, o que é, quando; link "Ver a grade da semana".
5. fechamento (0,7 tela): "Primeiro treino" + telefone + ação.

## 9. Direção visual
- **Modo:** Persuadir. **Tipo de negócio:** lugar. **Ponto de partida:** novo.
- **Mundo em uma frase:** turma que treina antes e depois do trabalho na Zona Norte, sob luz branca de galpão, olhando a lousa para saber o treino do dia.
- **Trilho:** preto + suor + condensada em caixa alta. **Oposto previsível:** academia "clean" bege com foto de banco de imagem. Os dois fora.
- **Sete candidatos:**
  1. Lousa do treino do dia (quadro branco, marcador vermelho e azul, quadrícula impressa) — é o primeiro lugar que o aluno olha ao chegar.
  2. Cronômetro de box (dígitos grandes, vermelho sobre preto) — marca o ritmo de toda aula.
  3. Anilhas coloridas (cada cor um peso) — código de cor que o público lê de cor.
  4. Fita de marcação no piso — linhas e números de raia.
  5. Ficha de inscrição de campeonato — campos, categorias, número de peito.
  6. Placa de rua da Nova Cantareira — o bairro como identidade.
  7. Patch com asas do logo — emblema de equipe.
- **Três direções:** (1) Lousa do box: fundo branco-frio, marinho, marcador vermelho, relógio como herói; risco: parecer escolar se a tipografia for tímida. (2) Cronômetro: escuro, dígitos de LED; risco: cai no trilho preto. (3) Anilhas: blocos de cor por modalidade; risco: infantil.
- **Sorteio:** `random.randint(1,3)` → **1, Lousa do box**. Comparação: a 2 não vence em identificação (é o trilho); a 3 perde em clareza. A líder herda da 2 o relógio como elemento tipográfico e da 3 o código de cor por modalidade.
- **Calibração:** não é creme + serifa, não é quase-preto + neon, não é editorial de jornal, não é neobrutalista. Claro por cena física (galpão iluminado, quadro branco).
- **8 eixos:**
  1. Layout: utilitário + manifesto tipográfico (o hero é lugar e horário; a assinatura é o relógio).
  2. Tipografia: Archivo variável em largura expandida (wdth 118, peso 500) para display, como letreiro de anilha e número de peito; Hanken Grotesk 400/600 no texto. Contraste vem da largura, não do peso.
  3. Forma: cantos de 6 px, linhas de quadrícula, risco de marcador desenhado à mão (SVG), etiquetas retangulares como fita.
  4. Imagem: sem fotos por enquanto; quando chegarem, cor natural com recorte justo e borda de 6 px.
  5. Cor: Comprometida. Branco-frio de fundo, marinho em ~35% da página (assinatura e rodapé), vermelho só para ação e marcador.
  6. Ritmo: hero aberto → visita densa → assinatura escura e longa → modalidades em linhas → fechamento curto.
  7. Movimento: nível 2, assinatura "o dia no CT", apoios: entrada do hero com risco do marcador, linhas de modalidade revelando, transição entre páginas.
  8. Voz: coach no quadro. Frases curtas, horário e lugar, sem adjetivo de virtude.
- **Tokens:**
  - fundo `oklch(0.975 0.004 255)`; superfície `oklch(0.945 0.008 258)`; tinta `oklch(0.22 0.083 269)`; tinta suave `oklch(0.42 0.04 268)`; borda `oklch(0.86 0.015 265)`; quadrícula `oklch(0.92 0.012 260)`;
  - ação `oklch(0.48 0.16 29)` (#a7281f), texto sobre ação branco; foco `oklch(0.5 0.2 265)`;
  - marinho (superfície escura) `oklch(0.22 0.083 269)`, tinta sobre marinho `oklch(0.97 0.01 265)`, suave sobre marinho `oklch(0.8 0.04 265)`;
  - modalidades: CrossFit marinho, HYROX vermelho, Ginásticos `oklch(0.5 0.13 140)`, Cross Kids `oklch(0.48 0.22 265)`, LPO `oklch(0.55 0.15 52)`.
  - Escala 1440/390: H1 `clamp(2.5rem, 6.2vw, 6rem)`, H2 `clamp(1.75rem, 3.4vw, 3rem)`, H3 22/20, corpo 17/16 com entrelinha 1,6, pequeno 14. Relógio `clamp(6rem, 22vw, 18rem)`.
  - Espaço base 4; seção `clamp(4rem, 10vw, 8rem)`; raio 6 px; sombra só no botão em hover.
- **Clichês evitados:** eyebrow acima do título, cards de ícone, faixa de números, contador animado falso, foto de banco.
- **Teste da troca:** com outro nome, sobraria a grade e o endereço do CT ZN: não serve a outro box.
- **Teste da memória:** "o site da lousa que mostra a hora e risca as turmas que já passaram".

## 10. Movimento
- **Nível 2.** Fatores: nicho (fitness 2–3); marca enérgica; mídia: nenhuma foto → assinatura tipográfica, sem palco de imagem (puxa para 2); público no celular em 4G (puxa para baixo); pedido: site completo, nada de "discreto"; objetivo: site real, não prospecção.
- **Assinatura:** "A grade de hoje" (Home, `#hoje`). Revisão de 15/12/2026 a pedido do dono: o palco sticky com relógio no scroll dava sensação de tela travada e sobrepunha o título no iPhone. Agora: seção de altura normal; relógio com a hora real de São Paulo; ao entrar na tela, o marcador vermelho risca uma a uma as turmas que já passaram hoje (como o coach riscando a lousa) e a próxima turma fica destacada. Uma vez, ~1 s no total, só transform. É desta marca porque o box vive da grade e do relógio.
- **Apoios:** (1) entrada do hero (receita 01) com o risco do marcador desenhado sob "Tucuruvi" (stroke-dashoffset, 700 ms); (2) linhas de modalidade revelando por `view()` (receita 02, só nas 5 linhas); (3) transição entre páginas (receita 14, CSS nativo).
- **Storyboard:**

| Seção | O que se move | Gatilho | Duração / percurso | Easing | Receita | Celular | Reduced motion | Sem JS |
|---|---|---|---|---|---|---|---|---|
| hero | H1 por linhas, marcador desenha, sublinha e ação sobem | carregar | 1,1 s | `--ease-saida` | 01 | igual | tudo em repouso | visível |
| visita | nada (hover no link do endereço) | — | — | — | — | — | — | visível |
| hoje | risco em sequência nas turmas já passadas | entrada na tela (IntersectionObserver, uma vez) | ~1 s | ease-saida, 90 ms entre riscos | nova (CSS + JS funcional) | igual, relógio no fluxo abaixo do H2 | riscos no estado final, sem cascata | relógio "Funcionamento 6h30–22h", grade de segunda visível, sem risco |
| modalidades | 5 linhas sobem 24 px com fade | entrar na tela | `view()` entry 0–40% | linear | 02 | igual | visíveis | visíveis |
| páginas | fade cruzado | navegação | 250 ms | `--ease-estado` | 14 | igual | sem | navegação normal |

- **JS de movimento estimado:** 0 KB (tudo CSS). **JS funcional:** menu, barra do celular, abas e próxima turma, aberto agora, filtro de /aulas: ≈ 4 KB gzip.
- A seção `#hoje` não depende de `animation-timeline`: funciona igual em Safari, Chrome e Firefox.

## 11. Interações úteis
| Interação | Pergunta | Dado (fonte) | Seção | Sem JS |
|---|---|---|---|---|
| Grade do dia: abre no dia de hoje (fuso SP), marca a próxima turma | que turma tem hoje no meu horário? | flyer | Home `#hoje` | segunda-feira visível; links para /aulas |
| Aberto agora + fecha às | dá para ir agora? | print do Maps | Home `#visita` | tabela de funcionamento |
| Filtro da grade da semana por modalidade | quando tem HYROX / Kids? | flyer | `/aulas` | tabela completa |
| Próxima turma no hero | dá para treinar hoje ainda? | flyer | hero | linha estática "Turmas de segunda a sábado" |

## 12. Copy final
### Home
- **title:** "CrossFit e HYROX no Tucuruvi | Centro de Treinamento ZN" (55)
- **description:** "Box de CrossFit e HYROX na Av. Nova Cantareira, 4066, Tucuruvi. Turmas de segunda a sábado a partir das 6h30. Ligue (11) 3567-4884." (≤155)
- **Hero:** H1 "CrossFit e HYROX / no Tucuruvi". Sublinha: "Turmas com coach de segunda a sábado, a partir das 6h30, na Av. Nova Cantareira, 4066." Linha viva: "Próxima turma hoje: 18h, CrossFit" / "Hoje não tem mais turma. Amanhã a primeira é às 6h30." / sem JS: "Segunda a sexta das 6h30 às 22h, sábado até o meio-dia." Ação: "Ligar para o CT".
- **Visita:** H2 "Av. Nova Cantareira, 4066" (link ao mapa). Linha: "Tucuruvi, São Paulo - SP, 02330-000". Telefone "(11) 3567-4884". Subtítulo "Funcionamento". Tabela: Segunda a quinta 06h30–22h; Sexta 06h30–21h; Sábado 08h–12h; Domingo fechado. Status: "Aberto agora · fecha às 22h" / "Fechado agora · abre às 06h30". Secundário: "Traçar rota".
- **Hoje (assinatura):** H2 "A grade de hoje". Texto: "Da primeira turma às 6h30 à última, às 21h. Escolha o dia para ver as turmas." Abas: Seg Ter Qua Qui Sex Sáb. Marcação "próxima". Domingo: "Domingo o CT fecha. Esta é a grade de segunda." Link: "Ver a grade da semana".
- **Modalidades:** H2 "Cinco turmas na grade".
  - CrossFit — "O treino do dia em turma, com coach. Todo dia da semana: de segunda a sexta das 6h30 às 21h, sábado às 8h e às 9h."
  - HYROX — "Preparação para a prova que soma 8 km de corrida com 8 estações, como remo, trenó e wall ball. Segunda a sábado, uma ou duas turmas por dia."
  - Ginásticos — "Habilidades com o peso do corpo, como barra e parada de mão. Quarta às 20h."
  - Cross Kids — "Turma para crianças, terça e quinta às 18h15."
  - LPO — "Levantamento de peso olímpico: arranco e arremesso, com técnica. Quinta às 20h."
  - Link: "Ver a grade da semana".
- **Fechamento:** H2 "Primeiro treino". Texto: "Ligue para combinar o dia e a turma do seu primeiro treino. O telefone é (11) 3567-4884 e atende no horário de funcionamento." Ação: "Ligar para o CT". Secundário: "Ver no Instagram".

### Aulas e horários
- **title:** "Aulas e horários | Centro de Treinamento ZN" (43)
- **description:** "Grade da semana de CrossFit, HYROX, Ginásticos, Cross Kids e LPO no Centro de Treinamento ZN, Tucuruvi, São Paulo."
- H1 "Aulas e horários". Sublinha: "Grade de segunda a sábado. Domingo o CT fecha."
- H2 "Grade da semana". Filtro: Todas, CrossFit, HYROX, Ginásticos, Cross Kids, LPO. Retorno: "Mostrando HYROX: 11 turmas na semana."
- Ação depois da grade: "Ligar para o CT", com a linha "Ligue para confirmar a vaga na turma antes de ir."
- H2 "HYROX: a prova" — "A prova alterna 1 km de corrida com uma estação, oito vezes. As estações, na ordem:" SkiErg 1.000 m; Sled push 50 m; Sled pull 50 m; Burpee broad jump 80 m; Remo 1.000 m; Farmers carry 200 m; Sandbag lunges 100 m; Wall balls 100 repetições. Fecho: "As turmas de HYROX do CT preparam para esse formato." ([CONFIRMAR] como a aula é montada: não descrito.)
- H2 "Modalidades" — mesmas cinco descrições da Home (canônicas aqui, Home resume).
- Fim: link "Ver endereço e mapa".

### Microcopy
- Aba sem turma: "Sem turma neste dia."
- Retorno do filtro (aria-live): "Mostrando {modalidade}: {n} turmas na semana." / "Mostrando todas: {n} turmas na semana."
- 404: "Página não encontrada" / "O endereço pode ter mudado. A grade e o endereço estão na página inicial." / "Ir para a página inicial".

## 13. Contato, localização e grade
- Endereço: Av. Nova Cantareira, 4066 – Tucuruvi, São Paulo – SP, 02330-000. Mapa: `https://www.google.com/maps?q=...&output=embed` com nome + endereço.
- Telefone: (11) 3567-4884 → `tel:+551135674884`. WhatsApp: [CONFIRMAR].
- Grade (flyer):

| Dia | CrossFit | Outras turmas | HYROX |
|---|---|---|---|
| Segunda | 06h30, 07h30, 14h, 16h, 18h, 19h, 20h, 21h | — | 12h, 17h |
| Terça | 06h30, 07h30, 12h, 15h, 16h, 17h, 18h, 19h, 20h | Cross Kids 18h15 | 08h30, 21h |
| Quarta | 06h30, 07h30, 12h, 16h, 18h, 19h, 21h | Ginásticos 20h | 14h, 17h |
| Quinta | 06h30, 07h30, 12h, 15h, 16h, 17h, 18h, 19h | Cross Kids 18h15, LPO 20h | 08h30, 21h |
| Sexta | 06h30, 07h30, 12h, 15h, 16h, 18h, 19h, 20h | — | 07h30, 17h |
| Sábado | 08h, 09h | — | 10h |

## 14. Mídia
| Arquivo | O que mostra | Resolução | Origem | Uso |
|---|---|---|---|---|
| IMG_3955.jpeg | flyer da grade com logo | 1206×1745 | cliente (via usuário) | dados da grade; logo redesenhado em SVG |
| IMG_3954.jpeg | print do telefone | — | Google Maps (usuário) | telefone |
| IMG_3953.jpeg | print de endereço e horário | — | Google Maps (usuário) | endereço, funcionamento |

Nenhuma foto vai para a página (as do flyer são arte de baixa resolução, algumas com marcas de terceiros). Fotos necessárias em §2.

## 15. Técnica
- Starter Astro 7 + TypeScript estrito + Tailwind v4, saída estática. Sem GSAP no bundle (nível 2 resolvido em CSS).
- Receitas: 01 (hero), 02 (revelar), 14 (transição). Assinatura nova em CSS (`DiaNoCt.astro`).
- Fontes: `@fontsource-variable/archivo` (arquivo wdth+wght, latin) e `@fontsource-variable/hanken-grotesk` (wght, latin), copiadas para `public/fonts`, `@font-face` próprio e preload da display.
- SEO: `ExerciseGym` com NAP, `openingHoursSpecification`, `sameAs` Instagram; `BreadcrumbList` em /aulas; sitemap; OG gerado com Archivo.
- Segurança: CSP do starter (frame do Google Maps); headers em `docs/headers-seguranca.md`.
- Dados: `src/content/site.ts` (NAP, horários) e `src/content/aulas.ts` (grade e modalidades).

## 16. Tarefas
- [x] T01 Setup do starter, fontes, tokens, `site.ts`
- [x] T02 Layout, header com logo, rodapé marinho, barra do celular
- [x] T03 Protótipo: hero + assinatura "O dia no CT", filmado e auditado
- [x] T04 Conteúdo em `src/content/aulas.ts`
- [x] T05 Home completa (visita, modalidades, fechamento)
- [x] T06 /aulas com grade da semana filtrável e HYROX
- [x] T07 Interações: abas do dia + próxima turma, aberto agora, filtro (teclado e sem JS)
- [x] T08 SEO técnico, JSON-LD, OG
- [x] T09 QA (`qa-completo.mjs`), olhar, revisor independente, correções
- [x] T10 DESIGN.md, README, relatório
- [ ] PR (só quando o usuário mandar)

## 17. Critérios de aceite
Os de `references/09-qualidade.md`, item a item, conferidos no relatório final (`qa/relatorio-qa.md` + relatório ao usuário).

## 18. Fontes
- TotalPass, "CENTRO DE TREINAMENTO ZN na TotalPass", https://totalpass.com/br/academias/centro-de-treinamento-zn/ (via busca, 15/12/2026)
- Foursquare, "Crossfit ZN 2 - Tucuruvi", https://pt.foursquare.com/v/crossfit-zn-2/546dda1a498e1cad95b7bff9 (via busca, 15/12/2026)
- Revista Oeste, "HYROX: 8 km de corrida + 8 exercícios de resistência", https://revistaoeste.com/variedades/hyrox-8-km-de-corrida-8-exercicios-de-resistencia/
- Seu Dinheiro, "HYROX no Brasil", https://www.seudinheiro.com/2025/lifestyle/hyrox-no-brasil-conheca-a-competicao-que-chamou-a-atencao-dos-boxes-de-crossfit-edvl/ (2025)
- O Povo, "Hybrid Race Brazil: torneio de Hyrox promete levar 700 atletas", https://mais.opovo.com.br/jornal/esportes/2026/09/18/hybrid-race-brazil-torneio-de-hyrox-promete-levar-700-atletas-ao-cfo.html (18/09/2026)
- Wellhub, listagens de boxes no Tucuruvi (concorrência), https://wellhub.com/pt-br/search/partners/cross-nutrition-box-tucuruvi/
- Instagram @ct_zn_ (bloqueado para acesso automático: HTTP 429)
