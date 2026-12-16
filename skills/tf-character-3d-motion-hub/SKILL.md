---
name: tf-character-3d-motion-hub
description: Planejar e executar produção de personagens 3D reais para web, da referência multiview à malha, rigging, animações, narrativa interativa e partículas, com etapas de aprovação e controle de qualidade.
---
# TF Character 3D & Motion Hub

## Gatilhos e fontes
Use quando houver pedido de personagem/avatar 3D, mascote gamificado, reconstrução multiview, animação corporal/facial, rigging, storytelling ou partículas vinculadas a um personagem. Leia AGENTS.md, skills/tf-web-builder/SKILL.md, catalogo.json e, para partículas, secoes/hero/avatar-particulas/ENGENHARIA-REVERSA.md. Leia também inteligencia/estudos/character-3d-motion-hub.md e o README do projeto de destino. A referência visual explicitamente aprovada é a fonte de verdade. Não altere identidade, proporções ou expressão sem autorização.

## Contrato de execução
Classifique o asset: imagem 2D, 2.5D, malha aproximada, malha reconstruída/esculturada, malha rigada ou personagem animado. Nunca apresente uma classe como outra. Geometria fechada não prova fidelidade anatômica. Se 3D real foi solicitado, proíba depth-map extrudido, troca de sprites, morph entre nuvens de imagens e volumes genéricos apresentados como solução final. Não contorne bloqueios de ferramentas; declare-os e use referências autorizadas já disponíveis. Não prometa capacidade de um plugin, GPU, software ou API sem verificar a sessão atual. Não publique até aprovação da etapa pertinente; preserve versões anteriores. Não gere ZIP se o usuário pediu somente link de publicação.

Em cada etapa: inventário dos insumos, ação executada, evidência produzida, testes reais, lacunas e critério de aceite. Ao finalizar, apresente um botão de próximo passo ou comando explícito, quando o usuário solicitar esse fluxo. Se bloqueada, o próximo passo deve resolver a dependência, não marcar a etapa como concluída. Não repita tentativa idêntica de conexão indefinidamente. Não avance de etapa usando uma aproximação rejeitada.

## 01 — Referências anatômicas
- Fixe personagem canônico, paleta, proporções, marcas, número de dedos, olhos, orelhas, sobrancelhas e cauda.
- Vistas completas de frente, ambos perfis, costas, superior e diagonais, mesma pose A ou neutra, escala, altura de câmera e projeção preferencialmente ortográfica; fundo e iluminação neutros.
- Separar poses sentadas e expressões (neutro, sorriso, alegria, surpresa, curiosidade, piscada) do conjunto de reconstrução de uma pose estática. Close-ups de boca aberta/fechada, orelhas, patas e olhos são guias, não câmeras do mesmo objeto.
- Se usar recortes, conservar pixels e registrar resolução real, ângulo provável, oclusões e inconsistências. Ampliação não cria detalhe verificável. Não tratar imagens sintéticas inconsistentes como captura calibrada.
- Entrega: manifesto de vistas com origem, dimensão, pose, ângulo e adequação. Gate: mesma anatomia e pose ou limitações aceitas explicitamente.

## 02 — Reconstrução multiview
- Verificar ferramentas efetivamente invocáveis, formatos aceitos, acesso aos arquivos, GPU/VRAM, versão, licença, custo e credenciais via ambiente seguro; nunca gravar tokens no Git.
- Ordem de decisão: (a) GLB/OBJ autorizado existente, (b) serviço multiview real (Tripo/Meshy/Hunyuan via integração ou API autorizada), (c) ambiente GPU externo próprio com modelo aberto Hunyuan3D-2mv; comparar outros motores somente se compatíveis, (d) escultura manual guiada no Blender por profissional ou ambiente disponível. A disponibilidade e o schema devem ser confirmados em documentação atual; nomes são candidatos, não dependências instaladas.
- Usar apenas vistas da mesma pose que realmente correspondam às entradas documentadas pelo motor. Não inventar vista ausente. Referências restantes orientam inspeção e escultura.
- Se utilizar Colab: preparar notebook reproduzível com versões fixadas após testar compatibilidade, upload, seleção do runtime GPU, verificação de VRAM, instalação e pesos conforme documentação oficial, pré-processamento, inferência, exportação, logs e validação. Não afirmar que notebook ou inferência foram testados se não foram. Se não houver GPU/acesso/credenciais, registrar bloqueio e solicitar GLB externo ou execução no ambiente compatível. Não substituir por geometria 2.5D.
- Entrega: mesh de origem, GLB/OBJ e texturas disponíveis; relatório de motor, parâmetros, entradas e custo real, sem segredos. Gate: abrir modelo sólido, girar 360°, inspecionar frontal, perfis, traseira, superior e diagonais; validar contra referência. Não usar partículas para ocultar falhas.

## 03 — Escultura, retopologia e materiais
- Corrigir cabeça, orelhas, mãos, pés, tronco e quadril separadamente. Preservar silhueta e marcas aprovadas.
- Retopologia com fluxo adequado em olhos, boca, ombros, cotovelos, quadril e joelhos; evitar faces degeneradas, normais invertidas, duplicatas e interseções indevidas. Componentes separados intencionais (olhos, dentes, língua) são permitidos; registrar fronteiras/aberturas legítimas.
- UV, materiais e texturas; distinguir cor projetada de material PBR real. Bake de alta para baixa geometria quando necessário. Salvar fonte editável e GLB de teste.
- Verificar bounding box, unidades, eixos, geometria finita, triângulos, componentes, bordas não manifold, auto-interseções quando ferramenta permitir, referências de textura. Watertight quando fizer sentido para a parte sólida, não exigir uma única componente para todo personagem.
- Gate: aprovação visual do modelo sólido em todos os ângulos; sem aprovação, voltar à escultura.

