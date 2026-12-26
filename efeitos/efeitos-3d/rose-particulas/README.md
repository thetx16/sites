# Rose — caracteres em superfícies 3D
Estudo experimental TFBuilder, adaptação web de [FORM//FLUX / Rose](https://github.com/Sxnjiq/formflux/blob/d135021b9183332bd365996df41079a05caf3976/episodes/rose.py), MIT (Copyright 2026 Sxnjiq). Não é vídeo, imagem em parallax nem reconstrução monocular.

## Engenharia reversa
- `episodes/rose.py`: 42 pétalas distribuídas pelo ângulo áureo; perfil integrado em 36 passos, abertura progressiva por camada, comprimento variável na largura, curvatura e rufos; caule tubular curvo, três folhas e cinco sépalas. As fórmulas espaciais foram portadas de NumPy para JavaScript.
- `engine/geometry.py`: malhas paramétricas, normais e interpolação. `engine/sampling.py`: linhas de texto ancoradas à superfície pelo comprimento de arco, densidade por largura; adaptação usa 32 segmentos por linha e espaçamento fixo em unidades de mundo. Não porta o refinamento por curvatura integral, nem todos os filtros de colisão originais.
- `engine/particles.py`: estados de voo e assentamento; adaptação usa interpolação cúbica, arco de voo, sementes determinísticas, origem inferior para uma fração dos caracteres e dispersão comandada pelo slider.
- `engine/glyphs.py` (papel documentado no README original): atlas, instâncias e iluminação. Nesta versão: atlas procedural Canvas com fonte monoespaçada do sistema, quad por caractere, orientação aproximada por tangente, normal e iluminação de vértice. Sem a fonte DejaVu distribuída pelo original e sem bloom de pós-processamento.
- `model.mjs`: amostras de botão e flor aberta, malha e normal; `app.mjs`: mistura das duas posições animada na GPU, orientação e cor por instância, superfície escura de oclusão por nascimento, câmera, controles, fallback Canvas. O florescimento usa interpolação entre dois estados em vez de reavaliar toda a equação de perfil em cada frame. Não replica a edição de vídeo de 15 segundos.
- Referência interna de arquitetura: `avatar-particulas` (guia seções 9/5 do TFBuilder), com adaptação de densidade, controle de visibilidade, reduced-motion, fallback e montagem independente.

## Uso
Servir por HTTP(S). Three.js r170 via jsDelivr (versão fixada, licença MIT em LICENSE-THREE); se o WebGL/CDN falhar, a alternativa Canvas projeta a mesma geometria e mantém controles. Arraste no mouse/toque, role para zoom, use setas/+/- e Home no teclado. Reconstruir refaz a montagem; pausar para a linha do tempo e giro; controles de florescimento e dispersão; restaurar vista. Ao abrir dentro de iframe ou com movimento reduzido, inicia formada e pausada. Não há áudio.

## Assets e publicação
Geometria e atlas são produzidos em runtime; sem GLB, modelo inferido de foto, vídeo ou fontes externas. A capa WebP de 720x405 é render estático derivado da geometria real (não screenshot do WebGL), em `biblioteca/miniaturas/rose-particulas.webp`. Build publica os quatro arquivos de runtime e as licenças em `portfolio/efeitos/efeitos-3d/rose-particulas/`. Registro em catálogo e lista editorial de portfólio.

## Validação
Node --check dos módulos passou; testes numéricos: 67.595 caracteres desktop / 35.261 mobile, 25.013 vértices, 45.608 triângulos; coordenadas e normais finitas, índices válidos e posição dispersa finita. Capa renderizada e inspecionada visualmente. Deploy de produção confirmado READY no Vercel (commit ac8bb0625c5ef0a5a4422c719ca0929421452264). Página aberta e inspecionada no navegador remoto; Three.js foi carregado, mas o ambiente não disponibilizou contexto WebGL. O fallback Canvas funcionou: slider de florescimento a 100%, pausa e giro por arraste verificados visualmente. Fidelidade visual em WebGL, dispositivos reais e PageSpeed ainda não validados. O projeto é experimental, não uma reprodução pixel a pixel do vídeo original.

## Licença
Preservados os avisos originais de FORM//FLUX e Three.js. Código de adaptação do estudo sob MIT.
