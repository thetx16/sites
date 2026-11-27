# Brief · Landing page Moura Arquitetura & Interiores (São Paulo)

Estúdio de arquitetura e interiores **fictício** (dados de exemplo) no Jardim Europa, São Paulo. Projeta residências, apartamentos e interiores de alto padrão. Ticket alto, cliente exigente.

Referência de clima: **revista de arquitetura impressa** (Casa Vogue / Kinfolk / Apartamento). Página **CLARA e quente**: linho, areia, travertino; texto em carvão quente; UM acento terroso (argila) com parcimônia; oliva só em detalhe. **Muito respiro**, grade assimétrica de 12 colunas, fotos grandes, títulos em serif editorial leve, legendas pequenas tipo **ficha técnica** (local · m² · ano). Uma única dobra escura (projetos), que entra e sai com uma transição.

Pedido do cliente: **página animada, com interações e transições ENTRE as dobras, refinada, de alto nível, sem exagero**. Aqui o movimento é **lento e arquitetônico**: coisas deslizam, abrem, se assentam. Nada salta, nada gira, nada pisca.

## Stack e arquivos (mesmo padrão da advocacia e do dentista)

- Vite + HTML/CSS/JS puros. Servidor já rodando em **http://127.0.0.1:5260/** (não suba outro). Publicação em `/arquitetura/moura/` (`BASE_PATH`).
- `index.html` monta a página com `<!-- @include partials/x.html -->`.
- Cada dobra: `src/partials/<dobra>.html`, `src/styles/sections/<dobra>.css`, `src/js/sections/<dobra>.js` (`export default function init(ctx)`). Os esqueletos já existem com o `id`, a classe, `data-dobra`, `data-folio` e `aria-labelledby` certos: **mantenha esses atributos** e troque o resto.
- **Compartilhados (NÃO editar):** `index.html`, `vite.config.js`, `package.json`, `scripts/*`, `src/js/main.js`, `src/js/motion.js`, `src/js/config.js`, `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/components.css`, `src/assets/**`. Precisa de algo neles? Resolva no seu arquivo e descreva o pedido no retorno.
- Edite **só** os seus arquivos. Prefixe as classes com o da dobra: topo `.topo-` (e `.nav-` para a barra/menu), manifesto `.mani-`, projetos `.proj-`, croqui `.croq-`, materiais `.mat-`, processo `.proc-`, estudio `.est-`, duvidas `.duv-`, contato `.cont-` (+ `.rod-` rodapé, `.flutua-` botão flutuante).
- **Não** rode `npm run images|video|amostras` nem gere mídia nova: tudo já está processado.

### Tokens e componentes (`tokens.css`, `base.css`, `components.css`)

- Cores fixas: `--linho` (fundo), `--areia` (dobra alternada), `--travertino` (pedra, fundo de foto), `--papel` (folha/passe-partout), `--text` (carvão), `--text-2` (corrido), `--muted` (legendas, ≥ 4.5:1), `--soft` (só decorativo), `--line`/`--line-2`, `--accent` argila `#9c5134` (+ `--accent-2`, `--on-accent`), `--oliva`. Noite: `--noite`, `--noite-2`, `--on-noite`, `--on-noite-2`, `--muted-noite`, `--line-noite`.
- **Tema** (mudam com `html[data-tema="noite"]`): `--pagina`, `--tema-tinta`, `--tema-tinta-2`, `--tema-muted`, `--tema-risco`, `--tema-vidro`. Só o `<body>`, a nav, o folio, o botão flutuante e a dobra de projetos usam estes.
- Tipografia: títulos `h1/h2/h3` em **Fraunces** (serif, peso 300, eixo óptico automático, sem caixa alta; `<em>` dentro do título = itálico — use 1 palavra por título, no máximo); texto em **Inter Tight** 16px. Escalas: `--fs-hero`, `--fs-h2`, `--fs-h3`, `--fs-num`, `--fs-lead`, `--fs-sm`, `--fs-ficha` (11px, caixa alta, `--track-ficha`).
- Grade: `.wrap` (largura máx. 1520 + `--gutter` lateral) e `.grade-12` (12 colunas ≥ 1024px; abaixo vira 1 coluna — posicione com `grid-column` só dentro de `@media (min-width: 1024px)`). Respiro vertical: `--pad-sec` (96–200px). Raios quase retos (`--r-1` 2px, `--r-2` 4px); pílula só em botões/chips.
- Toda `[data-dobra]` já tem `background: var(--linho)` (troque por `--areia`/`--papel` no seu CSS se a spec pedir); a de projetos é transparente.
- Componentes: `.rotulo` (`<p class="rotulo"><span class="rotulo__num">02</span>Projetos</p>`), `.ficha` (`<dl class="ficha"><div><dt>Área</dt><dd>620 m²</dd></div>…</dl>`), `.legenda` (linha "A — B — C" sob foto), `.cabeca` (+ `.apoio`), `.btn` + `--escuro` (principal) / `--claro` (sobre foto/noite) / `--contorno` / `--pequeno` com `<span class="btn__rotulo">…</span><span class="btn__seta" aria-hidden="true">→</span>`, `.link-seta` (`Ver projetos <span aria-hidden="true">→</span>`), `.foto` (cobre a área; dê `aspect-ratio`) e `.foto--moldura` (passe-partout de papel + filete + sombra longa), `.num` (número serif grande), `.risco` (filete).

