# GEM Voyage — landing page comercial

- Fonte: `landing-page/gem-voyage/` (árvore `292438bae269251b3e57687e41a7b88f0c903013`, commit `ea6a18e9784a8afa8f4886440021ac86861163e6`).
- Referência: `stel-energia` (árvore 40758779d0bef7f404cedafefcdffca1da529550), guia [Stel Energia](stel-energia.md). Identidade e mídia: [GEM Voyage](gem-voyage.md).
- Objetivo: pré-qualificar interessados em pacote, passagens e hospedagem, sem alterar a versão institucional.

## Modelagem de estrutura e funções

| Referência | Adaptação | Efeitos |
|---|---|---|
| Menu pill / hero em vídeo | Menu glass e hero panorâmica WebP com CTA + filtro rápido | Scroll nativo, ajuste do menu, picture responsivo |
| Faixas cruzadas | Faixas de modalidades de viagem | CSS marquee, pausa para reduced motion |
| Cards comerciais | Pacote, aéreo, hospedagem | Holofote/tilt apenas ponteiro fino; CTA pré-preenche modalidade |
| Calculadora | Planejador de orçamento e número de adultos | Range, resumo estimativo, pré-preenchimento formulário |
| Comparador | Tabs de perfis e destinos | Troca acessível e imagem responsiva sob demanda |
| Provas / bento | Benefícios verificáveis, processo de atendimento | Grid adaptativo; sem depoimentos ou estatísticas fictícias |
| Sobre e FAQ | Identidade, objeções e orientação da jornada | FAQ nativo, reveal leve |
| Captação | Formulário qualificado em três passos | Validação, resumo e mensagem para WhatsApp |

## Ativos e performance

`landing-page/gem-voyage/ASSETS.md` mapeia todos os slots. Hero desktop/mobile em WebP, preload condicional, marca SVG, imagens 400/640/originais com srcset e lazy; imagem final WebP. Sem vídeo, sem frameworks ou GSAP, menu e animações nativas com reduced motion. Escopo de cache CDN específico.

## Conversão e limitações

Filtros: serviço, região/destino, cidade de partida, período, número de adultos/crianças, orçamento, nome, telefone e aceite. O planejador expressa disponibilidade de orçamento, não preço de pacote. O formulário prepara no navegador um resumo para revisão, cópia ou envio pelo WhatsApp. Antes de campanha real: validar política, contato e webhook/CRM, monitorar métricas e medir conversão. Não indexar a prévia. Não há comprovação de ganho de conversão sem medição.

## V2 — identidade em superfícies escuras
Os 23 paths e viewBox da logo aprovada permanecem idênticos. Variantes claras com branco, azul-céu e laranja original nas áreas escuras, sem retângulos brancos de apoio; menu claro mantém marca original. Light Trace copia o mapa anatômico efetivo do site institucional: arcos, diamante, avião/rastros, letras e Turismo, traçado e cauda reais por path, duração aproximada de 2,7 s incluindo saída, skip/Escape/reduced-motion/watchdog e armazenamento de sessão específico da LP. Replay `?intro=1`. Sem alterar a versão institucional.

## V3 — vídeo na hero
MP4 H.264 desktop 1280×720 (~1,09 MB) e mobile 540×540 (~327 kB), 10 segundos, áudio removido. Poster WebP do frame inicial, preload adaptativo e fallback. Revelação desfocada de 1,05 s com leve escala, após a abertura de marca. Autoplay silencioso/inline/loop apenas na hero visível; pausa fora da viewport, guia oculta, fallback para reduced motion/Save-Data/2G. Arquivos institucionais não alterados.
## V4 — card de experiências full-bleed
A foto cobre todo o artigo das quatro abas, inclusive o fundo da descrição/CTA, preserva o recorte e contorno arredondado. Degradê localizado no terço inferior; texto iluminado, CTA original. Brasil com imagem ilustrativa restaurada por IA, geografia inspirada na foto original, Pão de Açúcar em foco e cores naturais vivas. Quatro WebP com srcset/lazy (480/800/1100/1448 px). O restante das imagens, hero em vídeo, formulário e institucional não foram alterados.

