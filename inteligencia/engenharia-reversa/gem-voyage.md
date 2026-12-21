# GEM Voyage — V01 demonstrativa

- ID: gem-voyage
- Árvore: 13922201e0d2819f904fd3ef52d10fa64ab7f853
- Commit do código: 4d43d6cacca492ad19e2cc62362fec6dcecf0120
- Prévia: /sites-completos/gem-voyage/
- Implementação própria, HTML/CSS/JS; planejamento consultou guias Serra Clara e Romano, sem copiar código de templates restritos.

## Layout e efeitos
Header sticky, hero fotográfica panorâmica com gradiente, barra de confiança sobreposta, benefícios, dez cards de serviços, quatro cards de experiências, três passos, sobre, formulário demonstrativo de três etapas, FAQ nativo, CTA final e rodapé. CTA pill com disco de seta, hover, reveal por IntersectionObserver no desktop, fallback e reduced-motion; desativado até 740 px. Mobile 20 px lateral, menu recolhível, grids adaptativos. Formulário não envia dados automaticamente; prepara e-mail após validação, WhatsApp pendente.

## Mapa de assets V2
| Slot | Arquivo | Medida real | Variante |
|---|---|---|---|
| Marca | assets/gem-logo-v2.svg | viewBox 8 3 305 155 | 23 paths e transparência; menu, Sobre e rodapé |
| Símbolo | assets/gem-mark-v2.svg | viewBox 127 10 74 62 | Diamante extraído da reconstrução; favicon e hero |
| Hero desktop | assets/hero-desktop-v1.webp | 1672×941 | Mesma fotografia e recorte; 158.476 bytes |
| Hero mobile | assets/hero-mobile-v1.webp | 960×540 | Mesma fotografia e enquadramento; 63.592 bytes |
| Favicon | assets/gem-mark-v2.svg | 74×62 viewBox | Diamante real da marca |
| Serviços | SVG inline | 24×24 viewBox | Ícones escaláveis |
| Brasil | assets/gem-01-brasil-rio.webp | 960×744 | Pão de Açúcar e Enseada de Botafogo; [foto de Robertobra, domínio público](https://commons.wikimedia.org/wiki/File:Botafogo_Rio_de_Janeiro.JPG); recorte e ajuste de cor |
| Internacional | assets/gem-02-internacional.webp | 960×744 | Paris, imagem ilustrativa, carga sob demanda |
| Viagens em família | assets/gem-03-familia.webp | 960×744 | Passeio em família, imagem ilustrativa, carga sob demanda |
| Viagens a negócios | assets/gem-04-negocios.webp | 960×744 | Terminal e viajante, imagem ilustrativa, carga sob demanda |
| CTA final | assets/gem-05-banner-final.webp | 1920×640 | Asa ao amanhecer, fundo exclusivo e recorte responsivo |

Os quatro cards preservam os textos e links originais. O degradê garante contraste na parte inferior dos cards e no centro do banner. As cinco imagens são decorativas e carregadas sob demanda; os quatro cards usam variantes WebP 400w, 640w e 960w com sizes conforme o grid. O master PNG permanece arquivado, não é baixado na página.

## Limites
Análise estática; não representa teste de navegador, confirmação de contato, PageSpeed ou envio real. Noindex, política demonstrativa. Aprovação final pendente.

## Otimização em 21/12/2026
Preload condicional por viewport, sem baixar as duas versões da hero; redução dos pesos externos de Poppins; cache de assets exclusivo das rotas GEM Voyage; script deferido e versões das folhas/scripts para invalidar cache. Preservado conteúdo, layout e comportamento aprovado. O PNG original (2.240.110 bytes) continua no repositório, mas não é requisitado pelo HTML/CSS. Redução do arquivo hero de 92,93% no desktop e 97,16% no mobile. Esses valores não correspondem a uma pontuação Lighthouse/PSI.

## Revisão de marca e abertura — 21/12/2026
Reconstrução manual vetorial do raster autorizado, com as cores e composição originais, contornos Bézier limpos e espaços negativos. Fonte original vetorial não disponível: contornos reconstruídos são uma aproximação. Master raster preservado sem uso em runtime. Cartão Sobre ajustado para centralização e fundo transparente; cabeçalho e rodapé usam a mesma marca; favicon e eyebrow usam o diamante. Referência técnica logo-light-trace adaptada por anatomia (23 peças reais, facetas e counters). O mapa temporal e os mecanismos de skip, sessionStorage, reduced-motion, watchdog e replay via ?intro=1 estão documentados em ASSETS.md. Render de SVG em 1200×610 e sintaxe validados; navegação e animação em navegador são validações separadas.
