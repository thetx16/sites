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


---

# ZIKI V2 — Guia executivo do personagem articulado

## Objetivo
Substituir a composição de imagens da V1 por um modelo único com geometria 3D, esqueleto e deformações contínuas. Preservar a V1 para comparação.

## Plano executado
1. Reconstruir volume fechado a partir da silhueta frontal e estimativa de profundidade regional. Projetar cores das vistas frontal e traseira.
2. Gerar malha triangular conectada: 52.533 vértices e 105.062 triângulos. Verificação de fechamento e conectividade realizada com trimesh.
3. Criar esqueleto hierárquico de 17 articulações e calcular até quatro influências por vértice. Exportar o GLB com skin, juntas e pesos.
4. Amostrar a superfície por área de triângulo e coordenadas baricêntricas, preservando pesos de skinning e cores. Identidades dos pontos fixas durante a animação.
5. Executar cinemática direta, interpolação temporal das rotações e ajuste vertical do quadril baseado no ponto inferior dos pés. Transições de postura e ações usam a mesma geometria; não há troca de imagens.
6. Deformar geometricamente região ocular e mandibular. Dentes e cavidade oral são elementos volumétricos separados no runtime. As expressões ainda são aproximações, não um rig facial de produção.
7. Renderização WebGL2 por shader de skinning, com fallback Canvas 2D projetando a mesma geometria tridimensional e usando z-buffer por pixel. Câmera orbital, zoom, tracking e controles independentes.
8. Validar: sintaxe JS; malha fechada; navegador Chromium com fallback Canvas; estados sentado, em pé e sorrindo, vista lateral e aceno. Sem erros de JavaScript no teste concluído. WebGL2 não estava disponível no ambiente de teste; teste ampliado de todos os controles/mobile não concluído. Sem alegação de FPS ou aprovação visual definitiva.

## Uso
- Abra `index.html` (na pasta do ZIP) por um servidor HTTP estático ou use o HTML autônomo `ZIKI-V2-Final.html`.
- Arraste para girar; roda para aproximar. Botões alternam postura, expressão e ação.
- O GLB é a malha canônica rigada com cores por vértice. Os movimentos e deformações faciais estão no runtime JavaScript, não são clips/morph targets exportados no GLB.
- Os scripts de construção e o modelo comprimido são fornecidos para auditoria e refino.

## Próximo refinamento técnico
- Esculpir a malha 3D usando vistas consistentes para corrigir perfil, volumes posteriores, mãos, orelhas e anatomia oral.
- Refinar pesos, implementar IK com travamento dos pés, animações com curvas de movimento e morph targets faciais esculpidos.
- Validar WebGL2 e desempenho em GPU real, toque, poses intermediárias e continuidade de todas as ações.
- Só remover o estado experimental após aprovação visual.

## Referências
- TFBuilder: avatar-particulas/ENGENHARIA-REVERSA.md.
- https://github.com/mrdoob/three.js/blob/dev/examples/webgl_animation_skinning_morph.html — referência conceitual para skinning/morph; não incorporado ao runtime.
- https://github.com/patrikherak/image-to-3d-character — referência de pipeline de reconstrução e rig; não executado.
- https://github.com/chrismaldona2/tsl-morphing-particles — referência de partículas; não incorporado.

## Publicação
V2 usa HTML autônomo com dados de malha e runtime incorporados. V1 arquivada em index-v1.html. O GLB e os scripts de autoria permanecem no pacote local, não são necessários para executar o HTML publicado.


## V3 — Motion Hub e storytelling (15/12/2026)
Malha, esqueleto, pesos, cores e amostragem de superfície da V2 preservados. O refinamento desta versão é de animação, não de escultura.
- Curvas temporais distintas de sentar/levantar: antecipação, transferência de peso visual, extensão e acomodação; tronco, braços e cabeça seguem canais independentes.
- Aceno: elevação, oscilação do antebraço e punho, descida. Ações iniciam após concluir a mudança de postura.
- Comemoração: flexão preparatória, elevação dos braços, arco parabólico de salto e amortecimento na aterrissagem.
- Orelhas: resposta secundária amortecida à velocidade do tracking e mudança de postura.
- Piscada temporária com retorno à expressão anterior; transições faciais sobre a mesma malha.
- Storytelling opcional: cinco cenas (repouso, curiosidade, aceno, comemoração, relaxamento), cancelável por intervenção do usuário. Controles manuais preservados.
- Não foi implementado IK completo com travamento dos pés, nem remodelagem anatômica ou novo sorriso nesta versão.
### Referências de pesquisa (consultadas, sem incorporar dependências)
- https://github.com/TrentSterling/critters — antecipação, salto e aterrissagem procedural por estados.
- https://github.com/ChrisDa2/Procedural-Animation — organização por fases, transições e IK como referência futura.
- https://github.com/giaBaoJS/procedural-3d-characters — keyframes procedurais e camadas de animação.
- https://github.com/PabloMesquida/three-procedural-locomotion — referência futura de apoio/IK de pés.
### Validação realizada
Sintaxe JS e Chromium headless: antecipação, conclusão e interrupção/reversão de postura, piscada e retorno, salto e fim da ação, início/cancelamento da história. Zero erros JS. WebGL2 indisponível no ambiente; testes no Canvas com projeção 3D. Testes de aparência em GPU real e demais ações/mobile não concluídos. V2 arquivada em index-v2.html.

## Retrospectiva e novo pipeline
A avaliação visual do usuário rejeitou a anatomia aproximada da V2 e o resultado da V3. A publicação existente permanece experimental. A nova produção deverá seguir `skills/tf-character-3d-motion-hub/SKILL.md` e `inteligencia/estudos/character-3d-motion-hub.md` na raiz do repositório. Etapa 02 bloqueada: reconstrução multiview em motor especializado ainda não executada; novo GLB não gerado. Não avançar para animação antes de aprovar o novo sólido.

## V5 — revisão anatômica e visualizador
Publicação solicitada. Escultura procedural em `sculpt-v5.py`, 26 componentes fechadas, corpo conectado, 160.889 vértices e 321.678 triângulos. GitHub Actions [49706358130](https://github.com/thetx16/sites/actions/runs/49706358130) regenerou o GLB, verificou contagens/fechamento e confirmou o mesmo blob Git `4eee2aef074b6b038d3f194ab0aec2e18847fc7b` que o original local. Visualizador Three.js r170, órbita e vistas predefinidas, modo sólido inicial, amostragem de partículas por área e fallback da prévia em quatro ângulos. V3 preservada em `index-v3.html`, sem aplicar rig antigo à nova geometria. Limitações: anatomia ainda não aprovada, sem rig/morph/retopologia de produção, não é reconstrução neural multiview. Testes interativos WebGL e mobile físico pendentes.