## Mídia

Imagens em `src/assets/img/<nome>-<largura>.webp`. Caminho absoluto `/src/assets/img/...`, `srcset` + `sizes` + `width`/`height` + `loading="lazy" decoding="async"` (menos no topo). Larguras: 480, 800, 1200, 1600 (e **2400** em `sala` e `croqui`).

| Nome | Original | Conteúdo |
|---|---|---|
| sala | 2752×1536 (16:9) | sala de estar da **Casa Jardim Europa**: painel de freijó, sofá de linho, mesa de travertino com vasos de argila, poltrona de couro caramelo, caixilhos de piso a teto para o jardim tropical e a piscina, luz dourada. É o 1º quadro do vídeo e a "foto final" do comparativo |
| croqui | 2752×1536 (16:9) | croqui à mão (grafite + aquarela leve) da MESMA sala, mesmo enquadramento pixel a pixel de `sala` |
| fachada | 2528×1696 (3:2) | **Casa Cidade Jardim**: volume de concreto com brises de madeira (cumaru) sobre o jardim, piscina, palmeiras |
| praia | 2528×1696 (3:2) | **Casa Baleia** (litoral): varanda com pergolado de madeira clara, sofá de linho, mar e mata |
| apartamento | 1856×2304 (4:5) | **Apartamento Alto de Pinheiros**: sala de jantar de madeira, estante, cidade e árvores pela janela |
| escada | 1856×2304 (4:5) | **Casa Pacaembu**: escada solta de madeira contra concreto aparente, luz zenital, vaso de terracota |
| banho | 1856×2304 (4:5) | **Casa Jardim América**: banho todo em travertino aberto para um jardim interno, metais de latão |
| cecilia | 1856×2304 (4:5) | retrato da arquiteta **Cecília Moura** (~45 anos, camisa de linho, calça escura) apoiada na mesa com maquete branca; estante de amostras atrás |
| mesa | 2528×1696 (3:2) | mesa de desenho: plantas, maquete de madeira, lápis, amostras de pedra/madeira, cidade pela janela |
| materiais | 2528×1696 (3:2) | amostras sobre linho, vistas de cima (travertino, concreto, madeiras, terracota, latão, linhos, folha de palmeira, planta) |

Amostras recortadas (quadradas, `amostra-<nome>-240.webp` e `-480.webp`): `travertino`, `travertino-bruto`, `concreto`, `cumaru`, `freijo`, `terracota`, `latao`, `linho-oliva`, `linho-cru`.

Vídeo do topo (loop de 16s que vai e volta, sem áudio): **dolly lento que atravessa a sala até o jardim e volta**. `src/assets/video/topo-1280.mp4` (16:9, 1280×720, ≈4,6 MB, poster `topo-poster.webp`) e `src/assets/video/topo-retrato.mp4` (9:16 recortado no centro, 540×960, poster `topo-retrato-poster.webp`). `muted playsinline loop`, `preload="metadata"`, poster sempre; escolha a versão por largura (como em `../Advocacia Varela/src/js/sections/topo.js`). Com movimento reduzido: só o poster, sem autoplay.

## Movimento

