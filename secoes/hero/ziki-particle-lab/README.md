# ZIKI — Particle Playground

## V1: protótipo visual
Prancha aprovada pelo usuário nesta conversa como fonte visual; 19 recortes e composições WebP embutidos, máscara RGBA, profundidade estimada pelo campo de distância, correspondência aproximada por ordenação Morton, morph de posição/cor e tracking regional. 100 mil pontos WebGL (36 mil mobile inicialmente), fallback Canvas 24 mil desktop /16 mil mobile. Pose inicial sentada neutra; rosto alterna sorriso, barriga alterna postura. Seis expressões, quatro ações, quatro vistas discretas. Curioso usa pose pensando em vez do recorte inconsistente; relaxar usa uma única cabeça de olhos fechados, sentado. Acenar e comemorar têm movimentos procedurais simples; não são clips esqueléticos. Vistas não equivalem a órbita de uma malha. Controles independentes e fallback estático em falha total. Preserva o Stitch V4 e a Sintonia.

## Validação
Chromium headless sem WebGL disponível: Canvas exibiu partículas e oito controles testados sem erros (sorriso, postura, aceno, comemoração, pensar, relaxar, costas, restaurar). Validar WebGL real, dispositivos físicos, fidelidade de todas as composições, cliques diretos e performance. Sem benchmark. Em construção.

## Guia de implementação definitiva — não executado
1. Gerar vistas consistentes em A-pose (frente, perfis, costas, topo e 3/4), iluminação neutra, sem texto, corrigir olhos/orelhas. Reconstruir uma malha canônica texturizada GLB em Blender ou pipeline image-to-3D após avaliar requisitos, compute e licenças. A prancha não é fotogrametria.
2. Rig com root, quadril, coluna, pescoço, crânio, mandíbula, orelhas, membros, cauda; skin weights, IK e revisão de contato dos pés.
3. Morph targets neutral, smile, happy, surprise, blink_L/R, curious; cavidade, dentes e língua separados. Clips idle_sit, idle_stand, sit_down, stand_up, wave, celebrate, think e relax. State machine com postura, expressão, tracking e ação temporária separados; AnimationMixer e crossfade.
4. Amostrar triângulos da malha por área e guardar índices e coordenadas baricêntricas, normais e cores; a cada frame acompanhar os mesmos triângulos deformados por skinning e morph. Não gerar pontos aleatórios a cada frame. GPU para densidades altas. Raycaster em proxies de rosto e barriga.
5. Validar continuidade visual, fidelidade por ângulo, transições, contato com chão, deformações faciais, toque e acessibilidade. Medir frame time, memória e DPR. Só aprovar após validação do usuário.

## Pesquisa técnica (não instalada nem executada)
- https://github.com/mrdoob/three.js/blob/dev/examples/webgl_animation_skinning_morph.html — combinação de animações base, ações únicas e morphs.
- https://github.com/patrikherak/image-to-3d-character — pipeline imagem, textura, rig e visualizador.
- https://github.com/chrismaldona2/tsl-morphing-particles — amostragem de superfícies e morph GPU.
- TFBuilder: ../avatar-particulas/ENGENHARIA-REVERSA.md.
