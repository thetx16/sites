# Referências TFBuilder aplicadas (adaptação própria)
- `triwailer` — hero em planos, fallback e gradiente de leitura; `sites-completos/triwailer/css/hero-3d.css` (consultado).
- `new-moblly` — produto isolado e tipografia de fundo; `sites-completos/new-moblly/index.html`, blob bdeed894a954dc2c3fe611456bfe34bbcd85f553.
- `renascenca-wifi` — mudança de atmosfera escura/clara/escura entre cenas; `sites-completos/renascenca-wifi/index.html`, blob 002c377d280b615047024655239ec0cf55feb524. Gradientes CSS fixos com iluminação vinculada ao scroll, não a implementação GSAP original.
- `cards-holofote` — radial gradients e máscara de borda, coordenadas compartilhadas, atualização limitada e fallback de toque; `efeitos/hover/cards-holofote/spotlight.css` + `spotlight.js`. Commit de origem indicado no catálogo: ea0d99120d0c014f670f6f7ac76ac61f73119364.
- `stel-energia` — revelação e deslocamento progressivos por scroll, com pausa fora de tela; `sites-completos/stel-energia/stel-motion-v10-10.js` (conceito adaptado, não código GSAP original).
- `new-moblly-cta` — brilho diagonal e deslocamento da seta no hover; `componentes/botoes/new-moblly-cta/button.css`.

Nenhum logo, webhook, rastreamento ou credencial comercial de terceiros foi importado. Todos os assets fotográficos são conceituais.

## V2 — transição cromática sincronizada
- `triwailer` — `sites-completos/triwailer/index.html`, blob `89861e69489c9d2d9904c30af96b9dd99d37f68b`, scripts `tw-immersive-motion-v8` e estilos `tw-desktop-canvas-v49`, `tw-mobile-scroll-v32`, `tw-mobile-performance-v30`. Adaptação a duas superfícies fixas #000/#fff, opacidade composta, geometria em cache, easing smoothstep, amortecimento independente de FPS de 65 ms no desktop, scroll nativo e altura estável no mobile, contraste com histerese e parada em repouso/aba oculta. Sem dependência GSAP porque esta LP usa scroll nativo. Mantidas as faixas como espaçamento transparente e bordas fotográficas com máscaras estáticas. Fallback estático com movimento reduzido ou sem JS.

## V3 — Black editorial e entradas de cards
- Removida a transição cromática V2 por solicitação; fundo grafite contínuo, catálogo escuro e identidade vermelha preservada.
- `triwailer`: `tw-safe-reveals-v11`, blob `89861e69489c9d2d9904c30af96b9dd99d37f68b`. Reuso de divisão em palavras/caracteres, visibilidade sem reflow, cursor que acompanha scroll, curva original mobileProgress aplicada também a desktop para retrocesso real. Preserva HTML e texto acessível, hero/CTAs sem atraso.
- `stel-energia`: `stel-motion-v10-10.js`, blob `489ada563b37abb0d0230c77ccc45d373e346f2c`. Entrada progressiva adaptada para opacity/translate, IO e stagger limitado, sem blur/GSAP adicional.
- `cards-holofote` mantido nos benefícios; sem nova grade animada ou efeitos pesados. Atualização de timeline/parallax fotográfico somente quando scroll/viewport muda.
