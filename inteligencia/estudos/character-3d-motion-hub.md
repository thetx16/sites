# Estudo técnico — Character 3D & Motion Hub (ZIKI)
Data: 2026-12-15. Natureza: retrospectiva de protótipos e especificação do pipeline futuro, não uma nova entrega de geometria.

## Evidência e histórico
- V1 (commit dc50563a0fc98d9ce8ffd46769694fc47ab74013): recortes e composição 2.5D, troca/morph de nuvens de pontos; fidelidade frontal de imagem, mas não animação anatômica. Não usar como solução para personagem 3D real.
- V2 (27a07cf81601222d0b467a97336fed4bd247f5f0): malha aproximada por silhueta, 52.533 vértices, 105.062 triângulos, 17 articulações, skinning, amostragem permanente, câmera orbital e GLB local. Testes de geometria fechada e interações em Canvas/headless registrados no README do projeto. O usuário gostou de parte do movimento de levantar e piscar, mas rejeitou anatomia deformada e sorriso simplificado. Isso não é aprovação da reconstrução.
- V3 (b96ddd1b41e7cea5036d59c6e1a16b7dcf604713): curvas em fases, antecipação, ações, orelhas, storytelling e cancelamento. Mesma malha V2; usuário rejeitou o resultado visual. WebGL2 real não validado. Não insistir em refinamento do runtime antes de resolver o modelo.
- Novo pipeline: 15 recortes da prancha aprovada, 6 ângulos disponíveis, 2 poses sentadas e 7 detalhes. Resolução das vistas principais cerca de 220 px de altura; falta vista superior e perfil oposto preciso; diferenças de postura e anatomia entre vistas. Recortes extraídos, não novas imagens multiview calibradas. Arquivos não incorporados neste commit.
- Etapa 02: inspeção concluída, inferência não executada. Ambiente sem CUDA/Blender local no teste relatado; fal repetidamente indisponível para invocação na conversa apesar de tentativas de conexão. Não concluir que conta externa está desconectada; apenas registrar indisponibilidade no ambiente consultado. Nenhum novo GLB ou consumo de créditos confirmado.
- Alternativas: Tripo Studio, Meshy, Hunyuan3D-2mv em GPU externa/Colab. Notebook ainda não produzido nem executado; reconstrução, retopologia e novo rig continuam pendentes. Escultura guiada é alternativa real se houver ambiente/profissional e referências, não promessa de resultado automático.

## Lições incorporadas
1. Validar anatomia em modelo sólido antes de animações e partículas. Uma malha fechada pode ser visualmente errada.
2. Separar referências de poses diferentes; geração multiview não garante consistência e precisa de inspeção e escultura.
3. Manter uma malha canônica, pesos e identidade dos pontos; animar esqueleto e morphs reais; separar gestos, expressões, postura e narrativa.
4. Aprovação individual de corpo, face (sobretudo sorriso), movimentos e partículas. Rejeição implica voltar à etapa que originou a falha.
5. Distinguir teste de controle/console de avaliação anatômica e teste em GPU real. Não inferir fidelidade pela ausência de erros.
6. Escolher infraestrutura por disponibilidade real e não por catálogo de serviços. Sem conexão/API/compute, entregar instruções de execução ou receber GLB válido, sem inventar resultado.

## Próxima ação
Aplicar a skill skills/tf-character-3d-motion-hub/SKILL.md, concluir etapa 02 em serviço ou GPU compatível e obter GLB sólido. Só então validar geometria e decidir escultura/retopologia. O site atual permanece experimental, sem alteração por este estudo.

## Implementação Colab — 15/12/2026
A alternativa de notebook passou de proposta a código registrado em `skills/tf-character-3d-motion-hub/colab/hunyuan3d-2mv.ipynb` (commit e079930ebe2cf5f0922e536c59cd947e18c35064). Estrutura JSON e recursos declarados conferidos por leitura de volta. Teste local isolado de topologia sobre cubo GLB sintético: fechado, 12 triângulos, sem bordas abertas/não manifold. Inferência CUDA, instalação completa, textura e validação anatômica do ZIKI permanecem pendentes. O site e as estatísticas de padrões de projetos publicados não foram alterados por esta entrega de infraestrutura. Próxima ação: executar no Colab com GPU compatível e trazer GLB, auditoria e prévia sólida.

## Ponte de API — 15/12/2026
Documentação OpenAI atual restringe conexão MCP personalizada integral a Business e Enterprise/Edu web. Para evitar servidor inútil no Plus, registramos adaptador Runway Dev e CI sem cobrança em `skills/tf-character-3d-motion-hub/api-bridge/`. O repositório público não deve conter referências privadas, segredos nem GLB não aprovado. [Run 49702973475](https://github.com/thetx16/sites/actions/runs/49702973475) concluído com sucesso: validação de parâmetros e orçamento, bloqueios, submissão mock e rejeição de cabeçalho GLB inválido. Geração paga e coleta de GLB não testadas; integração privada e autorização/chave pendentes. Nenhum MCP implantado na Vercel. Nenhuma nova geometria do ZIKI.
