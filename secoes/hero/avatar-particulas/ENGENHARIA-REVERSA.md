# Engenharia reversa e reutilização — Avatar em partículas
**Referência:** avatar-particulas | **Runtime analisado:** commit 42211105e999b413ac840486675922516ab6688c, hero.min.js blob 0dd1124c3bc9bed34df5fbb87b2e181748b6761a.  
**Natureza:** estudo técnico estático, com propostas de extensão. Não é um motor genérico pronto nem um benchmark.

## 1. Arquitetura observada
- HTML/CSS: conteúdo comercial independente do canvas; stage, loader SVG de 96 círculos, modal nativo, overlay de grain e fallback WebP. Desktop 100dvh, mobile grid até 700px.
- boot.js: importa o bundle, modal e fallback ao evento heroerror ou erro de importação.
- hero.min.js: Three.js r170, WebGL, câmera perspectiva de 30 graus, BufferGeometry, Points e três ShaderMaterials (retrato, luz e poeira ambiental). O modelo contém 66.000 pontos; 900 pontos ambientais gerados proceduralmente e um ponto de luz separado. Sem vídeo, sem spritesheet do rosto e sem GSAP no runtime original.
- O loop requestAnimationFrame altera uniforms; a GPU calcula rotação, iluminação, montagem e aparência dos pontos. Usa blending aditivo, depthWrite=false e antialias desativado.
- Carregamento em streaming do modelo de 1.386.032 bytes; progresso do download aciona o contador. Montagem ~2,6 s, revelação da copy após progresso de montagem >55%, brilho de entrada ~2,34–4,54 s; glint periódico nos fones a partir de 4,6 s.
- ResizeObserver ajusta câmera e proporções; DPR limitado a 2; IntersectionObserver e visibilitychange suspendem a renderização; reduced-motion elimina animações contínuas, embora ainda permita atualização de luz ao interagir. Perda de contexto ativa fallback.
- Atenção: esconder o cursor na seção inteira é decisão específica da demo; preservar cursor/links e acessibilidade nos sites reais. A contagem de pontos é fixa no original inclusive em mobile.

## 2. Formato BIN efetivamente decodificado
Little-endian; parser um() do bundle. Cabeçalho de 32 bytes:
| Offset | Tipo | Significado |
|---|---|---|
| 0 | uint32 | magic 827609922 (0x31545342) |
| 4 | uint32 | N, obrigatoriamente 66000 no runtime original |
| 8 | float32 × 3 | mínimo xyz da caixa de limites |
| 20 | float32 × 3 | máximo xyz da caixa de limites |

Corpo em três blocos contíguos, não em registros completos de 21 bytes:
1. offset 32: Uint16Array(N × 8); por ponto: xyz quantizados, normal xyz quantizada, ridge, thin.
2. offset 32 + 16N: Float32Array(N), aRand.
3. offset 32 + 20N: Uint8Array(N), aPart.
Tamanho total 32 + 21N. Decodificação posição = min + q/65535 × (max-min); normal e ridge = 2q/65535 - 1; thin = q/65535. Normal é normalizada no shader. aPart segmenta regiões, valores 2–4 recebem efeitos dos fones e valor 4 recebe cor de acento. Não há textura fotográfica RGB por ponto neste formato.
Para exportar modelos novos: aplicar transformação de mundo, centralizar, normalizar escala, amostrar áreas de superfície, calcular normais, definir atributos por região, quantizar, escrever blocos, validar magic, tamanho, finitude, bounds e determinismo. Para modelo genérico, substituir pivô e máscaras anatômicas, limites da câmera, IDs de partes e contagem fixa. Não reutilizar automaticamente os fones/rosto. O ZIP não fornece malha-fonte nem exportador. Este contrato foi extraído do leitor, não de um gerador original.

## 3. Comportamentos comprovados no código
| Comportamento | Mecanismo |
|---|---|
| Tracking | pointermove/down na .page, exclui controles HTML; coordenadas relativas ao canvas normalizadas [-1,1] |
| Rotação | uHead: alvo horizontal 0,5 rad (~28,6°), vertical 0,18 rad (~10,3°); sinal vertical ajustado no envio |
| Movimento regional | smoothstep(-1,3,-0,6,position.y), pivô (0,-1,0); ombros recebem 25% da rotação horizontal |
| Luz | Raycaster projeta cursor no plano z=2,6; suavização exponencial; uLight; iluminação por produto escalar das normais e atenuação pela distância |
| Idle | movimento senoidal sem cursor; no toque, interação temporária de 2s e retorno ao idle |
| Respiração | deslocamento normal de amplitude 0,006 e fase aleatória |
| Entrada | mix anel → posição final, easing cúbico, atraso por aRand e arco intermediário |
| Shimmer/glint | faixa de luz diagonal e brilho específico nas partes >=2 |
| Aparência | ponto circular gaussiano em fragment shader, cor modulada por brilho, profundidade e região |

