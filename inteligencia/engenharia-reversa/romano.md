# Romano — V3 demonstrativa

- ID: romano
- Referência de modelagem: fastnet (árvore 2ddae4a4023de66635d358665eb6c7988fb167ec).
- Árvore analisada: a96de9299aa98eb61636d3776cfa9007806b9b75
- Commit de origem: d73c3e8274e1dee6113b87643497f177f60e720e
- Prévia: /sites-completos/romano/
- Perfil: dinâmico leve, HTML/CSS/JS nativos.

## Estrutura e implementação
index.html, css/site.css, js/site.js, obrigado/index.html. Header sticky, hero panorâmica com picture responsivo, formulário abaixo da hero, benefícios com fotografia e cards, timeline de cinco etapas, três cards de tratamentos, diferenciais, especialista/estrutura, avaliações (material real pendente), FAQ com coluna sticky em desktop e details nativo animado, conversão final e obrigado. Alternância cromática e CTA com brilho; fundos estáticos. Scroll progress via requestAnimationFrame, reveal via IntersectionObserver/Web Animations, fallback visível e prefers-reduced-motion. Menu com aria-expanded, Escape e seção ativa. Dois formulários demonstrativos com máscara e validação, sem envio de dados; navegam para rota relativa obrigado/. Não reutilizar dados de contato ou ativos institucionais sem autorização.

## Mapa V2 — assets
Medidas reais verificadas no pacote aprovado. Imagens ilustrativas não são prova clínica.

| Slot | Arquivo | Dimensão | Variante / comportamento |
|---|---|---|---|
| Hero desktop | hero.webp | 1672×941 | master panorâmico; prioridade alta |
| Hero mobile | hero-mobile.webp | 800×818 | derivado, picture até 700px |
| Benefícios | beneficios.webp | 1120×840 | foto ilustrativa, lazy |
| Tratamentos | implante-unitario.webp, implantes-multiplos.webp, reabilitacao.webp | 800×600 cada | três ilustrações didáticas; lazy |
| Especialista | retrato.webp | 922×900 | retrato institucional, autorização/revisão pendente para campanha |
| Marca | logo.webp | 231×99 | reutilizado no header, footer e obrigado |
| Tipografia | palanquin-bold.woff2, open-sans.woff2 | — | fontes locais e font-display swap |
| Avaliações e estrutura | material real pendente | — | não gerar prova social nem fotos de clínica fictícias |

## Validação e limites
Hashes dos 14 arquivos runtime conferidos com pacote aprovado. Prévia local anterior validada via Chromium em 320/390/768/1024/1440px; não equivale a teste de produção. Noindex e formulários demonstrativos. Antes de campanha: avaliação clínica das imagens, material real, localização, política de privacidade, endpoint/CRM, teste de envio autorizado e PageSpeed. Não registrar resultados fictícios.

## V3.1
Dobra de contato: endereço, link tel e link externo de localização carregado somente mediante clique. Horário não inserido devido à divergência entre materiais. Sem alterações no formulário demonstrativo.

## V4 — encerramento front-end
Galeria externa sob demanda com tratamento de erro, nota pública com data de consulta, privacidade em rota independente (rascunho), localização. Sem coleta ou automação por decisão do solicitante. Escopo de desenvolvimento aprovado; não equivale a lançamento de campanha. A tag de construção foi removida. Noindex e formulários demonstrativos mantidos.

## V4.1 — Correção de estabilidade visual
Hero estática desde a primeira renderização, reveal por deslocamento sem opacidade após primeira rolagem, font-display optional com preload, fundo de carregamento e versão de cache CSS/JS. Validação visual em navegador ainda necessária; não foram medidos CLS ou LCP.

## V4.2 — Acervo institucional
Hero com fotografia vertical da equipe enquadrada à direita no desktop e no topo no mobile, retrato profissional e galeria de recepção e fachada. Quatro JPEGs locais, preload de hero e lazy loading nas demais; sem conteúdo de casos clínicos. Mantida a correção de entrada estável. Copy preservada.

## V4.3
Hero original desktop/mobile restaurada. Fotografias institucionais do Drive nos cards, sem atribuir resultados clínicos. Copy preservada. Casos clínicos dependem de autorização do responsável técnico.

## V4.4–V4.5
Restauradas as ilustrações didáticas correspondentes aos três tratamentos; substituída a fotografia ilustrativa de benefícios por beneficios-v45.webp (1440 × 732, 146340 bytes), com recorte CSS 4:3 e lazy loading. Hero original, restante do layout e copy preservados.

## V4.12 — Revisão de imagens e conversão
Ilustrações didáticas de implante unitário e múltiplo em WebP 1120×840. Comparação clínica com extensão lateral determinística (1200×900, lossless), pixels centrais preservados na resolução final; não reconstruir dentes ou rostos de pacientes. Retrato original com cover quadrado e object-position top. Chevrons SVG nos CTAs; links externos limitados ao WhatsApp; cinco trechos de avaliações do acervo sem link externo. Revisão clínica e autorização documental permanecem não verificadas.