## 04 — Rig corporal
- Esqueleto hierárquico com root, pelvis, spine, neck, head, braços, antebraços, mãos/dedos quando necessários, pernas, pés, orelhas e cauda quando existentes. Bind/rest pose, pesos normalizados e articulações alinhadas.
- IK/FK, limites, pole targets, travamento dos pés, contato com o chão e distribuição de pesos. Testar poses extremas, sentado e em pé e frames intermediários; sem alongamentos artificiais, partes soltas ou penetração inadequada.
- Gate: vídeo ou prévia navegável do modelo sólido com rig; aprovação de postura e deformações.

## 05 — Rig facial
- Construir pálpebras que acompanhem olhos, sobrancelhas independentes, bochechas, lábios, mandíbula, dentes e língua em cavidade oral. Esculpir morph targets compatíveis com a topologia canônica ou rig híbrido, não trocar cabeças/imagens.
- Neutral, smile, happy, surprise, curious, blink_L/R; incluir controles independentes para mistura. Validar sorriso e boca fechada de frente e perfil, assimetria e transições.
- Gate: aprovação facial em sólido; não usar abertura simplificada de esfera ou dentes que flutuam.

## 06 — Motion Hub e storytelling
- Construir clips/keyframes autorais: idle_sit, sit_down, stand_up, idle_stand, wave, celebrate, think, relax. Para cada ação: pose inicial, antecipação, ação principal, recuperação, acomodação. Incluir transferência de peso, arcos, follow-through de orelhas e cauda, respiração e piscada. Não confundir interpolação global com coreografia.
- Separar máquina de estados de postura, ação temporária, expressão e tracking. Prioridades e máscaras por osso/canal, crossfade, interrupção/reversão sem salto, retorno ao idle, redução de movimento.
- Narrativa opcional em cenas com duração, evento, ação/expressão e condições de cancelamento. Interação manual prevalece.
- Exportar GLB com clips e morph targets quando suportado; documentar o que permanece no runtime. Usar AnimationMixer/GLTFLoader no Three.js ou solução equivalente, sem refazer a anatomia no shader.
- Gate: verificar começo, meio e fim das transições, contatos, colisões visuais, tracking e ações interrompidas; validar qualidade visual com usuário.

## 07 — Particle Engine
Somente depois dos gates anteriores. Amostrar triângulos por área e guardar índice de face, coordenadas baricêntricas, atributos de material/cor e normais; aplicar deformação de skinning/morph aos vértices de referência e interpolar a posição de cada partícula na face deformada. Evitar reamostragem por frame. Otimizar GPU, LOD e densidade sem perder silhueta; testar versão sólida e partículas lado a lado. Oferecer fallback explícito, reduced-motion e pause fora da tela. Não afirmar equivalência entre fallback e qualidade GPU não testada.

## 08 — Validação e publicação
Validar GLB com Khronos glTF Validator ou equivalente; revisar malha/rig/clips/morphs e texturas; conferir câmera orbital real, cliques, toque, teclado, movimento reduzido, responsividade, memória e frame time em dispositivos reais quando disponíveis. Diferenciar teste de sintaxe, teste headless e teste WebGL/GPU. Publicar apenas versão autorizada no destino correto, confirmar deploy e conteúdo; preservar rotas e versões. Registrar padrões efetivamente utilizados em inteligencia/projetos/ conforme schema, sem contar propostas, motores não executados ou documentação como novos projetos. Referências e lições não comprovadas ficam em inteligencia/estudos/.

## Referências técnicas (candidatas; verificar versões/licenças antes de usar)
- https://github.com/Tencent-Hunyuan/Hunyuan3D-2 — reconstrução multiview (variante 2mv).
- https://github.com/microsoft/TRELLIS — alternativa de geração 3D; não presumir multiview compatível.
- https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1 — materiais/shape; conferir modalidade e recursos.
- https://github.com/blender/blender e https://github.com/KhronosGroup/glTF-Blender-IO — escultura, rigging, exportação.
- https://github.com/mrdoob/three.js — visualizador, mixer, skinning e morph targets.
- https://github.com/KhronosGroup/glTF-Validator — validação do formato.
- https://www.tripo3d.ai/ , https://www.meshy.ai/ , https://fal.ai/ — serviços candidatos; não instalados automaticamente.

## Implementação reutilizável — Colab
Use [colab/hunyuan3d-2mv.ipynb](colab/hunyuan3d-2mv.ipynb) e [colab/README.md](colab/README.md) para a etapa 02 sem fal. Código upstream fixado; pesos e ambiente registrados na execução. Notebook implementado e estrutura conferida, mas instalação e inferência GPU ainda não testadas. Não marque a reconstrução como concluída até receber GLB real e validar o sólido. Atualize documentação apenas com evidência da execução.

## Ponte de API e MCP
Consulte [api-bridge/README.md](api-bridge/README.md) e [api-bridge/bridge.mjs](api-bridge/bridge.mjs) antes de recorrer a Colab. Em 15/12/2026 a conexão MCP personalizada direta no plano Plus não está documentada como suportada; não implantar endpoint para contornar essa restrição. Adaptador Runway Dev e CI offline implementados; integração privada de submissão/coleta ainda pendente. Proteger chaves, referências e modelos, exigir orçamento e autorização por geração, não repetir POST automaticamente. Não confundir teste mock com inferência real.
