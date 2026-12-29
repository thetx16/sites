# ASSETS — Ateliê Lume

| ID | Seção/slot | Referência | Prioridade | Masters | Desktop | Mobile | Formato/alpha | Enquadramento/área segura | Ação | Status | Dependência/fallback |
|---|---|---|---|---|---|---|---|---|---|---|---|
| volume-crepusculo | hero / volume arquitetônico | arquitetura-moura (função editorial); criação original | essencial | 1 | viewBox 1800×1220 | mesmo master, recorte responsivo por `object-position` | SVG opaco | texto no quadrante inferior esquerdo | implementar em SVG | integrado | fundo CSS |
| casa-entre-patios | projetos / estudo 01 | arquitetura-moura (galeria); criação original | essencial | 1 | viewBox 1500×1100 | mesmo master | SVG opaco | volume central, legenda fora da arte | implementar em SVG | integrado | cor de fundo CSS |
| casa-da-sombra | projetos / estudo 02 | criação original | essencial | 1 | viewBox 1200×1100 | mesmo master | SVG opaco | fachada central | implementar em SVG | integrado | cor de fundo CSS |
| casa-em-calma | projetos / estudo 03 | criação original | essencial | 1 | viewBox 1200×1100 | mesmo master | SVG opaco | interior central | implementar em SVG | integrado | cor de fundo CSS |
| desenho-casa | estudo / sobreposição técnica | ouze-2 (desenho/revelação); criação original | essencial | 1 | viewBox 1500×1100 | mesmo master | SVG com transparência | alinhamento com `casa-entre-patios.svg` | implementar em SVG | integrado | ilustração base preservada |
| marca | favicon e wordmark | criação original | opcional | 1 | viewBox 64×64 | mesmo master | SVG transparente | marca geométrica simples | implementar em SVG | integrado | texto HTML do wordmark |

## Validação

Todos os assets são vetores originais, locais, sem imagens de terceiros e sem conteúdo comercial factual. Proporção desktop/mobile é adaptada pelo layout; não há masters fotográficos nem variantes de imagem raster. O hero carrega com prioridade; imagens abaixo da dobra usam lazy loading. A revisão visual de recortes, peso da rede e fallback será registrada após teste no navegador.
