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
