# Neural Form — cérebro 3D em partículas V1
Experiência independente, ilustrativa, não anatômica clínica. Modelo volumétrico procedural (não foto 2.5D nem GLB importado). Implementação original da geometria; reaproveita o runtime WebGL/GLSL da referência interna baly-3d-particulas (commit 124f230a7f44c92a1c6d306f97fcad8ebabfd112, viewer blob b9b3d3f156a64c59fd5cd04184d06a2cb2a27097). Estudo adicional: avatar-particulas/ENGENHARIA-REVERSA.md.
## Técnica
- Dois hemisférios paramétricos com fissura longitudinal, campo de sulcos, cerebelo e tronco estilizados; amostras determinísticas XYZ/RGB/normais por diferenças finitas.
- 330.000 pontos no desktop, 90.000 no mobile como padrão; faixa manual 20.000–330.000, adaptação por tempo de quadro, iluminação direcional, tracking, montagem, dispersão.
- Três eixos, pan, zoom, presets, toque/teclado; DPR limitado, pausa fora da viewport/aba oculta, prefers-reduced-motion, mensagem de fallback.
- HTML único, sem APIs, bibliotecas ou assets externos. Não há malha GLB, nem validação médica.
## Validação
Amostragem executada: 330.000 posições, normais e cores finitas. Teste visual/GPU real, FPS, acessibilidade e responsividade em dispositivos ainda pendentes. V1 em validação.