## V5 — recorte temporal de vídeo
Novo vídeo fornecido pelo usuário, de 10 s ao final, mantendo cortes/transições originais. Descarte integral da faixa de áudio; versões H.264 faststart desktop (1280×720, 1,47 MB) e mobile (540×540, 507 kB) com recorte central. Posters do primeiro frame, URLs versionadas e demais mecanismos de performance e animação da V3 preservados. Sem alteração do institucional.

## V6 — entrada imediata do vídeo
A hero seleciona a variante responsiva e inicia a reprodução silenciosa durante a abertura do logo, sem esperar o término da animação. O primeiro frame em reprodução substitui o poster com uma transição de opacidade de 160 ms. O vídeo pausa quando a mídia sai da tela ou a aba fica oculta, e mantém o poster em caso de falha, economia de dados ou movimento reduzido.

## V7 — mensagens de atendimento
O simulador gera um link de conversa com orçamento unitário, adultos e total estimado. Um botão secundário leva esses dados para o formulário. A última etapa do formulário apresenta o resumo e abre a conversa com os dados da cotação. O visitante confirma o envio no WhatsApp.

## V8 — compartilhamento social
Imagem Open Graph e Twitter: logo original vetorial rasterizada em PNG 1000×1000, com fundo branco, proporção preservada, margens e URL absoluta versionada. Arquivo exclusivo da prévia social, sem alterar o vídeo ou a interface.

## V9 — zoom cinematográfico do diamante
Light Trace preserva a animação por comprimento e anatomia, acelerada para 1,46 s. O primeiro contorno fechado do path `#diamond` define uma abertura real no fundo por máscara SVG luminância. A câmera de 720 ms usa pivô interno (164,1; 37), amplia o contorno e converge ao centro da viewport, com escala final pela diagonal e raio seguro de 18 unidades. O restante da marca dissolve durante o zoom; o site real é visível através da máscara, incluindo o vídeo iniciado em paralelo. Duração de 2,18 s + frame inicial; watchdog de 3 s, skip, Escape, reduced motion, replay e resize preservados. Geometria e fluxos testados em simulação; teste visual em navegador depende de disponibilidade.

## V10 — setas TFBuilder
SVG canônico de `biblioteca/biblioteca.js`, seção 5.2 da skill. Geometria e proporção preservadas: CTAs de rolagem apontam para baixo; abas e avanço de formulário à direita; voltar à esquerda, topo para cima, WhatsApp externo na diagonal superior direita. Hover preserva a orientação. Selects utilizam a mesma geometria no fundo e preservam seletor nativo em cores forçadas; privacidade utiliza o SVG com indicação de expansão. Os sinais de mais do FAQ permanecem como controles de expansão, sem função direcional. HTML/CSS exclusivos da LP, CSS `v=8`, sem alteração de conteúdo, scripts ou integrações. Conferência estática dos caminhos vetoriais e destinos.

## V11 — planejador estilizado e vidro fosco
O planejador adapta os módulos ativos de `stel-energia`: `stel-slider-v09-1.css` (range nativo, trilho preenchido via percentual, thumb redondo luminoso, teclado e toque), `stel-calc-3d-v10-10.js/css` (perspectiva 1200 px, interpolação de tilt, luz e profundidade dos valores, reset de scroll/visibilidade; toque mais suave somente no slider para preservar controles) e `stel-effects-v10-7.js`/`stel-effects-v10-4.css` (holofote radial de perímetro e superfície, movimento de repouso e ponteiro apenas nos grupos visíveis, save-data e reduced motion). Gradientes e realces convertidos de lime para azul-marinho/laranja. Menu glass com blur/saturação, transparência branca-azulada, textura de ruído SVG embutida e fallback opaco. Mantidos HTML semântico, valores e encaminhamento WhatsApp, mídia da hero, logo, setas V10 e versão institucional. CSS v9 e JS v5. Validação estática de sintaxe e faixas min/initial/max; verificação visual completa em navegador não realizada.
