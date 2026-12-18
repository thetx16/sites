# Instruções para agentes de IA — biblioteca sites

1. Quando o usuário citar esta biblioteca ou solicitar uma referência, leia catalogo.json e localize por id, categoria ou tags. Se não houver correspondência, explore as pastas pertinentes e informe a limitação.
2. Para sites completos, consulte primeiro o guia indicado por reverseEngineering.path em catalogo.json ou inteligencia/engenharia-reversa/README.md. Compare sourceTree com a árvore atual da pasta da referência. Se igual, não refaça a análise global: abra apenas código real e dependências do trecho necessário. Se mudou, analise o diff e atualize somente o guia afetado; sem guia, documente a análise. Não invente referências nem trate o preview como código-fonte.
3. Identifique comportamento, layout responsivo, tipografia, estados, animações e dependências. Reaproveite somente o que foi solicitado, adaptando à marca, conteúdo e stack do projeto de destino.
4. Preserve acessibilidade, prefers-reduced-motion, desempenho e SEO quando pertinente. Não copie credenciais, webhooks, dados de clientes, IDs de rastreamento, formulários ativos, logos ou ativos sem autorização. Respeite licenças.
5. Não altere a biblioteca ao criar um site novo, exceto se solicitado. Registre no projeto de destino os IDs e caminhos das referências usadas.
6. Ao adicionar uma referência, use nome único em kebab-case, uma pasta própria, README.md (descrição, uso, dependências, origem/licença), código e assets necessários. Atualize catalogo.json com id, category, path, entry, tags, stack e preview quando publicado.
7. Não altere os caminhos públicos antigos dos sites. Os arquivos-fonte estão em sites-completos/, e build.sh publica tanto as URLs legadas quanto as organizadas. Use `/sites-completos/<id>/` para novos compartilhamentos; preserve `/<id>/` e os assets/subpáginas legados. Teste mudanças no Vercel antes de promover à produção.

8. A data de atualização exibida na biblioteca vem do último commit que alterou a pasta de cada referência, no horário de Brasília. O build gera esses metadados em portfolio/catalogo.json; não substitua as datas pela data do deploy ou por alterações globais da interface.

9. Para criação ou refação a partir de copy e referências, use `skills/tf-web-builder/SKILL.md`. Consulte `inteligencia/` antes de recomendar padrões recorrentes. Após entrega efetiva ou publicação confirmada, registre somente metadados técnicos não sensíveis em `inteligencia/projetos/` conforme o esquema. Essa autorização não permite alterar referências originais nem publicar dados de clientes.

10. Mantenha o índice e guias de engenharia reversa em `inteligencia/engenharia-reversa/` atualizados quando uma LP for cadastrada ou alterada. Registre sourceTree e sourceCommit no catálogo; documentação não conta como alteração do site original.

11. Antes de produzir assets, consulte o mapa V2 de cada guia selecionado e o modelo `skills/tf-web-builder/templates/ASSETS.md`. Derive a lista por slot e efeito, reaproveite masters autorizados, distinga variantes desktop/mobile, confirme arquivos existentes e declare lacunas. Solicite material real ou gere ilustração conforme necessário; sem inventar provas e sem geração redundante.

12. Ao modelar novo negócio sobre LP escolhida, siga o fluxo 3.1 do TFBuilder: briefing → engenharia reversa → correspondência estrutural e copy adaptada/criada → diagnóstico de aderência técnica → inventário e lacunas de assets → construção. Não reescreva copy imutável, não invente fatos comerciais, não solicite arquivos já disponíveis. Se o usuário pediu alterar o próprio site, respeite escopo e preserve conteúdo aprovado.

13. Para partículas, point clouds, hologramas, tracking e morphing, consulte o technicalStudy.path da referência avatar-particulas no catálogo e a seção 9 da skill TFBuilder. Distinga o que existe no código das extensões propostas; não trate geração 3D como disponível sem verificar ferramentas e compute.
   Para modelar uma foto ou ilustração frontal em partículas com cabeça móvel e corpo estável, priorize `stitch-particulas` e a seção 9.1 do TFBuilder. Leia o `technicalStudy.path` dessa referência e confira o `sourceRuntimeBlob` de `index.html`. Reutilize a lógica de volume e contorno, calibrando o novo material. Use a seção 14 se o pedido exigir vistas reais ou rigging.

14. Para personagem 3D real, reconstrução multiview, rigging, animações faciais/corporais e Motion Hub, use `skills/tf-character-3d-motion-hub/SKILL.md` e consulte `inteligencia/estudos/character-3d-motion-hub.md`. A validação anatômica do modelo sólido é pré-requisito de animações e partículas. Preserve versões rejeitadas como histórico, não como modelos aprovados. Não substitua reconstrução bloqueada por 2.5D sem autorização explícita.

15. Para animações de logo e abertura, siga a seção 11 do TFBuilder e o estudo `inteligencia/estudos/animacoes-logo-svg.md`: mapear anatomia real do SVG, modelar trajetórias por peça, preservar o vetor final. Não usar cortes arbitrários nem apenas trocar logo de template.
