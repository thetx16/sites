# OUZE — Comunicação Visual V5 — Engenharia reversa e implementação

- ID: `ouze`
- Fonte: [`sites-completos/ouze/`](https://github.com/thetx16/sites/tree/ae67e47805ee6c5a848a5f62afd22bd88b7761fa/sites-completos/ouze)
- [Prévia](https://sites-five-opal.vercel.app/sites-completos/ouze/)
- Commit analisado: `ae67e47805ee6c5a848a5f62afd22bd88b7761fa`
- Árvore da referência: `401eb79ed3eb9bc546723f802e007b24abe4ab1c`
- Perfil: Imersivo
- Reutilizar para: Fachada editorial, storytelling por capítulos, comparação dia/noite e projeto versus obra.

Método: leitura estática do entry e arquivos de autoria/trechos de efeitos relevantes. Não implica teste visual, benchmark ou validação de integrações. A copy é decomposta por função e sequência, sem reproduzir textos comerciais integralmente. Exemplos de assets são caminhos de referência, não autorização de uso. Para adaptar, leia somente os seletores/módulos indicados; se a árvore do código mudou, revise o guia da parte afetada. Não execute scripts comerciais de origem durante análise.

## Layout e copy
index.html, assets/css/style.css e assets/js/main.js. Navy #172236, noite #080d15, lime #8bf000, fundo #101823, texto #f6f7f8; títulos compactos e destaques verdes. Hero desktop com foto à direita, copy à esquerda e scrims de contraste. Mobile V5: foto em faixa acima da copy em fluxo natural; sem sobrepor título ao objeto. Ordem: #topo (crescimento precisa ser percebido) → #rua (quatro capítulos de percepção da fachada) → #projeto3d (aprovação visual em três etapas) → #comparador (projeto/obra) → #obras (rail de portfólio) → #servicos (ACM, letras, LED, totens, sinalização, franquias) → #diferenciais → #processo (quatro passos) → #depoimentos → #orcamento → #duvidas → .final → footer/dock. A copy parte da percepção de valor e conduz à segurança de aprovar antes de investir. O prazo entre colchetes na CTA final é placeholder; não repetir nem tratar como promessa validada.

## Efeitos e contratos
- .chapters tem altura 290vh na definição de desktop; .chapter-stage, .chapter-img e .chapter-day; setChapter troca estado/data-chapter; controles podem navegar para progresso do scroll.
- #projeto3d: setStage alterna desenho técnico, materiais e iluminação; barras de navegação; representação por imagens/SVG, não confundir com renderizador 3D.
- .compare/#compare-range atualiza --pos e aria-valuetext; initPair carrega par oficial sob IO, com fallback. Rail usa scrollBy e controles #prev/#next.
- layout/paint/paperTarget: geometria em cache, RAF por evento, progresso e transição de superfície com curva smooth e histerese (0,55/0,45); alternância dia/noite por data-mode; navegação dock por seção.
- .spot acompanha ponteiro fino; reveals por IO; motion reduzido e compact max700 têm alternativas. Breakpoints adicionais para telas baixas e tablet, CSS final mobile prioritário.

## Assets e aplicação
assets/img/hero-dia.webp, hero-noite.webp, hero-mobile.webp, estudo-tecnico.svg, detalhe-acm/iluminacao/vidro.webp, logo vetorizada. Pares de fachada precisam mesma perspectiva, lente e recorte. Arquivos oficiais externos consultados no código são dependências de origem: substituir por fotos autorizadas locais com fallback. Primeiro montar hero e seções; depois capítulos, comparação e canvas cromático; validar modo manual, scroll reverso, mobile e falha de rede. Formulário demonstrativo: não copiar integrações. Leia LEIA-ME.md/REGISTRO-TF.json quando precisar de proveniência adicional (não analisados integralmente neste mapa).

## Checklist antes de entrega
- Conferir conteúdo e dados do cliente, direitos de assets, destinos de CTA e licenças.
- Abrir apenas arquivos de implementação relevantes, adaptar tokens/seletores, evitar bibliotecas duplicadas.
- Conferir desktop/mobile, altura curta, teclado, reduced-motion, fallback sem JS e console quando aplicável; não declarar teste não realizado.
- Registrar IDs e caminhos usados no projeto de destino e, após entrega efetiva, no registro de inteligência.

## Mapa de decomposição visual e produção de assets — V2

Quantidade = slots/masters da referência, não necessariamente novas gerações. Dimensões são declaradas no HTML, não medidas binárias; w indica largura de variante. Sugestões de novos recortes não são medidas originais. Inventário não confirma carregamento em navegador. Arquivos com mesmo master devem ser derivados, não gerados novamente.

| Seção/slot | Quantidade/tipo | Origem e dimensões declaradas | Direção de produção desktop/mobile |
|---|---|---|---|
| #topo | 1 foto noturna | hero-noite.webp 1672×941, inclusive source ≤700px no HTML atual | Fachada real, área de texto à esquerda desktop; mobile imagem acima do texto, novo crop só se necessário. |
| #rua | 2 estados + 2 crops mobile | hero-noite, hero-dia 1440×810, hero-mobile, dia-mobile.webp | Mesma câmera, lente e geometria; mudar apenas iluminação. Mobile dimensões a conferir. |
| #projeto3d | Fachada reutilizada + desenho | estudo-tecnico.svg e fachada-conceito.svg | Traçado sobre perspectiva aprovada, não exige modelo 3D real. |
| #comparador | 1 par | HTML hero-noite e estudo-tecnico 1672×941; JS tenta par oficial externo | Solicitar projeto/obra real alinhados e locais. |
| #obras | 1 foto por case | Rail usa arquivos oficiais externos com fallback | Solicitar portfólio autorizado; quantidade pelo briefing. |
| #servicos | 3 fotos + ícones | detalhe-acm 820×443, iluminacao 820×380, vidro 820×354 | Close por material. |
| Diferenciais, processo, prova, orçamento, FAQ, final | Marca e dados | logo SVG 334×67 e favicon | Sem foto adicional obrigatória. |

### Aplicação guiada
Cruzar somente as seções escolhidas com material já entregue. Solicitar primeiro identidade, dados comerciais e fotos reais/autorizadas. Gerar ilustração apenas se apropriado; aprovar master antes de derivar camadas, pares, mobile, thumbs e posters. Definir área livre de texto, enquadramento, alpha, formatos, peso e fallback. Registrar no ASSETS.md do projeto: slot, prioridade, quantidade, dimensões desktop/mobile, formato/alpha, ação solicitar/gerar/derivar/reutilizar/CSS, status, dependência e fallback. Validar dimensões reais, existência, direitos, decode e alinhamento antes de entregar; não marcar produzido sem arquivo.