- Lento e arquitetônico: 0.9–1.6s, `expo.out` / `power3.out` / `power2.inOut` nos scrubs. Deslocamentos ≤ 32px (exceto transições de dobra descritas abaixo). Escala entre 0.92 e 1.04 (exceto o "Quadro"). Sem bounce/elastic, nada girando, nada piscando.
- Fotos: máscara abrindo (`clip-path: inset(...)`) + foto 1.12→1 por dentro. Parallax sutil (≤ 60px) com `scrub` 0.6–1.
- `pin`/`sticky` com scrub só ≥ 1024px e com movimento (via `ctx.gsap.matchMedia()`), no máximo ~250% da altura da tela por dobra. Ponteiro (cursor próprio, ímã, tilt) só com `ctx.desktop`, sutil.
- Tudo com `:hover` **e** `:focus-visible`; operável por teclado; no toque, gesto equivalente (swipe/tap).
- **Movimento reduzido (`ctx.reduce`)**: sem Lenis, sem scrub/pin/parallax/autoplay; estado final visível e usável. As transições de dobra viram cortes secos (o tema noite ainda liga/desliga, instantâneo).
- Só `transform`/`opacity`/`clip-path` (e cor de fundo na transição "Noite").
- Genéricos prontos (só atributos; ver `motion.js`): `data-split` (título sobe linha a linha), `data-split="manual"`, `data-reveal` / `data-reveal="fade|scale"` / `data-reveal-delay`, `data-contar="140" data-sufixo="+"`, **`data-foto`** (máscara abrindo + foto 1.12→1; ponha num `.foto`), **`data-parallax="40"`** (a `<img>` de dentro anda ±40px; NÃO combine com `data-foto` no mesmo elemento — use um invólucro interno). Estados iniciais só com `html.js-motion` (fallback de 8s no `index.html`).
- `ctx = { gsap, ScrollTrigger, SplitText, lenis, reduce, desktop }`. Para rolar: `import { rolarPara } from '../motion.js'`. Para WhatsApp com texto livre: `import { linkWhatsAppTexto, mensagemBriefing } from '../config.js'`.

## Texto e regras do setor (CAU)

- Português do Brasil, tom editorial, calmo, seguro, sem exclamações e sem jargão de vendas. Frases curtas. "Você". Público: famílias de alta renda em São Paulo construindo, reformando ou mobiliando casa/apartamento.
- **Proibido**: preço, honorários em valor, "orçamento grátis", "grátis", desconto, "promoção"; autoelogio comparativo ("o melhor", "líder", "nº 1"); prazo garantido; urgência ("últimas vagas", "não perca"); prêmios/publicações inventados; nomes de clientes reais.
- **Obrigatório no rodapé**: "Responsável técnica: Arq. Cecília Moura · CAU A000000-0" (exemplo), "Moura Arquitetura & Interiores Ltda. · CNPJ 00.000.000/0001-00" (exemplo) e "Imagens ilustrativas. Página de demonstração com dados de exemplo."
- Dados de exemplo: estúdio desde 2009 (16 anos); 140+ projetos entregues; 92 mil m² projetados; no máximo 6 casas novas por ano; equipe de 9 arquitetos e designers; endereço "Rua Exemplo, 000 · Jardim Europa · São Paulo – SP"; atendimento com hora marcada, seg a sex, 9h–19h; e-mail estudio@mouraarquitetura.com.br; Instagram @moura.arq; WhatsApp via `data-wa`.
- Sócia: **Cecília Moura**, arquiteta (FAU-USP), sócia fundadora, CAU A000000-0 (exemplo) — retrato `cecilia`.
- Projetos (nome · local · área · ano · escopo · foto):
  - **Casa Jardim Europa** · São Paulo, SP · 620 m² · 2024 · arquitetura e interiores · `sala` (topo, manifesto e comparativo)
  - 01 **Casa Cidade Jardim** · São Paulo, SP · 720 m² · 2024 · arquitetura e interiores · `fachada`
  - 02 **Casa Baleia** · São Sebastião, SP · 540 m² · 2023 · arquitetura e interiores · `praia`
  - 03 **Apartamento Alto de Pinheiros** · São Paulo, SP · 310 m² · 2023 · interiores · `apartamento`
  - 04 **Casa Pacaembu** · São Paulo, SP · 460 m² · 2022 · reforma e interiores · `escada`
  - 05 **Casa Jardim América** · São Paulo, SP · 610 m² · 2021 · arquitetura e interiores · `banho`
- WhatsApp: qualquer `<a … data-wa="<contexto>">` vira link (contextos em `config.js`: topo, nav, manifesto, projetos, croqui, materiais, processo, estudio, duvidas, contato, flutuante). A conversão principal é o **briefing** (`#contato`): os CTAs "Começar um projeto" do topo e da nav levam a `#contato` (sem `data-wa`); os demais podem ir direto ao WhatsApp.

## Ordem, ids, folio e fundos

| # | Dobra (arquivos) | id | `data-folio` | Fundo | Parte |
|---|---|---|---|---|---|
| 1 | topo (nav + menu + vídeo) | `topo` | — (folio some) | vídeo | A |
| 2 | manifesto | `manifesto` | Manifesto | `--linho` | A |
| 3 | projetos | `projetos` | Projetos | transparente → **noite** | B |
| 4 | croqui | `croqui` | Do croqui ao espaço | `--linho` | B |
| 5 | materiais | `materiais` | Materiais | `--linho` | C |
| 6 | processo | `processo` | Processo | `--areia` | C |
| 7 | estudio | `estudio` | Estúdio | `--linho` | D |
| 8 | duvidas | `duvidas` | Perguntas | `--linho` | D |
| 9 | contato (+ rodapé + botão flutuante) | `contato` | Briefing | `--papel` (folha) | D |

