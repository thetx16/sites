# TFBuilder — Hunyuan3D-2mv no Google Colab

[**Abrir notebook no Colab**](https://colab.research.google.com/github/thetx16/sites/blob/main/skills/tf-character-3d-motion-hub/colab/hunyuan3d-2mv.ipynb) · [Código .ipynb](hunyuan3d-2mv.ipynb)

Status em 15/12/2026: notebook implementado e estrutura conferida por leitura de volta do GitHub; instalação e inferência em GPU **não executadas**. Não existe novo GLB do ZIKI nesta entrega. Este é um pipeline de pesquisa reutilizável, não uma garantia de reconstrução anatômica ou uma dependência instalada no TFBuilder.

## Uso
1. Abrir no Colab (se o repositório exigir login, autorizar acesso ao GitHub no Colab ou baixar o .ipynb do GitHub e abrir por upload).
2. Selecionar GPU no ambiente de execução. Conferir licença e território do motor e dos pesos. Usar imagens autorizadas. O upstream indica 6 GB VRAM para shape, 16 GB para shape + paint; o notebook usa essas referências como pré-voo, sem garantia de funcionamento. Preferir L4/A100 ou GPU com 24 GB+ para textura, caso disponível. T4 é tentativa de shape, sem garantia.
3. Executar células de pré-voo/instalação. Python 3.11 isolado com uv, PyTorch 2.5.1/cu124 e pins iniciais; validar compatibilidade do driver e toolkit. Código do motor fixado em f8db63096c8282cb27354314d896feba5ba6ff8a. Pesos resolvidos para SHA imutável no momento da execução e registrados; preencher shape_revision/paint_revision no config para reproduzir revisão anterior. Dependências transitivas registradas em environment.txt, não um lock completo.
4. Carregar imagens. Para ZIKI: frente 01-frontal.png e costas 05-traseira.png; perfil 03-perfil-disponivel.png só se realmente compatível com left ou right. Ajustar FRONT/LEFT/BACK/RIGHT. Não atribuir diagonal ao perfil nem espelhar vista. As poses sentadas e os detalhes são referências externas para inspeção. Preferir vistas consistentes de alta resolução; os recortes anteriores são pequenos. Remoção de fundo por rembg quando não há transparência; revisão visual obrigatória da máscara.
5. Conferir o manifesto e imagens preparadas. Marcar VISTAS_CONFERIDAS e LIMITACOES_ACEITAS somente após revisão. Rodar inferência multiview real com tencent/Hunyuan3D-2mv / hunyuan3d-dit-v2-mv, fp16, 50 passos, octree 380, 20.000 chunks e seed 12345 (parâmetros de partida do exemplo oficial).
6. Inspecionar shape.glb, shape_views.png, shape_viewer.html e shape_audit.json antes de pintar. O preview estático usa projeção ortográfica e ordenação de triângulos, com oclusão aproximada; o HTML Plotly contém a malha e câmera interativa, não partículas. Os rótulos assumem Y-up/frente +Z; verificar orientação real. Usar Blender/visualizador GLB para revisão definitiva. Comparar orelhas, mãos, pés, tronco, sobrancelhas, olhos e boca. Reprovação implica voltar à malha, não ao shader.
7. Opcional: aprovar sólido, ativar GERAR_TEXTURA. Compilar extensões oficiais custom_rasterizer e mesh_processor usando nvcc/ABI compatível. Hunyuan3D-Paint-v2-0 usa a vista frontal, não todas as vistas reais. Gerar textured.glb e relatório próprio. Se falhar, o sólido fica salvo.
8. Registrar revisão humana e baixar resultado. Enviar shape.glb, shape_views.png, shape_audit.json (e textured.glb se houver) para o TFBuilder. O arquivo agregado contém saídas e logs, não copia as imagens originais por padrão. Colab é armazenamento temporário: baixar os resultados antes de encerrar a sessão.

## Evidências e limites
- Revisão do exemplo oficial multiview, preprocessor, pipeline de shape, Paint, requisitos, extensões de textura e licença.
- JSON do notebook relido do GitHub e analisado: nbformat 4, 12 células (8 código), saída vazia, metadados GPU, gates, exportação e audit presentes. Sem execução do notebook.
- Smoke test local isolado da lógica geométrica principal usando trimesh 4.11.1 e cubo sintético GLB: 12 faces, fechado, uma componente, zero bordas abertas/não manifold. Não é teste do ambiente fixado, do audit completo com pygltflib ou do ZIKI.
- Pendente: compilação/sintaxe de todas as células em runtime Python real, instalação dos pins e dependências transitivas, download dos pesos, rembg com os recortes do ZIKI, CUDA/inferência, rasterizador Paint, visualização Colab e aprovação anatômica. O notebook contém compile do worker e selftest do relatório antes da inferência; seus resultados deverão ser registrados quando executados. Não foi possível baixar o arquivo gravado do GitHub para o ambiente local sem rede funcional.
- Auditoria registra geometria finita, dimensões, componentes, bordas, degeneradas, winding, volume quando fechado, materiais, imagens, texturas e referências externas; não verifica auto-interseções nem executa Khronos glTF Validator. UV seams podem dividir vértices; a análise usa soldagem em cópia, sem mudar o GLB. Malha fechada não é prova de fidelidade. Não há rig, clips ou partículas nesta etapa.
- Em OOM: reduzir num_chunks (ex.: 8000) no config antes da inferência; se necessário, usar GPU maior. Reduzir octree compromete resolução. Não substituir modelo real por 2.5D. Se falhar instalação, guardar log/versão e corrigir ambiente, não fingir execução.

## Fontes oficiais
- [Código fixado](https://github.com/Tencent-Hunyuan/Hunyuan3D-2/tree/f8db63096c8282cb27354314d896feba5ba6ff8a)
- [Exemplo multiview](https://github.com/Tencent-Hunyuan/Hunyuan3D-2/blob/f8db63096c8282cb27354314d896feba5ba6ff8a/examples/textured_shape_gen_multiview.py)
- [Modelo shape](https://huggingface.co/tencent/Hunyuan3D-2mv) · [Modelo Paint](https://huggingface.co/tencent/Hunyuan3D-2)
- [Licença](https://github.com/Tencent-Hunyuan/Hunyuan3D-2/blob/f8db63096c8282cb27354314d896feba5ba6ff8a/LICENSE): licença comunitária própria, não licença aberta permissiva genérica. Há restrições territoriais e condições de uso/distribuição. Revisar antes de uso comercial ou disponibilização a terceiros.
- [Skill](../SKILL.md). Não são redistribuídos pesos, código upstream ou imagens do personagem neste diretório.
