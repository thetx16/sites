# Moura — Arquitetura — Engenharia reversa e implementação

- ID: `arquitetura-moura`
- Fonte: [`sites-completos/arquitetura-moura/`](https://github.com/thetx16/sites/tree/ae67e47805ee6c5a848a5f62afd22bd88b7761fa/sites-completos/arquitetura-moura)
- [Prévia](https://sites-five-opal.vercel.app/sites-completos/arquitetura-moura/)
- Commit analisado: `ae67e47805ee6c5a848a5f62afd22bd88b7761fa`
- Árvore da referência: `9e867a96bd4244263518b1dff001008e24bfb92c`
- Perfil: Imersivo
- Reutilizar para: Editorial premium; vídeo que vira quadro, galeria horizontal pinada, comparador e processo contínuo.

Método: leitura estática do entry e arquivos de autoria/trechos de efeitos relevantes. Não implica teste visual, benchmark ou validação de integrações. A copy é decomposta por função e sequência, sem reproduzir textos comerciais integralmente. Exemplos de assets são caminhos de referência, não autorização de uso. Para adaptar, leia somente os seletores/módulos indicados; se a árvore do código mudou, revise o guia da parte afetada. Não execute scripts comerciais de origem durante análise.

## Arquitetura e direção visual
Vite com partials HTML, módulos JS por dobra e CSS dividido por seção. Fraunces Variable + Inter Tight (fontsource local). Linho #f2ece2, areia #e8dfd1, papel #f8f4ee, argila #9c5134, carvão #1e1a17. A galeria altera o tema da página; as demais dobras possuem superfícies próprias. Layout de revista: grandes fotografias, títulos serifados, legendas, grids assimétricos e respiro.

## Ordem, layout e lógica da copy
| Dobra | Composição e função narrativa |
|---|---|
| topo | Vídeo integral, navegação, título sensorial sobre luz/matéria/tempo, CTA e ficha de projeto. |
| manifesto | Texto de posicionamento + quadro fotográfico e números; introduz filosofia antes do portfólio. |
| projetos | Cinco casos em trilha horizontal; título de prova, cartões de projetos, contador e CTA portfólio. |
| croqui | Comparador desenho/foto: materializa a transformação prometida. |
| materiais | Lista de amostras e imagem contextual que muda; explica critério e durabilidade. |
| processo | Seis etapas, da escuta à entrega/styling; reduz incerteza. |
| estudio | Retrato, foto secundária, citação e assinatura; humaniza autoridade. |
| duvidas | Seis perguntas sobre escopo, prazo, honorários e obra. |
| contato | Briefing com prévia da mensagem e CTA, seguido de rodapé. |

## Mapa técnico de movimento
- src/js/main.js inicializa módulos, importa tokens e CSS; src/js/motion.js registra GSAP, ScrollTrigger, SplitText e Lenis; data-split, data-reveal, data-contar, data-foto e data-parallax são contratos genéricos. Centralizar o ticker e refresh.
- src/js/sections/topo.js + manifesto.js: transição Quadro, vídeo em tela cheia encolhe até passe-partout na próxima dobra; vídeo desktop/mobile selecionado em 768px, poster antes do vídeo, pausa fora da tela. Quadro em desktop ≥1024 com movimento; mobile/tela baixa: foto estática com máscara de entrada. Menu com foco preso e estado sobre vídeo/vidro.
- projetos.js: html[data-tema="noite"], meta theme-color, pin e trilha translateX com scrub 1, parallax das fotos, cartão central iluminado, drag e contador. Abaixo de 1024px ou reduced-motion: scroll-snap nativo.
- croqui.js: CSS --pos, pointer capture, teclado e pan-y; entrada 92→50% com scrub desktop; varredura única mobile, estático em reduced-motion; interação cancela a entrada.
- materiais.js: mudança da foto com máscara de baixo para cima e escala 1.08→1, acionada por hover/foco/toque ou linha central; pré-decode perto da seção. Filete animado conecta a processo.js, que acende etapas conforme a linha cresce.
- estudio.js: máscara, parallax em wrappers distintos, citação por palavras com scrub desktop; duvidas.js: acordeão com altura auto e refresh; contato.js: transição Folha (FAQ recua, contato sobrepõe), wordmark por caracteres, botão flutuante cede aos CTAs.

## Assets e implementação
Abrir src/partials/<dobra>.html + src/styles/sections/<dobra>.css + src/js/sections/<dobra>.js; tokens em src/styles/tokens.css. Hero: src/assets/video/topo-poster.webp, topo-retrato.mp4, topo-1280.mp4. Comparador: sala-1600.webp/croqui-1600.webp alinhados; projetos e materiais: pares 800/1200, amostras e retrato. Recriar primeiro estrutura sem motion; depois Quadro, Noite, trilha, comparador e Fio isoladamente. Não copiar contatos/config.js. Validar pin, resize, troca de mídia, teclado e fontes antes de publicar. Fonte complementar docs/BRIEF.md (existência verificada; não usado como prova de execução).

## Checklist antes de entrega
- Conferir conteúdo e dados do cliente, direitos de assets, destinos de CTA e licenças.
- Abrir apenas arquivos de implementação relevantes, adaptar tokens/seletores, evitar bibliotecas duplicadas.
- Conferir desktop/mobile, altura curta, teclado, reduced-motion, fallback sem JS e console quando aplicável; não declarar teste não realizado.
- Registrar IDs e caminhos usados no projeto de destino e, após entrega efetiva, no registro de inteligência.

## Mapa de decomposição visual e produção de assets — V2

Quantidade = slots/masters da referência, não necessariamente novas gerações. Dimensões são declaradas no HTML, não medidas binárias; w indica largura de variante. Sugestões de novos recortes não são medidas originais. Inventário não confirma carregamento em navegador. Arquivos com mesmo master devem ser derivados, não gerados novamente.

| Seção/slot | Quantidade/tipo | Origem e dimensões declaradas | Direção de produção desktop/mobile |
|---|---|---|---|
| #topo | 1 filme desktop + 1 mobile, 2 posters | topo-1280.mp4, topo-retrato.mp4; posters 1280×720 e 540×960; mobile ≤767px | Mesma composição, espaço para título; poster do quadro inicial, medir duração/codec do vídeo. |
| #manifesto | 1 foto horizontal reutilizável | sala-1200.webp 1200×670; 800/1200w | Fallback do quadro de vídeo. |
| #projetos | 5 fotos | fachada/praia 1600×1073; apartamento/escada/banho 1600×1986; 480–1600w | 2 horizontais e 3 verticais, casos reais. |
| #croqui | 1 par, reutiliza sala | sala/croqui-1600.webp, HTML 2400×1340 | Mesmo ângulo, perspectiva e recorte; desenho sobre master aprovado. |
| #materiais | 6 fotos reaproveitadas + 6 amostras | banho, escada, fachada, praia, sala, apartamento; travertino/concreto/cumaru/freijo/terracota/linho-oliva 240×240 e 480w | Amostras quadradas, escala/luz coerentes. |
| #processo | 1 foto | mesa-800.webp 800×537, 480/800/1200w | Processo real. |
| #estudio | 2 fotos | cecilia-1200.webp 1200×1490; materiais-800.webp 800×537 | Retrato autorizado e detalhe. |
| FAQ, contato, rodapé | Marca, ícones, dados | HTML/SVG | Sem foto adicional obrigatória. |

### Aplicação guiada
Cruzar somente as seções escolhidas com material já entregue. Solicitar primeiro identidade, dados comerciais e fotos reais/autorizadas. Gerar ilustração apenas se apropriado; aprovar master antes de derivar camadas, pares, mobile, thumbs e posters. Definir área livre de texto, enquadramento, alpha, formatos, peso e fallback. Registrar no ASSETS.md do projeto: slot, prioridade, quantidade, dimensões desktop/mobile, formato/alpha, ação solicitar/gerar/derivar/reutilizar/CSS, status, dependência e fallback. Validar dimensões reais, existência, direitos, decode e alinhamento antes de entregar; não marcar produzido sem arquivo.
