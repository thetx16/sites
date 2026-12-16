# Neural Form V4

Visualização ilustrativa em 3D. Sirva esta pasta por HTTP, por exemplo com `python3 -m http.server 8080`. O site funciona sem bibliotecas de terceiros. A aba Sobre explica os controles e os créditos.

## Origem

Base de geometria [BodyParts3D 4.0 via OrganUI](https://github.com/organui/brain-3d/tree/e2f8c172716d8f4e8db6080b7d23f38fabe3add8). BodyParts3D © The Database Center for Life Science, [CC Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Alterações de seleção, amostragem, preenchimento aproximado, cores, oclusão, quantização e projeção. O preenchimento das lacunas centrais é artístico e as conexões não representam tratos nervosos. A visualização não tem finalidade clínica.

A V4 substitui a V3 no endereço existente da biblioteca. A V3 preencheu cada peça separadamente. Para resolver o vazio central, a V4 também estima o volume entre as peças. Referência técnica adicional, avatar-particulas. Os pontos azuis, as concentrações de luz e o giro foram orientados pelo [vídeo do Kortx](https://www.instagram.com/dukloppel/reel/DfpZbgJPZiW/). Código próprio. Nenhum quadro do Instagram foi incorporado.

## Regenerar a nuvem quando a geometria mudar

Use Python, NumPy, SciPy, Pillow e g++ com C++17. A página já inclui os pontos e não precisa dessa etapa para rodar.

```sh
cd tools
mkdir -p neural
curl -fsSL https://raw.githubusercontent.com/organui/brain-3d/e2f8c172716d8f4e8db6080b7d23f38fabe3add8/public/models/brain.glb -o neural/brain.glb
echo "1e8d62f8579c195a85cf81790cd74b7d1d158e182f418767668089e209f0c478  neural/brain.glb" | sha256sum --check
g++ -fPIC -shared -std=c++17 -O3 visibility.cpp -o vis.so
OPENBLAS_NUM_THREADS=1 python3 generate.py
OPENBLAS_NUM_THREADS=1 python3 snapshot.py
```

A amostragem usa a ordem de malhas do GLB fixado. Se a origem mudar, reveja a seleção em geometry.py. O script snapshot.py gera as quatro miniaturas. O pôster cerebro.webp foi renderizado separadamente com os shaders da página.

## Formato do binário

cortex.bin começa com quatro inteiros uint32 little-endian. São a assinatura 0x3446544e, total de pontos, total de nós e número de índices das linhas. Os pontos e depois os nós ocupam 10 bytes por registro, com posição int16 × 3 dividida por 15800, normal octaédrica uint8 × 2, visibilidade uint8 (zero para interior) e semente uint8. Pares de índices uint16 ligam os nós. A cada 50 pontos, 33 são de superfície e 17 de interior.

## Integração com a biblioteca

A entrada `cerebro-3d-particulas` fica em Efeitos 3D. O build copia somente os dez arquivos de execução. A miniatura passiva usa o pôster da própria V4 para evitar carregar o binário e manter uma segunda animação WebGL em segundo plano. A visualização ampliada e a página direta carregam o modelo interativo.

O arquivo tem 330.000 amostras na superfície e 170.000 internas, incluindo 89.343 amostras no preenchimento ilustrativo. A interface permite ajustar a densidade, girar, aproximar, pulsar, dispersar, reunir e cortar o volume. A V4 foi conferida no Chrome com WebGL, em Canvas e em larguras móveis simuladas. Para revisar uma atualização, compare as vistas lateral e superior, ative o corte a 50%, gire e restaure a vista.

## Preset visual padrão — 16/12/2026
Configuração solicitada pelo usuário: 500.000 partículas, tamanho dos pontos 50%, brilho 101%, corte 0%, inclinação 0°, luz seguindo o cursor. Aplicada ao carregamento e a Restaurar padrão. O preset usa a vista lateral existente, sem inclinação lateral. Em dispositivos limitados, o controle adaptativo pode reduzir a densidade; fallback Canvas mantém capacidade segura e movimento reduzido desativa tracking por acessibilidade. Malha e shaders preservados.
