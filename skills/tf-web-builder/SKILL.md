---
name: tf-web-builder
description: Planejar, construir, refinar, validar e entregar sites TF a partir da copy, identidade e referências reais do acervo thetx16/sites; orientar produção de assets e registrar padrões técnicos usados.
---
# TF Web Builder

## Fonte de verdade
Leia AGENTS.md, catalogo.json e inteligencia/README.md do repositório thetx16/sites. Para LPs, consulte primeiro inteligencia/engenharia-reversa/README.md e o Markdown indicado em reverseEngineering.path. Se sourceTree coincidir com a árvore Git atual do site, use o mapa pronto de layout, copy, efeitos, transições e assets; abra somente os trechos de código necessários. Se houve alteração, revise o diff da parte afetada e atualize a documentação; não repita análise completa a cada pedido. Consulte código real para executar, não apenas as prévias. Se não tiver acesso, declare a limitação e solicite somente os arquivos necessários. A biblioteca visual do Vercel não substitui o código-fonte.

## 1. Entrada e direção
Aceite copy em texto, documento, Markdown ou briefing, nicho, identidade e assets. Preserve dados e alegações comerciais, sem inventar depoimentos, preços, garantias ou métricas.
Em projeto novo sem referência estrutural definida, se ainda não definido, pergunte: estrutural, dinâmico ou imersivo? Se uma LP completa já foi escolhida como base, aplique primeiro o fluxo 3.1.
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

## 3.1 Modelagem de uma LP escolhida pelo usuário (fluxo prioritário)
Quando o usuário indicar um site completo como base para um novo negócio (modelar, adaptar, replicar a estrutura), trate a referência escolhida como a arquitetura inicial, não como mera inspiração. Não modifique o site original. Não pergunte novamente o nível de complexidade nem apresente alternativas de referência sem motivo: o guia e a escolha já estabelecem a direção. Para refação do próprio site, preserve escopo e conteúdo aprovado; não reescreva copy nem refaça assets sem necessidade ou autorização.

Execute em ordem:
1. **Ler briefing e referência.** Identifique objetivo, público, oferta, identidade, restrições, copy existente e arquivos recebidos. Consulte o guia de engenharia reversa e seu mapa de assets V2. Separe a estrutura, funções narrativas, composição desktop/mobile, efeitos, transições e animações. Selecione somente o que se aplica ao novo negócio; não force equivalências entre nichos.
2. **Mapear e adaptar a copy.** Faça correspondência seção por seção: função na referência → conteúdo do briefing → nova headline, subheadline, textos, cards, etapas, CTAs e demais campos aplicáveis. Quando houver copy, preserve informações, alegações e intenção; ajuste extensão, hierarquia, divisão e ritmo para o layout, sem eliminar conteúdo importante silenciosamente. Quando não houver copy, redija uma proposta completa a partir do briefing, com linguagem do nicho e função narrativa equivalente. Identifique como proposta o texto criado. Não invente números, preços, provas sociais, certificações, estoque, garantias, prazos ou outros fatos: sinalize dados pendentes e peça confirmação apenas do que for necessário. Se a copy estiver aprovada como imutável, adapte o layout em vez de reescrevê-la. Se faltar base factual, use texto neutro ou campo pendente, não fatos fictícios.
3. **Diagnóstico técnico de aderência.** Para cada seção, confronte layout/efeito da referência, material disponível, stack e necessidades reais do novo negócio. Classifique: manter, adaptar, substituir por equivalente ou dispensar; justifique diferenças importantes. Examine código relevante, dependências, geometria, breakpoints, acessibilidade, performance e fallbacks. Confira arquivos realmente acessíveis, não apenas nomes ou URLs. Não confunda efeito 2D em camadas com 3D real.
4. **Plano de produção por lacuna.** A partir da copy adaptada e do diagnóstico, monte ASSETS.md. Identifique os assets já disponíveis e adequados, os que podem ser derivados e apenas os faltantes; separe solicitar ao usuário/cliente (logo, produto real, fotos de obra, provas, dados) de gerar (arte ilustrativa autorizada, fundo, recortes, SVG, etc.), ou produzir por CSS/JS. Indique prioridade bloqueante/opcional, seção, quantidade, proporções e resolução desktop/mobile, enquadramento, área segura, transparência, formato, relação entre camadas/pares, poster/fallback, dependências e estado. Não peça um banner se a referência usa vídeo; não peça duas imagens se um master resolve os dois slots.
5. **Apresentar o direcionamento acionável.** Entregue estrutura adaptada, copy proposta (ou ajustes), diagnóstico conciso e lista do que falta, com ação específica por item. Use o modelo templates/modelagem-lp.md. Se houver assets bloqueantes, solicite-os em conjunto de forma objetiva ou oriente sua geração; quando o usuário já autorizou execução/geração e os recursos existirem, prossiga sem nova confirmação desnecessária. Não adie construção que pode avançar com fallback identificado. Se ferramenta ou arquivo faltar, declare a limitação e forneça o briefing técnico de produção.
6. **Construir e validar.** Use a estrutura/copy adaptadas e assets aprovados; mantenha a lógica de efeitos e interações compatíveis, refinando responsividade e desempenho. Não publique como final com placeholders não declarados; registre decisões, referências e validações reais.

