# Stitch — Avatar em partículas (V1)
Protótipo independente inspirado no comportamento de avatar-particulas (Sintonia, commit 42211105e999b413ac840486675922516ab6688c); não altera a referência ou BALY.

## Asset e método
Imagem frontal fornecida pelo usuário, 736 × 1041. Vetorização simplificada baseada nos contornos e nas cores, embutida no HTML. O SVG é rasterizado localmente para amostrar uma máscara RGBA; campo de distância 2D aproxima profundidade e normais. Nuvem de pontos 2.5D com volume frontal/traseiro inferido, não uma malha 3D fiel ou reconstrução de vistas ocultas. Personagem e direitos pertencem aos respectivos titulares; estudo visual não oficial.

## Runtime
WebGL 1 / GLSL, buffer de 160.000 pontos, 46.000 iniciais no mobile; redução adaptativa por frame time; seed fixo; rotação parcial da cabeça em torno do pescoço por atributo regional; corpo sem rotação; iluminação com cursor, montagem em anel, botões tracking/centralizar/remontar. DPR limitado, suspensão em aba invisível ou fora da viewport, suporte toque e movimento reduzido, fallback SVG. Sem CDN nem dependências externas. SVG e runtime no mesmo index.html.

## Validação
Conferir carregamento WebGL, fidelidade do desenho, movimento da cabeça e junção no pescoço, toque, fallback, FPS e qualidade visual em aparelhos reais. Em construção até aprovação explícita; sem alegações de benchmark.
