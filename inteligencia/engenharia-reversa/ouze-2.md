# OUZE-2 — Engenharia reversa e implementação

- ID: `ouze-2` — LP11, variação V2 (pacote V8), em construção.
- Fonte: `sites-completos/ouze-2/`
- Commit de origem: `b41b94d6c86a0630e31801a08707fbb8218a2ea0`
- Árvore: `9c256f5dec908027492d7ae2d345ac9d3a0ee8ea`
- Prévia: https://sites-five-opal.vercel.app/sites-completos/ouze-2/
- Referência estrutural: Fastnet. Efeitos selecionados: Trier Wailer, New Moblly CTA, Cards Holofote e OUZE.

## Arquitetura e movimento
HTML/CSS/JS nativo. Entrada index.html; runtime css/ouze.1939e6f1d2.css e js/ouze.b6dd97aee5.js. Hero responsiva, abertura SVG, zoom desktop, quatro capítulos reversíveis, faixa comercial, projeto técnico em estados, comparador, portfólio, serviços, diferenciais, processo, formulário, FAQ e fechamento. Modo dia/noite, scroll nativo, holofote por cursor, brilho CTA, progresso e reduced motion. Projeto técnico ilustrativo, não motor 3D. Formulário demonstrativo sem integração ativa. Noindex.

## Mapa de assets V2
| Slot | Arquivos locais | Direção de reutilização |
|---|---|---|
| Hero | hero-noite.webp, hero-dia.webp, hero-mobile.webp, dia-mobile.webp | Masters diurno/noturno e recortes mobile; preservar área de copy |
| Marca | logo-ouze.webp, logo-ouze-oficial.svg, favicon.svg | WebP na navegação; SVG na abertura e zoom |
| Capítulos | hero-dia.webp, hero-noite.webp, fachada-desbotada.webp, fachada-apagada.webp | Estados alinhados e reversíveis |
| Projeto técnico | estudo-tecnico.svg e imagens da fachada | Estudo esquemático ilustrativo |
| Comparador | estudo-tecnico.svg e hero-noite.webp | Par ilustrativo identificado, originais pendentes |
| Portfólio | Dados dos casos no HTML | Fotografias oficiais pendentes |
| Serviços | detalhe-acm.webp, detalhe-iluminacao.webp, detalhe-vidro.webp | WebP local |
| FAQ e processo | HTML/CSS/JS | Sem mídia obrigatória |

## Build e validação
Build copia index.html, assets, css e js para as rotas organizada e legada; preserva a OUZE original. Os 26 arquivos de runtime correspondem aos hashes do pacote V8. Testes locais em oito resoluções registrados na etapa anterior; métricas reais e dispositivos físicos não comprovados por este mapa. Não reutilizar contatos, dados comerciais ou integrações de outros clientes.