O resultado não deve ser uma copy genérica encaixada à força em um template, nem uma reprodução da marca original. O objetivo é adaptar a arquitetura visual, comercial e técnica da LP de referência ao novo negócio, com produção de assets orientada por lacunas reais.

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

## 5.1 Padrão obrigatório de formulários de landing pages
- Todo formulário novo ou revisado deve ter rótulos visíveis, placeholders exemplificativos, tipos de campo semânticos, autocomplete, inputmode, required e limites coerentes com o dado solicitado. Placeholder não substitui label.
- Telefone brasileiro: máscara progressiva para fixo (00) 0000-0000 e celular (00) 00000-0000, aceitar colagem e +55, validar DDD e quantidade de dígitos; não aceitar valores incompletos.
- Cidade: seletor de cidades pertinentes à área atendida, opção inicial sem valor e opção Outra cidade com campo complementar obrigatório quando selecionada; quando o escopo exigir cobertura nacional, usar catálogo oficial pesquisável. Nunca limitar silenciosamente o público.
- Aplicar seletores, máscaras e validações pertinentes a todos os demais campos (e-mail, CEP, CPF/CNPJ, datas etc. somente quando necessários). Validar também no destino da integração; não coletar dados excessivos.
- Preservar nomes das chaves combinadas com a automação, usar POST, bloquear duplo envio, exibir estado de carregamento e erro acessível, redirecionar à página de obrigado somente após resposta de sucesso. Preferir integração same-origin/proxy quando a hospedagem suportar, preservando rotas existentes; nunca reutilizar webhooks de outro cliente.
- Conferir teclado mobile, foco, contraste, placeholders, seleção, erros, campos condicionais, payload e sucesso/falha em ambiente de teste sem enviar leads reais. Declarar quando integração real, privacidade ou hospedagem ainda não foram validadas.

## 5.2 Padrão obrigatório de setas e chevrons
Sempre que a interface TFBuilder precisar de uma seta de navegação, CTA, link, indicador de direção, carrossel ou fluxo, reutilize o SVG oficial da biblioteca, extraído de `biblioteca/biblioteca.js` na ação `.meta .open`. Não use caracteres Unicode de seta, chevrons genéricos, traços improvisados em CSS ou outro desenho de ícone como substituto. Preserve a geometria vetorial e use `fill="currentColor"`; ajuste apenas tamanho, cor e rotação ao contexto, sem deformar o desenho. Não replique o fundo roxo do botão quando a identidade do projeto exigir outra cor.

SVG canônico (aponta para a direita):
```svg
<svg viewBox="115 110 282 292" aria-hidden="true" focusable="false"><path fill="currentColor" d="m200.56 395.87-32.95-32.95a5.56 5.56 0 0 1 0-7.86l95.16-95.13a5.56 5.56 0 0 0 0-7.86l-95.16-95.13a5.56 5.56 0 0 1 0-7.86l32.95-33a5.56 5.56 0 0 1 7.86 0l136 135.94a5.56 5.56 0 0 1 0 7.86l-136 135.94a5.56 5.56 0 0 1 -7.86.05z"/></svg>
```

