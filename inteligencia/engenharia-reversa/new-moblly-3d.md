# New Moblly — Studio 3D — Engenharia reversa e implementação

- ID: `new-moblly-3d`
- Fonte: [`sites-completos/new-moblly-3d/`](https://github.com/thetx16/sites/tree/ae67e47805ee6c5a848a5f62afd22bd88b7761fa/sites-completos/new-moblly-3d)
- [Prévia](https://sites-five-opal.vercel.app/sites-completos/new-moblly-3d/)
- Commit analisado: `ae67e47805ee6c5a848a5f62afd22bd88b7761fa`
- Árvore da referência: `3304dc1ca557a8e5652222248fd067d519f81085`
- Perfil: Aplicação interativa (não LP convencional)
- Reutilizar para: Configurador real WebGL procedural, câmera ortográfica, edição de ambientes e fallback CPU.

Método: leitura estática do entry e arquivos de autoria/trechos de efeitos relevantes. Não implica teste visual, benchmark ou validação de integrações. A copy é decomposta por função e sequência, sem reproduzir textos comerciais integralmente. Exemplos de assets são caminhos de referência, não autorização de uso. Para adaptar, leia somente os seletores/módulos indicados; se a árvore do código mudou, revise o guia da parte afetada. Não execute scripts comerciais de origem durante análise.

## Estrutura e propósito
index.html autocontido (CSS, HTML, JS e dados); não é a LP imersiva New Moblly. Header, .shell, #viewport e canvas #gl; painéis de dimensões, cores/acabamentos, composição, catálogo, presets, controles de objeto, visão e compartilhamento. Copy funcional: autonomia de configurar espaço e preparar projeto/orçamento. Tokens #292b26, #77766d, #e5e1d9, #f7f5f0 e verde #344338. Breakpoints 900/700/340, alturas especiais e modos desktop/tablet. Sem dependência Three.js identificada; renderer nativo.

## Arquitetura técnica
- Estado: rooms, makeItem, presetItems, newRoom, getSelected, updateRoom/updateNumber, setView; catálogo e seleção determinam cena.
- Geometria: funções vtx/tri/box/cyl/blob, booth, sofa, chair, tableSet, cashierCounter, islandBench, sideboard, displayCase, gelatoStation, roomGeometry; meshes procedurais e shaders, rebuild quando dirty.
- canvas.getContext('webgl', {alpha:true,antialias:true,...}); câmera ortográfica camera(), drawBuffer(), render(); buffer de profundidade real. Se WebGL indisponível, renderSoftware() usa Canvas 2D com depth buffer por CPU e resolução limitada.
- Interação: ray/ground/hit para picking, createHoloMesh/drawCursorHolo, beginCatalogDrag/moveCatalogDrag/endCatalogDrag, pointer capture, duplicação e edição de objeto. setView possui vista superior/frontal/isométrica e respeita reduced-motion.
- captureHistory/commitHistory/undoLast controlam histórico. shareSnapshot/importSharedScene/loadSharedScene e buildQuoteMessage/buildWhatsAppUrl são fronteiras de integração: auditar e criar contratos próprios, não copiar destinos.
- loop render em RAF e flag dirty: analisar consumo real em GPU/CPU e aplicar pausa quando oculto se adaptar.

## Assets e implementação
Não solicitar GLB por padrão: a versão atual modela formas proceduralmente. Para replicar com catálogo diferente, especificar dimensões, materiais, malhas e regras de colisão; fotos/vistas 2D são opcionais para catálogo, não substituem geometria. Separar estado, geometria, renderer, controles e persistência em módulos antes de expandir. Testar picking, toque, redimensionamento, undo, fallback WebGL bloqueado, carga de muitos objetos e compartilhamento com backend demonstrativo. Não prometer fidelidade CAD/medidas industriais sem validação. Auditoria estática do monólito; não simulação de todas as ferramentas.

## Checklist antes de entrega
- Conferir conteúdo e dados do cliente, direitos de assets, destinos de CTA e licenças.
- Abrir apenas arquivos de implementação relevantes, adaptar tokens/seletores, evitar bibliotecas duplicadas.
- Conferir desktop/mobile, altura curta, teclado, reduced-motion, fallback sem JS e console quando aplicável; não declarar teste não realizado.
- Registrar IDs e caminhos usados no projeto de destino e, após entrega efetiva, no registro de inteligência.

## Mapa de decomposição visual e produção de assets — V2

Quantidade = slots/masters da referência, não necessariamente novas gerações. Dimensões são declaradas no HTML, não medidas binárias; w indica largura de variante. Sugestões de novos recortes não são medidas originais. Inventário não confirma carregamento em navegador. Arquivos com mesmo master devem ser derivados, não gerados novamente.

| Seção/slot | Quantidade/tipo | Origem e dimensões declaradas | Direção de produção desktop/mobile |
|---|---|---|---|
| #viewport | Geometria procedural e câmera | index.html, canvas #gl; nenhum raster/GLB externo listado | Solicitar dimensões, volumes, espessuras, referências de produto e materiais; modelar malhas. Não exigir GLB por padrão. |
| Catálogo/presets | Fichas técnicas | makeItem, presetItems, funções de geometria | Dados de cada objeto, cores, restrições; vistas 2D opcionais. |
| Painéis/compartilhamento | Ícones, parâmetros e estado | HTML/CSS/JS | Sem banner desktop/mobile; controles responsivos. |
| Fallback | Renderer CPU | renderSoftware | Testar WebGL desabilitado; texturas opcionais só se o novo projeto exigir. |

### Aplicação guiada
Cruzar somente as seções escolhidas com material já entregue. Solicitar primeiro identidade, dados comerciais e fotos reais/autorizadas. Gerar ilustração apenas se apropriado; aprovar master antes de derivar camadas, pares, mobile, thumbs e posters. Definir área livre de texto, enquadramento, alpha, formatos, peso e fallback. Registrar no ASSETS.md do projeto: slot, prioridade, quantidade, dimensões desktop/mobile, formato/alpha, ação solicitar/gerar/derivar/reutilizar/CSS, status, dependência e fallback. Validar dimensões reais, existência, direitos, decode e alinhamento antes de entregar; não marcar produzido sem arquivo.