Nav: Projetos `#projetos` · Materiais `#materiais` · Processo `#processo` · Estúdio `#estudio` · Perguntas `#duvidas` + "Começar um projeto" (`#contato`).

Cada `<section id="…" class="<prefixo>" data-dobra="<dobra>" data-folio="…" aria-labelledby="<id>-titulo">` com `h2#<id>-titulo` (só o topo tem `h1`). O `.rotulo__num` de cada dobra segue o folio: manifesto 01, projetos 02, croqui 03, materiais 04, processo 05, estúdio 06, perguntas 07, briefing 08.

## Transições entre dobras (cada uma tem UM dono)

Combinação só pelos seletores/atributos públicos listados aqui. Não estilize nem anime elementos de outra parte.

1. **Quadro** (topo → manifesto) · **dono: Parte A**. O vídeo do topo, em tela cheia, encolhe com a rolagem e vira um **quadro emoldurado** (passe-partout de papel + legenda de ficha) que pertence ao manifesto; ao terminar, o quadro rola junto com o texto do manifesto como se sempre tivesse estado ali. Público: `.mani-quadro` (o lugar final do quadro no manifesto).
2. **Noite** (manifesto → projetos → croqui) · **dono: Parte B**. Quando `#projetos` ocupa o meio da tela, B liga `document.documentElement.dataset.tema = 'noite'` (e desliga ao sair, para cima ou para baixo); o `<body>` escurece de linho para carvão em `--dur-tema` (0.9s, já no `base.css`) e volta ao sair. B também troca `<meta name="theme-color">` (`#1e1a17` ↔ `#f2ece2`). Público: `html[data-tema="noite"]` + tokens `--tema-*`. A nav (A), o folio (base) e o botão flutuante (D) usam os tokens `--tema-*` para inverter junto.
3. **Fio** (materiais → processo) · **dono: Parte C**. Um filete de 1px que sublinha a paleta de materiais se desenha com a rolagem, "dobra a esquina" na passagem de dobra e vira a linha vertical do processo, que se preenche em argila conforme as etapas passam.
4. **Folha** (dúvidas → contato) · **dono: Parte D**. O briefing é uma folha de papel (`--papel`) que sobe por cima do fim das dúvidas; as dúvidas recuam (escala 0.96, opacidade 0.5) por baixo dela, como um papel deslizando sobre a mesa.
5. **Folio** (todas) · **dono: base (main.js/base.css, já pronto)**. Cabeça corrida vertical na margem esquerda (≥ 1024px): "02 / 08 — Projetos"; troca o nome com uma máscara ao mudar de dobra; some no topo; inverte na noite. Para não colidir, **nenhum texto ou controle nos primeiros 40px da esquerda da tela em ≥ 1024px** (o `--gutter` já garante isso; cuidado com elementos em tela cheia/pinados).

### Contratos públicos (os únicos pontos de contato entre partes)

| Quem escreve | O quê | Quem lê |
|---|---|---|
| B (projetos.js) | `html[data-tema="noite"]` liga/desliga + `<meta name="theme-color">` | base (body, folio), A (nav), D (botão flutuante) |
| A (topo.js) | `html.menu-aberto` enquanto o menu de celular está aberto | D (esconde o botão flutuante) |
| A (topo.js) | `html.passou-topo` quando o topo saiu da tela (nav ganha fundo) | D (mostra o botão flutuante) |
| A (nav) | nav fixa com **76px** (≥ 1024) / **64px** (celular) de altura | todos: `sticky` com `top` ≥ 96px; âncoras já têm folga |
| A | `.mani-quadro` (lugar final do quadro do topo) | só A |
| C | `.mat-fio` (fim de materiais) e `.proc-linha` (processo) | só C |

## Conferência visual (obrigatória, objetiva: no máximo 3 rodadas)

```
node scripts/shot.mjs --selector '#<id>' --width 1440 --height 900 --wait 1800 --scroll-through --out .tmp-shots/<dobra>-desk.png
node scripts/shot.mjs --selector '#<id>' --width 390 --height 844 --mobile --wait 1800 --scroll-through --out .tmp-shots/<dobra>-mob.png
node scripts/shot.mjs --selector '#<id>' --width 1440 --height 900 --reduced-motion --out .tmp-shots/<dobra>-reduced.png
```
Abra os PNGs (Read) e corrija o que estiver feio, desalinhado, cortado ou ilegível; confira também 1024px e 768px. Para estados intermediários (pin, scrub, transições), escreva um script Playwright curto em `.tmp-shots/` (porta **5260**). Console limpo. `npx vite build --outDir .tmp-build-<dobra>` tem de compilar (apague a pasta depois).