Orientação CSS: direita 0°, baixo 90°, esquerda 180°, cima -90°, diagonal superior direita -45°, diagonal inferior direita 45° (demais diagonais conforme o destino). Use rotação em torno do centro, preservando proporção. Para navegação interna, direcione a seta ao destino; para links externos, use diagonal superior direita quando apropriado. Mantenha rótulo acessível nos controles, foco de teclado e área de toque adequada; a seta decorativa é aria-hidden. Preserve ícones sem função direcional (ex.: fechar, adicionar, confirmar). Em revisões, aplique o padrão às setas novas e às que fazem parte da interface ajustada, sem alterar o funcionamento nem redesenhar a identidade aprovada. Confira visualmente e valide os destinos antes de publicar.

## 6. Entrega
**Publicação e atualização online por padrão (obrigatório).** Para todo site, landing page, playbook, componente ou projeto TFBuilder com destino de publicação definido, execute as alterações solicitadas, valide, versione no repositório correto, publique a revisão na mesma URL existente e confira o status real do deploy antes de responder com o link atualizado. O pedido de criação ou ajuste no projeto TFBuilder publicado autoriza a atualização dentro do escopo solicitado; não solicite uma confirmação adicional apenas para publicar a revisão. Preserve URLs existentes, projetos não relacionados e uma versão de retorno. Não substitua a execução por um planejamento, tutorial ou entrega de arquivos para download quando o usuário solicitou uma alteração funcional. Envie ZIP, arquivos avulsos ou pacote de código apenas quando o usuário pedir explicitamente. Para novos projetos, publique no destino autorizado e entregue o link real. Respeite pedidos expressos de apenas planejar, testar em prévia ou não publicar; não publique dados privados nem altere ambientes não autorizados. Se houver bloqueio de acesso, build ou publicação, informe o motivo e o estado real, sem alegar sucesso ou inventar um link. Declare assets faltantes e validações pendentes. Registre no projeto de destino as referências aplicadas.


## 6.1 Padrão visual de entrega de links (obrigatório)
Sempre que entregar um projeto, atualização, playbook ou referência com links, apresente os acessos em um box/card compacto e organizado na resposta do chat, em vez de uma sequência de URLs soltas. Use um card por projeto ou versão quando houver mais de um.
- Cabeçalho: ícone discreto, nome do projeto, versão e descrição breve; status real da publicação (Publicado, Prévia, Em construção ou Pendente), sem simular confirmação.
- Ação principal em destaque e largura total: **Acessar site** ou **Acessar playbook**, apontando para a URL publicada e confirmada.
- Ações secundárias de estilo contornado, conforme disponíveis: **Acessar biblioteca** e **Código-fonte**, quando pertinentes. **Baixar ZIP** somente mediante solicitação explícita do usuário. Use ícones discretos e rótulos claros.
- Inclua apenas links reais, verificados e pertinentes à entrega. Se a publicação não foi concluída, identifique a prévia ou a pendência; não apresente um link previsto como publicado.
- Mantenha o card visualmente limpo, responsivo e sem textos redundantes. Se a interface não suportar cards interativos, use um bloco Markdown compacto com os mesmos rótulos e hierarquia.
- Aplique o padrão a todas as entregas do TFBuilder, inclusive revisões incrementais. Checklist técnico curto e ressalvas podem ficar abaixo do card quando necessários.

## 7. Inteligência cumulativa
Após entrega efetiva ou publicação confirmada, registre metadados técnicos públicos mínimos em inteligencia/projetos/<id-opaco>.json, conforme esquema e modelo. Um projeto conta uma vez; refações atualizam o mesmo registro e acrescentam revisões. Não publique copy, nomes de clientes, imagens, links privados, dados pessoais/comerciais, métricas não autorizadas, segredos ou credenciais.
Registre somente elementos efetivamente aplicados; sugestões não contam. Diferencie aprovação explícita de não confirmada. Não invente histórico. Se não houver escrita no GitHub, entregue o JSON para aplicação manual e declare a pendência.
Antes de outro projeto, consulte frequência por projeto, últimos 90 dias e aprovações explícitas. Use padrões recorrentes como recomendações, não regras obrigatórias nem evidência de conversão.

