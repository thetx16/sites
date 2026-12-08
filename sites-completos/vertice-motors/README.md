# Vértice Motors — V1
Landing page estática demonstrativa. Sem estoque, preço, ano ou motorização reais. Imagens geradas para o conceito.

## Executar
Extraia o ZIP e abra index.html, ou use um servidor estático na pasta (ex.: `python -m http.server 8000`). Para Vercel, importe a pasta em um repositório e selecione Other, sem comando de build; saída raiz. Não há dependências obrigatórias de build.

## WhatsApp
Edite `js/config.js` com um número comercial autorizado no formato 55 + DDD + telefone (apenas dígitos). Sem configuração, os botões exibem um diálogo de demonstração com mensagem específica de cada veículo. Não envia leads reais. A URL wa.me é montada apenas quando o número estiver preenchido corretamente.

## Identidade e SEO
As imagens WebP mantêm resolução nativa ou são reduzidas/reenquadradas, não ampliadas. Logo vetorial, favicon, meta title/description e Open Graph. A página está marcada noindex por ser fictícia. Antes de uma publicação comercial, revise o estoque, textos, número, direito de uso das imagens, remova noindex quando pertinente e configure URLs absolutas para canonical/OG.

## Efeitos
Hero multicamadas somente em desktop com ponteiro preciso; poster aprovado como fallback e mobile dedicado. Transições de cor por gradiente, iluminação sincronizada com a rolagem; parallax e spotlight via JavaScript nativo com requestAnimationFrame e IntersectionObserver. Não carrega GSAP nesta versão, para reduzir dependências. Barlow Condensed e Manrope são solicitadas via Google Fonts, com fallbacks locais; a versão é funcional offline sem elas. Animações reduzidas com prefers-reduced-motion.

## Validação
TESTES.json registra testes em Chromium headless em quatro viewports usando cópia de teste com recursos locais incorporados porque a navegação para o servidor local foi bloqueada pelo ambiente. Verificados menu móvel, ausência de overflow, diálogo e mensagens de interesse, fallback reduced-motion e console JS. Não foram realizados Lighthouse, testes em dispositivos reais, carregamento de fontes externas ou envio de WhatsApp real. O servidor local respondeu HTTP 200 via curl. Deploy público não confirmado.
