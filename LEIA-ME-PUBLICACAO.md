# OUZE V29 — lp02

Copie somente a pasta lp02/ para a raiz pública do site do cliente, preservando as demais páginas. HTML estático, sem npm/build. Base: V26, com SVG de WhatsApp reaproveitado da Fastnet, único link wa.me, WebP e GSAP locais.

V27: giro SVG 360° sincronizado ao scroll, sticky em retrato a partir de 480px de altura, gesto horizontal com touch-action:pan-y, limite de aproximadamente 30 atualizações/s no mobile, geometria estável, desenho vetorial com finalização automática de 1,95s, faixa neon e demais efeitos preservados. Sem loop 3D ocioso. Respeita reduced motion. Testes simulados em 360×600, 393×852, 768×1024, 667×375 e 1440×900; testes de desenho e faixa aprovados. Não é medição de FPS ou validação visual em navegador real.

Antes de tráfego: formulário continua demonstrativo e não transmite leads; WhatsApp flutuante permanece operacional como link. Confirmar envio, domínio definitivo/canonical/OG, política de privacidade, autorização de fotos, métricas comerciais e tags de rastreamento. Executar PSI mobile e desktop no domínio final. Nenhuma pontuação medida nesta entrega. A prévia da biblioteca permanece noindex; a cópia para o cliente usa index,follow.

V28: indicadores de movimentação com SVG chevron da biblioteca TFBuilder, sem fundo circular; navegação do portfólio, áreas de toque e demais efeitos preservados. Prévia e entrega compartilham o runtime, exceto robots da página. Conferência visual em navegador e PSI real permanecem pendentes.

## Rota interna /lp02/
Copie a pasta lp02 inteira para a raiz pública do site (ou para a pasta de publicação configurada, por exemplo docs/). Não copie o index.html da LP para a raiz. O Vercel do cliente usa cleanUrls: true e trailingSlash: false. V29 corrige todos os caminhos HTML de assets, CSS e JS para /lp02/ e os dois prefixos de imagens dinâmicas no JavaScript. Ambos os formatos de URL resolvem os recursos para /lp02/..., sem alteração do vercel.json, âncoras internas ou página principal. A validação do código foi concluída; o deploy do cliente deve ser testado após a substituição.


## Correção V29
Se a V28 já estiver publicada, basta substituir lp02/index.html e adicionar lp02/js/site-v29.js. O antigo site-v27.js pode ser excluído depois. O pacote completo contém somente a versão nova. Não substitua o vercel.json nem o index.html da raiz.


## V30
Atualiza os 11 CTAs para o modelo Pill STEL Energia. Mantém a correção de caminhos da V29 (/lp02/ absoluto), sem modificar o vercel.json do cliente. Substituir a pasta lp02 completa ou atualizar index.html e adicionar css/site-v30.min.css se a V29 já estiver instalada. Formulário ainda demonstrativo.

## V31 — CTA tipografia e cabeçalho mobile
CTA de orçamento do cabeçalho oculto até 900px, mantendo modo dia/noite, menu hambúrguer e link de orçamento no menu móvel. CTAs STEL com caixa alta, peso 800, 16px desktop, 15px mobile e 14px em telas até 380px; CTA compacto desktop 13px. Sem alterações de textos originais, links, JS ou assets. Validação estática de escopo; conferência visual pendente.

Caminhos absolutos /lp02/ preservados.