## 8. Manutenção da engenharia reversa
Ao adicionar ou alterar uma LP de referência, atualize seu Markdown em inteligencia/engenharia-reversa/, o índice e reverseEngineering.path/sourceTree/sourceCommit no catálogo. Distinga mapa estático de teste real. Não contabilize documentação como projeto concluído.

Em cada atualização dos guias, mantenha o mapa de slots e variantes mobile, arquivos presentes/ausentes e distinção entre dimensões declaradas, medidas e propostas.

## 9. Efeitos de partículas e reconstrução de produto
Quando solicitado avatar em partículas, holograma, point cloud, objeto/produto em partículas, tracking, morphing ou transformação por scroll, localize o ID `avatar-particulas` em catalogo.json e leia `secoes/hero/avatar-particulas/ENGENHARIA-REVERSA.md` (technicalStudy.path), README e código relevante. O guia contém o contrato BIN original, shaders, controles, estudo cruzado, pipeline de assets e critérios de qualidade. Classifique a entrada (2D, 2.5D, 3D reconstruído ou malha real), inventarie os destinos do morph e selecione apenas comportamentos pertinentes. Prefira GLB/OBJ autorizado para fidelidade; não apresente profundidade monocular como 3D completo nem invente faces ocultas como produto fiel. Converta/amostre a geometria quando houver ferramenta e compute disponíveis; caso contrário entregue protótipo estilizado claramente identificado ou indique a lacuna de asset. Use motor próprio/adaptado com licença verificada, tracking suavizado, luz, scroll reversível e fallback conforme o guia. Valide dispositivos e registre padrões realmente aplicados; propostas não contam. O TF Particle Engine genérico e os conversores de IA são propostas, não ferramentas instaladas automaticamente.

### 9.1 Imagem frontal em partículas com cabeça móvel
Quando o usuário enviar uma foto, recorte ou ilustração e pedir o efeito de cabeça acompanhando o mouse com corpo estável, ou citar `stitch-particulas`, use este fluxo. A seção 9 dá o contexto geral. O código específico desta variante está em `secoes/hero/stitch-particulas/index.html`.

1. Localize `stitch-particulas` no catálogo e abra o [guia técnico](../../inteligencia/engenharia-reversa/stitch-particulas.md). Confira a versão pelo blob Git do HTML. Caso tenha mudado, examine o diff desde `technicalStudy.sourceCommit` e revise apenas o que mudou. A página ativa usa JavaScript e WebGL 1. Ignore o HTML histórico e o formato BIN de outra referência.
2. Se a intenção for obter o mesmo efeito frontal, use 2.5D e explique que o verso é inferido. Se for necessária geometria fiel, giro livre, expressões articuladas ou rigging, siga a seção 10. Aproveite os insumos já enviados.
3. Prepare a frente autorizada com alpha, preserve as proporções e valide o recorte. Meça pivô, faixa do pescoço, apêndices finos, volumes e cores da nova imagem. Use uma máscara de pesos própria quando uma faixa horizontal atingir outras partes.
4. No projeto de destino, adapte os dois [módulos de avatar frontal](templates/avatar-frontal/) conforme o exemplo do guia. Preserve a formação pela silhueta expandida, suavização independente da luz, peso regional e duas camadas de fechamento da borda. Não leve o desenho, a paleta ou as coordenadas de outra figura.
5. Execute `node --test skills/tf-web-builder/tests/avatar-frontal.test.mjs` na raiz do acervo. No destino, valide alinhamento frontal, corpo parado, pescoço, topo e laterais nos extremos, toque, densidade reduzida, remontagem e fallback. Registre o perfil e os testes do novo projeto. Não altere a referência para gerar uma variante.

