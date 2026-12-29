# Engenharia reversa — índice de implementação TF

26 referências completas com guias técnicos no catálogo atual. O catálogo é a lista oficial; os guias são mapas derivados do código, não um novo acervo de templates. O Studio 3D, Renascença e Yellow Box têm função distinta de uma LP comercial.

| ID e guia | Perfil | Onde reutilizar |
|---|---|---|
| [`ritmo-meu-treino`](ritmo-meu-treino.md) | Aplicação interativa | Dashboard de treino, calendário, séries, cronômetros e progresso armazenado localmente. |
| [`essencia-arquetipos`](essencia-arquetipos.md) | Aplicação interativa | 16 desafios cognitivos animados e 24 afirmações; resultados separados, ranking, gabarito, ordenação e tratamento de empate. |
| [`rose-immersive`](rose-immersive.md) | Imersivo experimental | Tipografia reconstruída e escultura de glifos sincronizadas; scrollytelling sticky e reversível. |
| [`arquitetura-moura`](arquitetura-moura.md) | Imersivo | Editorial premium; vídeo que vira quadro, galeria horizontal pinada, comparador e processo contínuo. |
| [`atelier-lume`](atelier-lume.md) | Imersivo demonstrativo | Estúdio de arquitetura conceitual; hero vetorial autoral, trilha horizontal, comparador de desenho/volume e navegação responsiva. |
| [`buffet-confete`](buffet-confete.md) | Estrutural com motion leve | LP comercial de eventos, hero central fotográfica, tipografia híbrida e narrativa de visita. |
| [`pousada-serra-clara`](pousada-serra-clara.md) | Estrutural com motion leve | Hospitalidade, hero editorial com cartão de oferta, catálogo de acomodações e reserva simples. |
| [`renascenca-wifi`](renascenca-wifi.md) | Imersivo editorial | Scrollytelling em oito cenas, HUD narrativo, pin/scrub, temas e contraste histórico/contemporâneo. |
| [`serena-estetica`](serena-estetica.md) | Estrutural/dinâmico leve | Editorial clean, carrossel de prova, serviços e preços por grupos, modal de mensagem. |
| [`triwailer`](triwailer.md) | Imersivo | Hero óptica multicamadas, abertura cinematográfica de logo, digitação por scroll, transição cromática e carrossel em arco. |
| [`yellow-box`](yellow-box.md) | Estrutural/impresso | Cardápio A4 encadernado em duas colunas, títulos em HTML, índice clicável, zoom proporcional e margens espelhadas. |
| [`new-moblly`](new-moblly.md) | Imersivo | Produto isolado flutuante, seletor de modelo/cor, portfólio filtrável, CTA animado e formulário. |
| [`new-moblly-3d`](new-moblly-3d.md) | Aplicação interativa (não LP convencional) | Configurador real WebGL procedural, câmera ortográfica, edição de ambientes e fallback CPU. |
| [`stel-energia`](stel-energia.md) | Imersivo | Campanha comercial cinematográfica, vídeo adaptativo, calculadora tilt, comparador radial e scroll reversível. |
| [`fastnet`](fastnet.md) | Dinâmico | LP comercial focada em planos, faixa de cobertura, benefícios e FAQ pinado. |
| [`vertice-motors`](vertice-motors.md) | Dinâmico/imersivo | Hero multicamadas, catálogo automotivo escuro, digitação reversível e cards com holofote. |
| [`ouze-2`](ouze-2.md) | Dinâmico/imersivo | Variação Fastnet, entrada SVG, capítulos reversíveis, comparador e bundles versionados. |
| [`helena-duarte`](helena-duarte.md) | Imersivo editorial | Fotografia documental, viewfinder sticky, filme horizontal, parallax e revelação reversível. |
| [`calma-chocolates`](calma-chocolates.md) | Estrutural com motion leve | Catálogo editorial, hero com oferta, storytelling de marca, FAQ e CTA mobile. |
| [`creatine-interactive`](creatine-interactive.md) | Imersivo | Produto persistente em quatro cenas, loop de vídeo com crossfade, geometria responsiva e navegação discreta. |

| [`romano`](romano.md) | Dinâmico leve | Hero fotográfica, jornada de cinco etapas, cards de tratamentos, FAQ sticky e formulários demonstrativos. |

