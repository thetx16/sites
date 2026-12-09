# Renascença com Wi-Fi — Engenharia reversa e implementação

- ID: `renascenca-wifi`
- Fonte: [`sites-completos/renascenca-wifi/`](https://github.com/thetx16/sites/tree/ae67e47805ee6c5a848a5f62afd22bd88b7761fa/sites-completos/renascenca-wifi)
- [Prévia](https://sites-five-opal.vercel.app/sites-completos/renascenca-wifi/)
- Commit analisado: `ae67e47805ee6c5a848a5f62afd22bd88b7761fa`
- Árvore da referência: `a5c2a8711819ed51c18b332b7e9a440267b5d1fd`
- Perfil: Imersivo editorial
- Reutilizar para: Scrollytelling em oito cenas, HUD narrativo, pin/scrub, temas e contraste histórico/contemporâneo.

Método: leitura estática do entry e arquivos de autoria/trechos de efeitos relevantes. Não implica teste visual, benchmark ou validação de integrações. A copy é decomposta por função e sequência, sem reproduzir textos comerciais integralmente. Exemplos de assets são caminhos de referência, não autorização de uso. Para adaptar, leia somente os seletores/módulos indicados; se a árvore do código mudou, revise o guia da parte afetada. Não execute scripts comerciais de origem durante análise.

## Layout e copy
index.html contém cenas semânticas; bundle assets/index-CslQBvFu.js e assets/style-B8uPC7Rc.css. Italiana, Manrope Variable, JetBrains Mono Variable, Pinyon Script. Noite #0f0d0b, pergaminho #efe5d3, vermelho #b41d0c, ouro #d2ad66; largura 1360px, gutters 20–64px. HUD com local, ano, sinal e cena. Oito seções: #abertura (pergunta contrafactual) → #florenca (patrocínio/Medici) → #leonardo (currículo e invenções) → #venus (influencer) → #monalisa (trabalho não entregue) → #michelangelo (desabafo) → #atenas (coworking) → #final (síntese e créditos). Narrativa por metáforas e arte, não funil de oferta. Cada cena tem data-cena, data-local, data-ano, data-sinal, data-tema.

## Efeitos e mapa de reconstrução
- Bundle contém GSAP, ScrollTrigger, SplitText, Lenis e módulos por cena; CSS lista keyframes ab-carregando-fim, fl-cursor/fl-halo, le-brilho, ve-pulo, ml-pulso, mi-pisca, at-rec e outros. Não importar o bundle inteiro como efeito isolado.
- Trecho final do bundle: módulo Ou monitora meio da viewport, resolve data-tema/data-tema-zona, muda html.dataset.tema/meta theme-color e dispara tema:mudou/cena:mudou; CSS tokens --fundo, --tinta, --acento definem a atmosfera. Du usa ResizeObserver e refresh com debounce.
- Cenas finais têm ScrollTrigger pin/scrub .6, timeline com estados de sinal, máscara/nitidez e fallback alternativo por media query; há 26 ocorrências de scrub no bundle, não equivalem a 26 efeitos independentes. Breakpoints 760, 640, 1024 e altura 600.
- Se precisar de transição cromática suave específica, consultar CSS de [data-tema] e zona alvo; não atribuir ao projeto o mecanismo canvas de Trier Wailer. Para reimplementar scrollytelling, criar cenas em fluxo, tokens de tema, HUD por IO/scroll, depois timelines isoladas e cleanup por media query.

## Assets
Imagens de obras e variações contemporâneas: adao-1600, florenca-1470, leonardo-codice, venus-1486/2026, monalisa-1503, soneto-1509, atenas-2400, anjos-2026 (nomes com hashes no assets/). Preservar créditos e direitos; escolher imagens autorizadas. Criar pares com mesmo enquadramento se houver transformação visual. Testar pin em tela baixa, rolagem inversa, fallback de fontes e reduced-motion.
Limitação: fonte de autoria não separada no acervo; análise baseada em HTML, CSS e trechos/indicadores do bundle compilado. Para portabilidade exata de uma cena, localizar seus seletores no bundle e reconstruir/testar separadamente.

## Checklist antes de entrega
- Conferir conteúdo e dados do cliente, direitos de assets, destinos de CTA e licenças.
- Abrir apenas arquivos de implementação relevantes, adaptar tokens/seletores, evitar bibliotecas duplicadas.
- Conferir desktop/mobile, altura curta, teclado, reduced-motion, fallback sem JS e console quando aplicável; não declarar teste não realizado.
- Registrar IDs e caminhos usados no projeto de destino e, após entrega efetiva, no registro de inteligência.

## Mapa de decomposição visual e produção de assets — V2

Quantidade = slots/masters da referência, não necessariamente novas gerações. Dimensões são declaradas no HTML, não medidas binárias; w indica largura de variante. Sugestões de novos recortes não são medidas originais. Inventário não confirma carregamento em navegador. Arquivos com mesmo master devem ser derivados, não gerados novamente.

| Seção/slot | Quantidade/tipo | Origem e dimensões declaradas | Direção de produção desktop/mobile |
|---|---|---|---|
| #abertura | 1 panorama | adao, HTML 3524×1599; variantes 480–3200w | Margem para zoom/pan; não confundir atributo com resolução real. |
| #florenca | 1 panorama | florenca-1470 2000×865; 480–2000w | Espaço para pins. |
| #leonardo | 5 famílias | capa 2934×734, rosto 1024×1024, codice 3047×4214, maquina-voadora 1122×604, vitruviano 2122×2960 | Banner largo, retrato, documento vertical e detalhes legíveis em zoom. |
| #venus | 1 par | venus-1486 3840×2412, venus-2026 2752×1536; variantes até 3200/2752w | Alinhar composição para transição; direitos e créditos. |
| #monalisa | Retrato + variante disponível | monalisa-1503 1696×2528; monalisa-2026 existe, verificar uso ativo | Retrato vertical, recorte compatível. |
| #michelangelo | 1 documento | soneto-1509 1018×1400 | Legível em zoom. |
| #atenas | 1 panorama | atenas 3820×2964 declarado, source ≥1024px 3200w, fallback 2400w | Enquadramento para pin e pan. |
| #final | 1 imagem | anjos-2026 2752×1536; variantes 480–2752w | Horizontal, créditos em HTML. |
| HUD | Ícones/tipografia/dados | CSS/SVG/HTML | Não rasterizar interface. |

### Aplicação guiada
Cruzar somente as seções escolhidas com material já entregue. Solicitar primeiro identidade, dados comerciais e fotos reais/autorizadas. Gerar ilustração apenas se apropriado; aprovar master antes de derivar camadas, pares, mobile, thumbs e posters. Definir área livre de texto, enquadramento, alpha, formatos, peso e fallback. Registrar no ASSETS.md do projeto: slot, prioridade, quantidade, dimensões desktop/mobile, formato/alpha, ação solicitar/gerar/derivar/reutilizar/CSS, status, dependência e fallback. Validar dimensões reais, existência, direitos, decode e alinhamento antes de entregar; não marcar produzido sem arquivo.