O mouse não move a câmera nem executa repulsão física no original. Não existe morph entre produtos, scroll timeline, áudio reativo, upload de foto ou geração de 3D.

## 4. Expansões propostas (não implementadas)
- Tracking rígido para produtos: rotação suave do grupo em dois eixos, pivô central configurável, com limite angular.
- Tracking segmentado: máscaras de regiões (ex.: tampa/frasco, braços, partes móveis); respeitar articulações e geometria real.
- Spotlight: luz segue cursor e toque, com cor, raio, atenuação e intensidade ajustáveis.
- Repulsão/atração: distância do cursor projetado, falloff, direção e retorno suave; física persistente com buffers de velocidade apenas se necessária.
- Explosão/reconstrução: origem/destino e campo de ruído, com envelope que zera nos extremos.
- Morph A→B→C: normalizar modelos na mesma referência espacial; amostrar N pontos em cada, emparelhar por região/proximidade/ordenação espacial para evitar cruzamentos excessivos; interpolar posição, normal (renormalizar), cor e atributos relevantes. Usar progresso 0–1 e easing por ponto. Para reversibilidade, calcular estado como função determinística do progresso, não disparar animações acumulativas.
- Scroll morph: GSAP ScrollTrigger com scrub ou scroll normalizado; canvas sticky durante a narrativa, sem sequestrar rolagem; dividir em segmentos e manter endpoints idênticos nos limites. Mouse/luz continuam independentes. Carregar destinos antes da transição; limitar memória e descartar recursos após uso.
- Rotação/zoom por scroll, trails magnéticos, pulsação, ondas, movimento facial e áudio via análise FFT com autorização de reprodução. São extensões possíveis, não funcionalidades existentes.

## 5. Pipeline de assets — decisão pela entrada
| Entrada | Método | Limitação |
|---|---|---|
| Logo, SVG, silhueta ou PNG recortado | Amostrar máscara/pixels/contornos em XY; profundidade opcional estilizada | Não é 3D real |
| Uma foto | Segmentar fundo; usar pixels ou mapa de profundidade monocular e projetar pontos | 2.5D; partes ocultas não reconstruídas |
| Uma foto com volume necessário | Reconstrução generativa image-to-3D em ferramenta compatível, revisão humana, export GLB/OBJ | Inferência das faces ocultas; não garante geometria comercial |
| Fotos de múltiplos ângulos | Reconstrução multi-view ou fotogrametria com cobertura e calibração adequadas | Exige consistência de iluminação/posição e geometria validada |
| GLB/GLTF, OBJ, FBX, CAD convertido | Preferencial: carregar malha, aplicar world matrices, amostrar proporcionalmente à área com MeshSurfaceSampler ou offline | Validar escala, normais, materiais, partes e direitos de uso |

Fluxo: inventário → escolher 2D/2.5D/3D → preservar identidade e proporções → segmentar ou reconstruir → aprovar vistas e detalhes → amostrar e exportar nuvem → renderizar e aplicar comportamentos → gerar fallback desktop/mobile → validar e publicar.
Para produtos reais, preferir CAD/GLB autorizado ou fotos de frente, lateral, traseira, 3/4 e medidas. Não inventar geometria oculta como se fosse fiel. Uma imagem pode produzir um protótipo estilizado imediatamente com código de amostragem; 3D real por IA exige ferramenta/modelo/compute disponível. Se indisponível, entregar protótipo 2D/2.5D ou solicitar modelo, sem afirmar reconstrução 3D concluída.
Para morph, requerer um asset de cada destino, inclusive logotipo. Se for geometricamente simples, construir malha procedural com dimensões confirmadas. Não usar uma imagem de fallback para trocar o objeto 3D.