| [`gem-voyage`](gem-voyage.md) | Dinâmico leve | Turismo, hero panorâmica, serviços, destinos e formulário de três etapas. |
| [`gem-voyage-lp`](gem-voyage-lp.md) | Comercial dinâmico | Modelagem Stel Energia: hero em vídeo, planejador tilt/holofote, menu glass com ruído, abas pré-carregadas, FAQ animado, formulário e setas SVG canônicas. |

| [`gigante-hidrotec`](gigante-hidrotec.md) | Estrutural | Serviços locais, hero fotográfica adaptativa, faixa de qualificações e cards de serviços. |

| [`tf-crm`](tf-crm.md) | Aplicação interativa | Kanban com drag de cards e colunas, FLIP, auto-scroll, filtros e armazenamento local. |

| [`thais-franchesca`](thais-franchesca.md) | Imersivo editorial | Hero multicamadas, carrossel horizontal com seção fixa, jornada com progresso, filme por scroll e FAQ ancorado. |
| [`thais-franchesca-lp02`](thais-franchesca-lp02.md) | Imersivo editorial | LP empresarial; abertura SVG traçada, hero responsiva, carrossel de situações, filme sincronizado ao scroll, jornada de serviços e FAQ. |

## Fluxo rápido de consulta
1. Resolva o ID em catalogo.json. Abra reverseEngineering.path (ou este índice). Leia primeiro estrutura, copy, efeitos e assets.
2. Compare reverseEngineering.sourceTree com a árvore Git atual da pasta path. A data de um deploy não indica mudança na referência. Se igual, não refaça a engenharia reversa; se diferente, examine somente o diff da referência e atualize o mapa afetado antes de usar. Se não puder consultar a árvore, sinalize versão não confirmada.
3. Selecione a seção/efeito solicitado, use os caminhos e seletores descritos e leia somente o código real indispensável para implementação. O guia orienta o planejamento; não substitui código, autorização de uso nem verificação técnica.
4. Adapte identidade, copy, ativos e integrações. Use fallback e regras de performance do TFBuilder. Registre uso real após entrega. Não registre análise de uma referência como reutilização em projeto.
5. Ao adicionar nova LP ou alterar código relevante, mantenha seu guia, sourceTree, sourceCommit e índice atualizados. O guia fica fora de sites-completos para não alterar data de atualização do site por edição documental.

## Limites
Análise estática, não testes de navegador. Renascença possui bundle compilado; alguns arquivos acumulam versões; priorize imports ativos e seletores finais. Não foram reproduzidas copies completas, dados privados ou integrações. Não copie código de templates restritos sem licença.

## V2 — Decomposição visual e mapa de produção
Os guias anteriores incluem uma matriz por seção: slots, quantidade de masters, referências de arquivos, dimensões declaradas quando disponíveis, variantes responsivas, camadas/pares, direção de produção e dependências. A matriz distingue medidas declaradas, arquivos existentes e recomendações, e sinaliza lacunas (ex.: variantes mobile HD e thumbs do Trier referenciadas mas ausentes na árvore). Use [ASSETS.md](../../skills/tf-web-builder/templates/ASSETS.md) como modelo no novo projeto. Análise estática, não medição binária de todas as mídias nem validação visual.

## Modelagem por briefing
Quando uma LP for escolhida como base de outro negócio, use o [modelo de modelagem](../../skills/tf-web-builder/templates/modelagem-lp.md) e o fluxo 3.1 da skill. Os guias descrevem a função narrativa de cada seção: converta essa função em copy nova ou ajustada ao briefing antes de calcular os assets faltantes. Compare os recursos existentes com as exigências dos efeitos e preserve apenas os elementos compatíveis.

## Estudos de componentes e seções
- [mario-particulas](mario-particulas.md) — máscara vetorial sobre WebP, articulação pela mandíbula e distribuição progressiva no volume.
- [stitch-particulas](stitch-particulas.md) — imagem frontal com volume 2.5D, cabeça móvel, contorno reforçado, módulos e testes para adaptar a outras silhuetas.
- [avatar-particulas](../../secoes/hero/avatar-particulas/ENGENHARIA-REVERSA.md) — hero WebGL, formato de pontos, interação, produção de assets e morphing proposto. Runtime original preservado; technicalStudy no catálogo.

- [Love in code](love-letter-ascii.md) — máquina de estados, envelope ASCII procedural e florescimento 3D.

- [Girassol em ASCII](love-letter-sunflower.md): carta em camadas e geometria floral nova.
