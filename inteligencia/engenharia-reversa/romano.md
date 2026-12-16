# Romano — V3 demonstrativa

- ID: romano
- Referência de modelagem: fastnet (árvore 2ddae4a4023de66635d358665eb6c7988fb167ec).
- Árvore analisada: c21a9d41bf623165baa8b2837ff128177f69d814
- Commit de origem: 63ffcd79614adc2d5360803544600481bd3fb929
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
