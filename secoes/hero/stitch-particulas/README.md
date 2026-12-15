# Stitch — Avatar em partículas (V1)
Protótipo independente inspirado no comportamento de avatar-particulas (Sintonia, commit 42211105e999b413ac840486675922516ab6688c); não altera a referência ou BALY.

## Asset e método
Imagem frontal fornecida pelo usuário, 736 × 1041. Vetorização simplificada baseada nos contornos e nas cores, embutida no HTML. O SVG é rasterizado localmente para amostrar uma máscara RGBA; campo de distância 2D aproxima profundidade e normais. Nuvem de pontos 2.5D com volume frontal/traseiro inferido, não uma malha 3D fiel ou reconstrução de vistas ocultas. Personagem e direitos pertencem aos respectivos titulares; estudo visual não oficial.

## Runtime
WebGL 1 / GLSL, buffer de 160.000 pontos, 46.000 iniciais no mobile; redução adaptativa por frame time; seed fixo; rotação parcial da cabeça em torno do pescoço por atributo regional; corpo sem rotação; iluminação com cursor, montagem em anel, botões tracking/centralizar/remontar. DPR limitado, suspensão em aba invisível ou fora da viewport, suporte toque e movimento reduzido, fallback SVG. Sem CDN nem dependências externas. SVG e runtime no mesmo index.html.

## Validação
Conferir carregamento WebGL, fidelidade do desenho, movimento da cabeça e junção no pescoço, toque, fallback, FPS e qualidade visual em aparelhos reais. Em construção até aprovação explícita; sem alegações de benchmark.

## V2 — refinamento de tracking
- Alvo relativo ao centro projetado do rosto, em vez do centro da viewport; iluminação continua respondendo à viewport.
- Yaw ±33°, pitch assimétrico: até 19° para cima e 33° para baixo (V1: ±11°). Suavização exponencial mais responsiva (11 s⁻¹ para cabeça; 8 s⁻¹ para luz). Corpo e geometria preservados; centralização reinicia ambos os alvos.
- Sintaxe JavaScript e valores-alvo em amostras verticais conferidos estaticamente. Validação visual do pescoço e movimento em navegador permanece pendente.

## V3 — tipografia temática
Slackey (Sideshow, Apache-2.0), carregada pelo Google Fonts com display=swap e fallback de sistema. Título em caixa alta, leve inclinação e sombra; fonte aplicada também à identificação do experimento e aos controles. Textos auxiliares preservados para legibilidade. Lettering original do filme não é uma fonte oficial pública. Runtime WebGL e tracking V2 preservados byte a byte. Validação visual e disponibilidade do CDN no navegador pendentes.

## V4 — geometria volumétrica e interações anatômicas
### Referências e decisões
Vistas fornecidas pelo usuário: personagem sentado com boca aberta (frente e costas); em pé (frente, perfil, costas e 3/4); estudo esquelético ilustrativo; imagem frontal anterior sentado de boca fechada. O topo e as proporções ocultas são estimados. A reconstrução é procedural estilizada, sem fotogrametria, malha oficial ou escaneamento.

### Implementação
- Geometria 3D amostrada de elipsoides, segmentos de membros e orelhas curvas de espessura variável, com cores regionais, marcas dorsais e cauda. 160 mil pontos determinísticos no desktop, até 46 mil no mobile, densidade adaptativa. O modelo é uma nuvem de pontos de superfícies paramétricas, não uma malha contínua com skinning exportável.
- Pose inicial em pé. Clique na barriga alterna em pé/sentado, interpretação escolhida porque o usuário pediu iniciar em pé e levantar ao clicar. As mesmas partículas interpolam suas posições e normais entre poses articuladas por segmentos. Não há troca de imagem ou dissolução de nuvens.
- Clique no rosto alterna sorriso aberto/fechado. Abertura recortada no shader, deformação da região mandibular e deslocamento/visibilidade de dentes, língua e cavidade oral volumétricos. Tracking V2 preservado (pitch assimétrico, yaw, resposta suave).
- Controles alternativos acessíveis por botão; vista oblíqua opcional de 119 graus, retorno frontal, remontagem. Tipografia Slackey V3 preservada. Fallback estático anterior mantido, identificado como V3. Código V3 preservado em index-v3.html no repositório.

### Validação realizada
- Sintaxe JavaScript verificada; geração isolada de 160.000 pontos, 2.720.000 floats finitos, 6 regiões.
- Simulação de eventos com WebGL simulado (sem compilação GLSL): estado inicial em pé/boca fechada, clique rosto abrir/fechar, clique barriga sentar/levantar, giro e centralização; todos passaram.
- Pendente: teste real de compilação/renderização WebGL, fidelidade visual da geometria, recorte do sorriso, continuidade de membros, hit regions em telas reais, toque, FPS, desempenho e aprovação do usuário. Mantida etiqueta Em construção.
