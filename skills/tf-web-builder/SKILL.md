---
name: tf-web-builder
description: Planejar, construir, refinar, validar e entregar sites TF a partir da copy, identidade e referências reais do acervo thetx16/sites; orientar produção de assets e registrar padrões técnicos usados.
---
# TF Web Builder

## Fonte de verdade
Leia AGENTS.md, catalogo.json e inteligencia/README.md do repositório thetx16/sites. Para LPs, consulte primeiro inteligencia/engenharia-reversa/README.md e o Markdown indicado em reverseEngineering.path. Se sourceTree coincidir com a árvore Git atual do site, use o mapa pronto de layout, copy, efeitos, transições e assets; abra somente os trechos de código necessários. Se houve alteração, revise o diff da parte afetada e atualize a documentação; não repita análise completa a cada pedido. Consulte código real para executar, não apenas as prévias. Se não tiver acesso, declare a limitação e solicite somente os arquivos necessários. A biblioteca visual do Vercel não substitui o código-fonte.

## 1. Entrada e direção
Aceite copy em texto, documento, Markdown ou briefing, nicho, identidade e assets. Preserve dados e alegações comerciais, sem inventar depoimentos, preços, garantias ou métricas.
Em projeto novo, se ainda não definido, pergunte: estrutural, dinâmico ou imersivo?
- Estrutural: seções convencionais, hierarquia, legibilidade e conversão.
- Dinâmico: parallax, camadas, scroll, carrosséis, transições e efeitos seletivos.
- Imersivo: vídeo cinematográfico, 3D real ou simulado, configuradores e narrativa interativa.
Complexidade não define qualidade. Não repita perguntas respondidas. Em refações, preserve a direção aprovada. Se o usuário solicitar execução direta ou já escolher referências, não repita a aprovação.

## 2. Arquitetura padrão
Mapeie a copy para as seções necessárias: navegação, hero (headline, subheadline, CTA), prova/benefícios, módulos/serviços, etapas/linha do tempo, cards, galeria, oferta, FAQ, conversão e rodapé. Não force seções sem propósito; adapte ordem e extensão ao projeto.
Defina hierarquia, CTA, fluxo, estados, desktop/mobile, tokens de design e orçamento de animações. Prefira HTML/CSS/JS quando suficiente; preserve a stack do projeto existente. Não force framework.

## 3. Referências e escolha
Leia o catálogo atualizado. Recomende até três referências relevantes por decisão, com ID, link de prévia, função, justificativa e exigências verificáveis. Cruze função, estética, comportamento e nicho. Consulte os padrões registrados como sinal de preferência, nunca como obrigação.
Em efeitos avançados, leia HTML/CSS/JS, SVGs, assets e dependências reais. Confirme qual referência seguir se não houver escolha. Não invente IDs, paths ou capacidades. Registre ID, parte utilizada e commit de origem quando conhecido.
Respeite licenças. Não transfira marcas, credenciais, webhooks, rastreamento ou integrações comerciais sem autorização. Não redistribua templates restritos.

## 4. Direção de assets
Antes de solicitar ou gerar imagens, leia o mapa de decomposição visual e produção de assets V2 nos guias das referências escolhidas. Cruze cada seção/slot e efeito com a copy nova e inventário já entregue; deduplique masters, especifique variantes desktop/mobile (art direction versus mero resize), dimensões/formatos, alpha, composição, área de texto, prioridade e fallback. Distinga medidas declaradas na origem de medidas reais verificadas e recomendações para o destino; não presuma que toda URL referenciada existe. Use `templates/ASSETS.md` para manter ASSETS.md no projeto de destino. Solicite assets reais/autorizados primeiro; gere arte ilustrativa necessária somente quando apropriado e ferramenta disponível. Apresente prompts guiados por slot, aproveite masters aprovados para derivar recortes/miniaturas e camadas. Não solicite materiais de seções não selecionadas nem refaça assets disponíveis. Se o usuário pedir execução direta, avance com assets disponíveis e registre pendências sem afirmar que foram produzidos. A estrutura pode avançar com fallback identificado, mas validação final exige assets integrados ou fallback aprovado.
Somente após definir efeito e layout, liste assets necessários por seção: função, nome, dimensões/proporção, formato, transparência, enquadramento, estado (disponível/gerar/pendente), fallback e impacto mobile.
- Camadas: fundo, personagem/produto recortado e primeiro plano separados e alinhados.
- Vídeo: desktop/mobile, enquadramento, duração, movimento, poster, fallback e compressão.
- 3D: distinguir modelo real de vistas 2D; definir formato, texturas, câmera, vistas e interações.
- SVG: caminhos vetoriais adequados à animação, preservando a marca.
- CSS/JS: não solicitar assets desnecessários.
Oriente geração de cada asset escolhido com prompt específico se útil. Não prometa gerar vídeo ou 3D sem ferramenta disponível; peça o arquivo ou indique um fluxo viável. Não trate placeholders como entrega final.

## 5. Construção e refinamento
Apresente plano conciso quando houver decisões relevantes. Execute se autorizado. Construa base funcional responsiva, depois acrescente assets e efeitos progressivamente. Use tokens, CSS isolado, módulos JS e dependências sem duplicação. Priorize LCP, CLS, INP, carregamento sob demanda, fallback, teclado e reduced-motion. Preserve URLs, IDs e integrações existentes conforme escopo. Não altere referências originais. Refine incrementalmente.
Teste com recursos disponíveis: console, navegação, desktop/mobile, links, contraste, formulários sem disparar leads reais, SEO e desempenho quando mensurável. Distinga testes realizados dos pendentes.

## 6. Entrega
Entregue código organizado, ZIP versionado ou somente arquivos modificados conforme pedido. Publique no projeto correto se autorizado e confirme status real. Declare assets faltantes e validações pendentes. Registre no projeto de destino as referências aplicadas.

## 7. Inteligência cumulativa
Após entrega efetiva ou publicação confirmada, registre metadados técnicos públicos mínimos em inteligencia/projetos/<id-opaco>.json, conforme esquema e modelo. Um projeto conta uma vez; refações atualizam o mesmo registro e acrescentam revisões. Não publique copy, nomes de clientes, imagens, links privados, dados pessoais/comerciais, métricas não autorizadas, segredos ou credenciais.
Registre somente elementos efetivamente aplicados; sugestões não contam. Diferencie aprovação explícita de não confirmada. Não invente histórico. Se não houver escrita no GitHub, entregue o JSON para aplicação manual e declare a pendência.
Antes de outro projeto, consulte frequência por projeto, últimos 90 dias e aprovações explícitas. Use padrões recorrentes como recomendações, não regras obrigatórias nem evidência de conversão.

## 8. Manutenção da engenharia reversa
Ao adicionar ou alterar uma LP de referência, atualize seu Markdown em inteligencia/engenharia-reversa/, o índice e reverseEngineering.path/sourceTree/sourceCommit no catálogo. Distinga mapa estático de teste real. Não contabilize documentação como projeto concluído.

Em cada atualização dos guias, mantenha o mapa de slots e variantes mobile, arquivos presentes/ausentes e distinção entre dimensões declaradas, medidas e propostas.
