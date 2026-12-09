# OUZE V28 — lp02

Copie somente a pasta lp02/ para a raiz pública do site do cliente, preservando as demais páginas. HTML estático, sem npm/build. Base: V26, com SVG de WhatsApp reaproveitado da Fastnet, único link wa.me, WebP e GSAP locais.

V27: giro SVG 360° sincronizado ao scroll, sticky em retrato a partir de 480px de altura, gesto horizontal com touch-action:pan-y, limite de aproximadamente 30 atualizações/s no mobile, geometria estável, desenho vetorial com finalização automática de 1,95s, faixa neon e demais efeitos preservados. Sem loop 3D ocioso. Respeita reduced motion. Testes simulados em 360×600, 393×852, 768×1024, 667×375 e 1440×900; testes de desenho e faixa aprovados. Não é medição de FPS ou validação visual em navegador real.

Antes de tráfego: formulário continua demonstrativo e não transmite leads; WhatsApp flutuante permanece operacional como link. Confirmar envio, domínio definitivo/canonical/OG, política de privacidade, autorização de fotos, métricas comerciais e tags de rastreamento. Executar PSI mobile e desktop no domínio final. Nenhuma pontuação medida nesta entrega. A prévia da biblioteca permanece noindex; a cópia para o cliente usa index,follow.

V28: indicadores de movimentação com SVG chevron da biblioteca TFBuilder, sem fundo circular; navegação do portfólio, áreas de toque e demais efeitos preservados. Prévia e entrega compartilham o runtime, exceto robots da página. Conferência visual em navegador e PSI real permanecem pendentes.

## Rota interna /lp02/
Copie a pasta lp02 inteira para a raiz pública do site (ou para a pasta de publicação configurada, por exemplo docs/). Não copie o index.html da LP para a raiz. O servidor precisa servir lp02/index.html em /lp02/ e redirecionar /lp02 para /lp02/ caso necessário. Caminhos de assets, CSS e JS são relativos, compatíveis também com GitHub Pages de projeto. Não foi adicionada configuração global do servidor para não modificar o site existente. Verificados todos os caminhos locais e referências locais a imagens; os 27 arquivos de execução são idênticos ao pacote V28 original. Domínio e regras do servidor do cliente ainda não foram verificados. Três links de fotos do portfólio apontam para o site externo da OUZE, preservados.