## 6. Pesquisa cruzada — GitHub
Os cinco projetos abaixo foram inspecionados em código-fonte no estudo; não foram executados nem incorporados à biblioteca. Não foi comprovada relação de autoria com Sintonia. Conferir revisão, LICENSE, direitos dos modelos e dependências antes de copiar ou distribuir. Ausência de licença não autoriza cópia; utilizar conceitos e implementação própria.
| Repositório | Arquivos examinados | Técnica transferível |
|---|---|---|
| [Particle Face WebGL](https://github.com/keldevca/Particle-face-webgl) | src/FaceAnimator.ts, src/ParticleSystem.ts | uniforms de mouse e expressões; atributos morph de boca, sorriso, sobrancelha e olhos; animação temporal |
| [Morph Particles](https://github.com/MisterPrada/morph-particles) | src/Experience/World/Page.js, src/Experience/Shaders/Particles/simulation.frag | posições em cinco texturas de dados, FBO e interpolação orientada por uScroll |
| [Particles Morphing Three.js](https://github.com/killian-dv/particles-morphing-threejs) | src/main.ts, src/shaders/particles/vertex.glsl | igualar contagem de pontos, aPositionTarget, uProgress, atraso procedural |
| [Interactive Particles Shader](https://github.com/roombawulf/interactive-particles-shader) | src/shaders/particles/vertex.glsl | distância do mouse, falloff, deslocamento com curl noise; revisar implementação antes de adotar |
| [Hologram Particles](https://github.com/cortiz2894/hologram-particles) | src/components/hologramParticles/ParticlesHologram.tsx | MeshSurfaceSampler, normais, buffers de física, glow e morph; WebGPU/TSL, não dependência obrigatória |

Ferramentas candidatas para produção de assets (não testadas nesta etapa):
- [TripoSR](https://github.com/VAST-AI-Research/TripoSR): protótipo image-to-3D.
- [TRELLIS.2](https://github.com/microsoft/TRELLIS.2): reconstrução generativa.
- [Hunyuan3D 2.1](https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1): geometria e materiais.
- [Meshroom](https://github.com/alicevision/meshroom): fotogrametria.
- [Three.js MeshSurfaceSampler](https://github.com/mrdoob/three.js/blob/dev/examples/jsm/math/MeshSurfaceSampler.js): amostragem de superfície (não converte foto em malha).
Verificar requisitos atuais, licenças de código/pesos/modelos/serviços e disponibilidade de GPU antes de decidir. A instalação e inferência desses modelos não estão automatizadas pela skill.

## 7. Arquitetura proposta — TF Particle Engine
Separar asset pipeline, loader/decoder, render engine (Three.js/WebGL/GLSL), behavior engine e triggers (mouse/toque/scroll/tempo/áudio). Preferir WebGL e shader sem estado para tracking, iluminação e morph inicial; considerar FBO/WebGPU apenas quando necessário e com fallback. Playground visual de parâmetros é proposta futura.
Contrato de configuração sugerido (não API existente):
```json
{
  "models": ["produto-a.glb", "produto-b.glb"],
  "particles": {"desktop": 66000, "mobile": 20000, "color": "#C9D4B8"},
  "effects": {"mouseTracking": true, "dynamicLighting": true, "breathing": true, "shimmer": true, "repulsion": false, "morphing": true},
  "scroll": {"enabled": true, "reversible": true, "scrub": true}
}
```

## 8. Aplicações por nicho (conceituais)
Automotivo: veículo A→B com rotação e spotlight. Mobiliário: booth→cadeira→mesa. Solar: sol→painel→residência. Chocolate: fragmentação e reconstrução de bombons. Moda: silhueta→vestido detalhado. Arquitetura: planta→volume. Logotipo: montagem no fechamento da narrativa. Não representar características de produtos não validadas.

## 9. Assets por slot e validação
- Modelo master autorizado (GLB/OBJ ou equivalente), unidade e orientação, partes, bounding box; se 2D, máscara/alpha; se 2.5D, mapa de profundidade.
- Nuvem de pontos por forma, posição/normais/atributos, formato documentado, quantidade por qualidade, seed fixo, tamanho e versão. Para morph, correspondência e mesma contagem.
- Runtime JS, shaders não minificados no projeto novo, dependências fixadas, licença e origem. Fallback WebP/AVIF art-directed; original 1440×900 e 390×844, novos tamanhos dependem do layout.
- HTML independente do canvas, textos/CTA acessíveis antes de carregar; não bloquear LCP com loader de tela inteira.
- Metas iniciais, não medição: 40–80 mil desktop / 10–25 mil mobile; DPR ≤2/≤1,5; 60 FPS desktop, 30–60 FPS mobile. Reduzir draw count/point size/DPR e efeitos conforme capacidade e frame time; testar memória e overdraw. Pausar fora da viewport/aba, dispose de GPU, resize/orientação, context loss, sem WebGL, teclado e reduced-motion.
- Testar visualmente desktop/mobile, touch sem bloquear scroll, mouse sobre CTA, morph reversível e continuidade entre segmentos, carregamento lento/erro de modelo, fidelidade da geometria, contraste e legibilidade; medir LCP/INP/CLS, frame time e bytes. Registrar o que foi realmente testado; não confundir metas com benchmarks.

## 10. Como ativar no TFBuilder
Exemplo de pedido: "@TFBuilder — use avatar-particulas. Converta a imagem do produto em partículas, aplique tracking de mouse e luz, transforme o produto em outro durante o scroll."
O agente deve consultar este guia, o README e o código relevante; identificar assets disponíveis, selecionar método e comportamentos, gerar/converter com ferramentas efetivamente disponíveis, implementar no site de destino, validar e registrar somente padrões efetivamente utilizados. Não modificar a referência original ao aplicá-la. Este documento é conhecimento de produção, não evidência de projeto cliente concluído.

**Estado:** análise estática e pesquisa cruzada concluídas; pipeline operacional genérico, conversor IA, playground WebGL, integração de scroll morph, benchmark e testes dos repositórios externos ainda não realizados.