## 10. Personagens 3D, Motion Hub e storytelling
Quando o pedido envolver mascote/avatar com anatomia 3D real, reconstrução multiview, rigging, expressões, movimentos gamificados ou partículas vinculadas ao corpo, carregue `skills/tf-character-3d-motion-hub/SKILL.md` e `inteligencia/estudos/character-3d-motion-hub.md`. A skill especializada prevalece sobre fallbacks 2.5D quando o usuário exige 3D real. Valide o sólido antes de rigging, animação facial/corporal e partículas; não confunda malha fechada ou teste de console com fidelidade anatômica. Verifique recursos efetivamente disponíveis, registre bloqueios e apresente próximo passo acionável. Não contabilize ferramentas propostas como padrões executados.

## 11. Animação de logo por anatomia vetorial (obrigatório)
Quando criar, aplicar ou revisar uma abertura de site ou animação de marca, consulte `inteligencia/estudos/animacoes-logo-svg.md`, o catálogo em `efeitos/animacoes-de-logos` e o código da referência. **A animação é modelada para a logo, não a logo encaixada em um template.**
1. Obtenha SVG autorizado; inspecione paths, grupos, subpaths, fill-rule, furos, transformações, proporções, cores e espaços negativos. Identifique peças semânticas reais, contornos e hierarquia. Se o raster ou SVG não permitir separação correta, reconstruir/validar a geometria antes de animar. Não corte em faixas, metades ou polígonos arbitrários.
2. Crie um mapa próprio por logo (IDs, papel, path ou grupo, pivô, direção/eixo natural, ordem, delay, duração, curvas de entrada e destino). Escolha efeitos pela geometria: diagonais, curvas, lettering, peças separadas; documente o porquê. Alterar somente o arquivo SVG de um template não satisfaz este requisito.
3. Encaixe/entrada: mover peças completas em eixos compatíveis com os traços, com posições finais idênticas. Desenho/Light Trace: percorrer contornos reais por getTotalLength/getPointAtLength, preservar furos; cabeça luminosa e cauda vinculadas ao próprio path. Partículas: amostrar preenchimento/contornos de cada peça e expandir sua silhueta, não caixa/anel genérico. Faixas de luz: seguir eixos e limites reais da peça. Órbita: usar trajetórias próprias e contornos reais; sem arcos decorativos desconectados. Morph: amostrar/deformar contornos e voltar aos paths originais.
4. A composição final deve coincidir com o SVG aprovado (geometria, cores autorizadas, espaço negativo e proporções), sem fissuras artificiais ou distorção residual. Revelação do site contínua, sem pop de escala, flashes ou iluminação de piso não solicitada. Não bloquear navegação: skip, reduced motion, fallback e watchdog. Priorizar 2–4 s quando apropriado, desktop/mobile e orçamento adaptativo de partículas.
5. Valide visualmente o início/meio/fim e replay, o estado final contra o SVG, a troca de viewport e o fluxo de abertura. Sem teste em navegador, declarar pendente. Registre a anatomia e os efeitos realmente aplicados em README/estudo; não contar variante não validada como aprovação.

### 11.1 Curadoria de aberturas
No acervo atual, priorize Light Trace (`logo-light-trace`) ou construção em partículas (`logo-particulas`), conforme a anatomia da marca. Evite variações redundantes de traçado e não reintroduza Fluid Morph ou outros efeitos removidos sem pedido explícito. Esta seleção não dispensa modelagem individual nem validação visual.

## 12. TFBuilder Animation — vídeo narrativo por código
Para produção de vídeo cinematográfico autoral (não apenas efeitos de interface), roteiro, ganchos, câmera, acting, render por frames, materiais, atmosfera e pós-produção, use [TFBuilder Animation](../tf-builder-animation/SKILL.md) e seu [estudo de inteligência](../../inteligencia/estudos/tf-builder-animation.md). Os gates de anatomia e rig da seção 10 continuam aplicáveis. Quando for um vídeo para validação, não aplique automaticamente o fluxo de publicação de sites: respeite a aprovação e o destino autorizados.
