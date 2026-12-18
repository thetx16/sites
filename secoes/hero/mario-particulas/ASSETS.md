# Assets do avatar frontal

| Uso | Origem | Desktop e celular | Enquadramento e dependência |
|---|---|---|---|
| Frente, cores e fallback | Única imagem enviada, assets/frente.webp | 412 × 640 px, WebP RGB, 19.700 bytes | Corpo inteiro, proporção 103∶160. Máscara vetorial local compartilhada entre o fallback e a leitura RGBA no canvas. Margem de 2 px no raster. |
| Volume e máscara de movimento | TFBuilder 9.1, perfil próprio em js/perfil.mjs | Mesmo mapa 416 × 644 | Duas superfícies estimadas, contorno e articulação. Sem vistas adicionais. |
| Cenário e título | CSS, SVG e canvas locais | Escala responsiva | O cenário não faz parte da máscara. Sem download de fontes. |
| Identidade | /logo-tf.svg da biblioteca | Vetor original | Disponível na raiz do build. |
| Capa do catálogo | Render local dos shaders com título e cenário da página | WebP 720 × 405 | Derivada da página para a grade de referências. |
