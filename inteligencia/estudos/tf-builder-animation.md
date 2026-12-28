# TFBuilder Animation — inteligência técnica cinematográfica

Este documento complementa [a skill de execução](../../skills/tf-builder-animation/SKILL.md). É um guia cumulativo e autoral, não um pacote de ferramentas instalado, nem prova de que todos os efeitos foram implementados. Referências são fontes de método, não conteúdo para copiar.

## Referências estudadas
- [Prompt Lagosta — Schneider Group](https://schneider-group.com.br/prompt-lagosta/): abordagem via C++ analisada por prompts e vídeo demonstrativo. Lições adaptadas: testar o ambiente; bloquear geometria/câmera; revisar frames a cada iteração; acrescentar cores, contornos, iluminação e sombras; priorizar olhos/expressividade e antecipar ações com o olhar antes do movimento corporal. A estética de referência é estilizada; não confundir com fotorrealismo.
- [12 prompts for a flight game that looks real](https://hilarious-estimate-dea.notion.site/12-prompts-for-a-flight-game-that-looks-real-4428a764dcbf8073a367c5157a4902d6): referência indicada pelo usuário para aprimoramento em camadas. Não afirmar leitura integral ou implementação de cada prompt sem evidência.
- Referências adicionais fornecidas por screenshots: demonstrações de instancing, textura, reflexo, luz, atmosfera e cor; e demonstrações de motion blur, dispersão subsuperficial, reflexão planar, sombras suaves, céu HDRI e oclusão ambiente. Aplicar conceitos em novas cenas originais independentemente da linguagem.

## Matriz de sprints e validação
| Sprint | Implementação candidata | Verificação visual e falhas |
|---|---|---|
| 0. Blockout | Graybox, animatic, frame/fps, seed, câmera | Começo/meio/fim; escala, trajetória, leitura, transições; não confundir blockout com entrega |
| 1. Geometria | Three.js InstancedMesh, variação controlada de posição/escala/cor, LOD, terreno e props, silhueta multiview | Densidade sem repetição carimbada, escala coerente, personagem não oculto |
| 2. Texturas | CanvasTexture procedural ou mapas autorizados; UV, albedo sRGB; dados normal/roughness/metalness em espaço linear; bump, sujeira por regiões, microvariação, roupas/costuras | Close e plano aberto sob luz neutra; escala da textura, tiling, manchas e distinção material |
| 3. Reflexo | Reflection render target/câmera espelhada com clipping e máscara de água; Fresnel e distorção por ondulação; ambiente para especular indireto | Objetos/reflexos coerentes ao mover câmera; água mais nítida que asfalto molhado; evitar dupla imagem e espelho em toda superfície |
| 4a. Luz | Direcional/área aproximada, fill, rim, emissivos, HDRI real autorizado via PMREM ou céu procedural explicitamente identificado | Separação do personagem, sombras orientadas e consistentes, exposição e legibilidade |
| 4b. Sombras/AO | PCF/PCSS ou equivalente, contact shadows e SSAO/GTAO/bake conforme motor | Contato dos pés/vegetação/objetos, sem halos pretos e sem flutuação; sombra de decalque não equivale a AO global |
| 5a. Meio | Fog físico ou exponencial, cones/planos feathered para shafts (aproximação) ou integração de volume; densidade e anisotropia | Fachos alinhados às fontes, profundidade e oclusão plausíveis; preservar leitura facial |
| 5b. Partículas | Instâncias/sprites, trajetória determinística, chuva, respingos em impacto/foot contact, poeira, cinza, gotas; emissão local e vida útil | Vento, gravidade, escala, continuidade; partículas surgem na origem da ação, não ruído uniforme |
| 5c. SSS | Material/shader/translucência aproximada ou SSS físico quando disponível; pele, folhas e gelo apenas quando pertinentes | Contraluz nas regiões finas com cor/espessura plausíveis; translucência aproximada não é SSS físico |
| 6a. Color grade | ACES/tonemapping compatível, exposição, curvas ou LUT autoral, contraste e balanço por plano; sombras frias, altas luzes quentes quando narrativa justificar | Continuidade, pele natural, pretos não esmagados, altas luzes sem estourar e transição cromática intencional |
| 6b. Motion blur | Subframes integrados no obturador ou velocity buffer; 180° como ponto de partida (30 fps → ~1/60 s), moderar por plano | Movimento legível, olhos nítidos quando necessário, sem ghosting ou mistura de cortes. Frame blending é aproximação diferente |
| 6c. Acabamento | DOF por foco/distância, bloom seletivo, vinheta e film grain/ruído determinístico fino | Sem halos, tremulação, ruído grosseiro ou esconder defeitos; grão leve, separado de poeira 3D |

## Modelo de roteiro/shot list
- Premissa, promessa, pergunta dramática, obstáculo, revelação, emoção final.
- Por plano: ID, timecode, duração, ação/pose, expressão, tamanho do plano, posição/FOV, movimento e razão, composição/área segura, cenário, luz e direção de olhar, efeitos, som/locução, ponto de corte, continuidade e aceite.
- Exemplos de ritmo em 30 s (adaptar ao roteiro): 0–3 gancho, 3–8 contexto, 8–15 decisão e progressão, 15–22 anomalia crescente, 22–27 clímax, 27–30 revelação/pergunta. Não transformar esse exemplo em fórmula obrigatória.
- Em cada revisão mantenha o que está aprovado e altere o mínimo necessário.

## Contrato de produção determinística
- Timeline única em segundos/frames, câmeras por shot, IDs de assets e seed. Cenas/rig/efeitos recebem t absoluto, nunca relógio real. Se posição depender de simulação, cache por frame ou checkpoint reproduzível. Valide renderFrame(n), renderFrame(m), renderFrame(n) por resultado equivalente.
- Render de teste: verificar WebGL, shader, textura, memória, dimensões, FPS alvo e custo estimado. Capturar contact sheet de cada plano e closes de rosto. Acompanhar saída com logs; falhas impedem marcar sprint concluído.
- Exportação: sequência PNG numerada, FFmpeg (fps explícito, sincronismo, MP4 H.264/AAC yuv420p faststart), ffprobe e decodificação. Exemplo sem áudio: ffmpeg -framerate 30 -i frames/%06d.png -c:v libx264 -pix_fmt yuv420p -movflags +faststart output.mp4. Em montagem com áudio, escolher e mapear streams conscientemente.
- Checklist de validação final: 0–3 s prendem atenção? imagem explica a ação sem voz? emoção do rosto é legível? contato pé/chão? ritmo e câmera coerentes? narrativa não contradiz áudio? efeitos realmente visíveis? voz claramente acima da ambiência? proporção e duração? reprodução e acesso mobile? Declare o resultado e a evidência por item: realizado, aproximado, não aplicável, pendente ou falhou.

## Aprendizado de prototipagem (genérico; sem assets ou dados de projeto)
- Um pipeline Three.js + Chromium headless + FFmpeg produziu vídeo vertical de 30 s. Renderização interna 630×1120 em quadros alternados e mescla intermediária para saída 1080×1920/30 fps foi verificada por ffprobe (900 quadros), mas é resolução ampliada e não motion blur físico. Preferir render nativo de todos os frames quando viável.
- Malha paramétrica da cabeça, mandíbula, olhos com íris/pupilas, pálpebras, nariz, boca, sobrancelhas e cabelo, além de torso e membros afunilados, melhorou leitura facial em inspeção de frames. A figura ainda é estilizada; não equivale a escultura anatômica, rig de produção ou fotorrealismo. A aceitação final dessa revisão não está confirmada.
- Primitivas genéricas e juntas expostas geraram aspecto de boneco; evitar executar longos renders sem aprovar close de rosto, corpo em 3/4 e corrida. A prioridade do próximo refinamento é malha contínua, articulações, roupa com caimento e acting com olhar.
- Reflexão planar, chuva, céu procedural, névoa e particulados são técnicas contempladas/implementadas em partes dos protótipos; não inferir que todos os shots têm HDRI real, AO, SSS ou volumetria física. Exigir evidência por sprint.
- A mixagem com narração anterior pode ser preservada copiando o stream de áudio autorizado quando a edição não altera duração/sincronismo. A inteligibilidade em celular é um gate editorial; medir loudness e dinâmica em vez de apenas aumentar volume global.

## Registro por produção (modelo)
Versão/data; objetivo; aprovação do roteiro; resolução interna/saída; fps real/saída; métodos; licença/origem; shot list; sprints por status e evidência; limitações; áudio/LUFS/true peak; testes; decisão do usuário; próximo passo. Atualize somente com fatos verificados. Publique apenas metadados genéricos e não sensíveis no repositório público.

## Estudo incremental — cena aquática e atuação animal (prévia não aprovada)
- Teste procedural em Three.js: geometria de peixes com nadadeiras articuladas, textura de escamas, felino estilizado com olhos/pupilas, orelhas, bigodes, cauda e membro anterior articulado. A direção de câmera alterna macro, contexto, interação e reação; o close revelou a necessidade de centralizar ação em 9:16.
- Testados visualmente: transparência estilizada do vidro, superfície de água com ondulação, caustics aproximadas em shader, bolhas, partículas, vegetação oscilante, iluminação colorida, sombras de contato, DOF via depth buffer e grão no pós. Não houve refração/SSS/HDRI/espelho planar físicos nem motion blur por vetores; preservar essa distinção.
- Para melhorar próximos estudos de animais, priorizar anatomia contínua e malha rigada, contato preciso de patas e superfícies, materiais sem padrões repetidos e contraste entre água e ambiente. Renderizar o frame de interação e o plano de reação antes de lançar sequência completa. A prévia não constitui aprovação de qualidade final.
- Refinamento de ação em ambiente aquático: separar antecipação, impulso, contato das patas na borda (IK planar aproximado), elevação, equilíbrio, escorregão, impacto e recuperação. Testes por frames mostraram a necessidade de enquadrar o ponto de apoio durante a subida e evitar a borda do tanque encobrindo o rosto na recuperação. Respingo balístico determinístico, anéis de onda e bolhas foram renderizados como aproximações; não equivalem a simulação física de fluido. Para continuidade de uma versão aprovada, reusar o trecho anterior intacto e renderizar apenas a extensão quando possível. Aprovação visual pelo usuário continua pendente.

## Vertente 2D — Pixel Art e C++
- Prototipagem autoral 2D em C++17, raster RGB por software sem GPU ou dependência de engine: polígonos preenchidos, contornos seletivos, clusters de cor, dithering determinístico, sprites articulados, câmera por recorte e zoom nearest-neighbor. Fluxo: render 270×480 em 24 fps, stream RGB para FFmpeg, saída 1080×1920 por escala inteira 4× sem suavizar pixels.
- Priorizar leitura de silhueta, apoio das patas/pés, poses-chave e antecipação, paleta coerente por material, contraste entre layers e detalhes de primeiro plano. Câmera deve manter personagem legível em vertical; testar close, impacto e retomada. Referências arcade ensinam linguagem visual, não autorizam copiar personagens, sprites ou cenários específicos.
- Água e iluminação em 2D são aproximações gráficas (dither, gradientes, feixes, bolhas, arcos balísticos e anéis de ondulação), não simulação volumétrica. Render mais leve que o protótipo 3D no ambiente de teste, mas não implica economia de créditos/tokens garantida. Avaliação visual final do usuário pendente.

## Vertente 3D ilustrada — cel shading
- Prévia autoral de 5 s em Three.js, 24 fps nativos (120 frames), 630×1120 ampliado para 1080×1920. Testados MeshToonMaterial com rampa discretizada, shader de sombras frias e luz quente, linhas por diferença de profundidade/cor e inverted hull seletivo, textura de pinceladas/hachura e íris radial. Três planos (olhar, tentativa e reação) inspecionados por frames; arquivo MP4 decodificado sem erros.
- Para aproximar a linguagem de ilustração 3D, desenvolver silhueta, facetas e contornos desde a modelagem, não depender apenas de pós-processamento. A figura procedural reaproveitada mantém proporções estilizadas; ainda não equivale a uma escultura autoral detalhada nem a pintura manual, e a aprovação estética está pendente. Não copiar personagens ou assets da referência.
