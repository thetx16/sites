# New Moblly — LP imersiva — Engenharia reversa e implementação

- ID: `new-moblly`
- Fonte: [`sites-completos/new-moblly/`](https://github.com/thetx16/sites/tree/ae67e47805ee6c5a848a5f62afd22bd88b7761fa/sites-completos/new-moblly)
- [Prévia](https://sites-five-opal.vercel.app/sites-completos/new-moblly/)
- Commit analisado: `ae67e47805ee6c5a848a5f62afd22bd88b7761fa`
- Árvore da referência: `d470bfefeea9b50b91bbaf9b154982380762676b`
- Perfil: Imersivo
- Reutilizar para: Produto isolado flutuante, seletor de modelo/cor, portfólio filtrável, CTA animado e formulário.

Método: leitura estática do entry e arquivos de autoria/trechos de efeitos relevantes. Não implica teste visual, benchmark ou validação de integrações. A copy é decomposta por função e sequência, sem reproduzir textos comerciais integralmente. Exemplos de assets são caminhos de referência, não autorização de uso. Para adaptar, leia somente os seletores/módulos indicados; se a árvore do código mudou, revise o guia da parte afetada. Não execute scripts comerciais de origem durante análise.

## Layout e copy
index.html concentra CSS/JS inline, Montserrat e GSAP/ScrollTrigger 3.15 por CDN. Tokens: vermelho #D82C26, creme #F9EFE6, tinta #211F1F, container 1240px; superfícies quentes e tipografia forte. #inicio: hero com produto em destaque, sombra, título e segmentos de negócio, seletor; #modelos: catálogo de booths/cadeira; #projetos: portfólio de instalações e filtros; #avaliacoes: prova; #orcamento: conversão; footer, diálogo de foto; formulario/index.html e obrigado/index.html separados. Copy de adequação ao estabelecimento → modelo → aplicação real → confiança → orçamento. O HTML atual ainda usa “sofás” em alguns títulos: adaptar terminologia à marca e à copy nova, não tomar texto atual como preferência universal.

## Mapa técnico
- .product/.product-motion/.product-shadow/.booth-stack/.booth-source; animações booth-float, shadow-float, booth-arrival, card-arrival, text-wave-rise e picker-side-in; reduced-motion. Overlay de intro SVG com #nm-intro-canvas/#nm-intro-mask e bloqueio temporário de hero; ler script inline correspondente.
- Seletor de produto e cor: funções redUpholsteryMask, chairSeatMask, prepareMask, variant, draw, choose e sync; usa imagens isoladas e máscaras para preservar material, não engine 3D da hero. assets/booth-models.js, chair-v21.js, portfolio-v27.js existem; verificar consumo efetivo antes de importar conjuntos grandes.
- .hero-quote-cta: brilho diagonal, borda, seta e ícone desenhado (quote-cta-sweep, quote-border-flow, quote-write-line); preferir componente isolado new-moblly-cta.
- #projetos: .lp-gallery, data-filter, #lp-gallery-count, data-gallery-step, createEngine/renderNative e fallbackNav; diálogo .nm-photo-dialog com zoom, navegação e controles. Reveal por data-lp-reveal, .nm-scroll-reveal e ondas de palavras; atenção a patches CSS e handlers inline em ordem.
- formulario/index.html: phoneMask, render, change, payload, submit, transições de etapas; integração precisa ser substituída. Entry referencia NPS externo: não incluir por padrão.

## Assets e aplicação
assets/models-v30/canelado.webp e demais modelos coerentes em escala, ângulo, luz e fundo/transparência; máscaras por estofamento/assento; imagens portfolio-hq/*.webp de ambientes autorizados; logo e fotos CTA. Para novo produto, separar imagem, sombra e máscara, não recolorir áreas neutras sem validar. Construir catálogo e filtros nativos primeiro, adicionar produto flutuante e transições; testar toque, modal, zoom, navegação reversa e payload sem envio real. Reescrever caminhos absolutos /sites-completos/new-moblly/ no projeto de destino; não importar integrações ativas.

## Checklist antes de entrega
- Conferir conteúdo e dados do cliente, direitos de assets, destinos de CTA e licenças.
- Abrir apenas arquivos de implementação relevantes, adaptar tokens/seletores, evitar bibliotecas duplicadas.
- Conferir desktop/mobile, altura curta, teclado, reduced-motion, fallback sem JS e console quando aplicável; não declarar teste não realizado.
- Registrar IDs e caminhos usados no projeto de destino e, após entrega efetiva, no registro de inteligência.

## Mapa de decomposição visual e produção de assets — V2

Quantidade = slots/masters da referência, não necessariamente novas gerações. Dimensões são declaradas no HTML, não medidas binárias; w indica largura de variante. Sugestões de novos recortes não são medidas originais. Inventário não confirma carregamento em navegador. Arquivos com mesmo master devem ser derivados, não gerados novamente.

| Seção/slot | Quantidade/tipo | Origem e dimensões declaradas | Direção de produção desktop/mobile |
|---|---|---|---|
| #inicio / #modelos | 5 masters de produto, hero reutiliza um | assets/models-v30/canelado.webp (HTML 1400×933), capitone, liso, horizontal, cadeira | Recorte alpha, escala, ângulo e luz consistentes; máscaras de estofamento/assento; não gerar cada cor separadamente sem necessidade. Mobile adapta produto por CSS, sem banner dedicado identificado. |
| #projetos | 11 fotos | portfolio-hq/ragazzo,tendal,la-brasa,ventana,super-pizza,restaurante,sorveteria,acaiteria,sodie,doceria,cafeteria.webp; HTML 1600×1600 | Fotos reais, classificação por segmento; master HQ para zoom. |
| #avaliacoes | Texto/ícones | HTML | Provas autorizadas, sem avaliações fictícias. |
| #orcamento | 1 foto | portfolio-hq/cta.webp 1000×690 | Contexto de uso horizontal. |
| Header, footer, formulário, obrigado | Logo e marca | logo-vetorial.svg 2434×1556; conferir subpáginas | Solicitar identidade; imagens adicionais somente se houver slot ativo. |

### Aplicação guiada
Cruzar somente as seções escolhidas com material já entregue. Solicitar primeiro identidade, dados comerciais e fotos reais/autorizadas. Gerar ilustração apenas se apropriado; aprovar master antes de derivar camadas, pares, mobile, thumbs e posters. Definir área livre de texto, enquadramento, alpha, formatos, peso e fallback. Registrar no ASSETS.md do projeto: slot, prioridade, quantidade, dimensões desktop/mobile, formato/alpha, ação solicitar/gerar/derivar/reutilizar/CSS, status, dependência e fallback. Validar dimensões reais, existência, direitos, decode e alinhamento antes de entregar; não marcar produzido sem arquivo.
