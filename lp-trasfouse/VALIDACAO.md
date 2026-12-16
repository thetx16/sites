# LP OUZE — lp-trasfouse — V23
Base: 0a972f829007f565a25a6bfae0928dd69e793136 (OUZE-2 V22). Diretório autônomo; copiar somente index.html, assets, css e js para /lp-trasfouse/ no site final. Não substituir raiz ou outras páginas.

## Implementado
- Title/description, Open Graph, Twitter Card, LocalBusiness/OfferCatalog em JSON-LD, pt-BR, hierarquia H1/H2/H3, favicon e alt existentes. Sem avaliações ou métricas inventadas no schema.
- Sem overlay de abertura que encobre a primeira pintura. Hero prioritária e variantes WebP mantidas; imagem do fechamento lazy. GSAP e demais interações preservadas. Apenas dependências do runtime; CSS/JS de versões antigas excluídos da nova cópia.
- Links locais nas quatro referências disponíveis, menu nomeado, foco visível, formulário sem JS desativado, CTA WhatsApp direto; sem integração nova ou transmissão de dados. Formulário ainda demonstrativo.
- Validação estática: sintaxe JS, JSON-LD parseável, referências locais, IDs únicos e âncoras válidas.

## Antes de publicar no domínio do cliente
- Confirmar domínio definitivo e inserir canonical absoluto da rota, atualizar og:url, og:image e twitter:image; substituir noindex,nofollow por index,follow se indexação desejada. Na prévia da biblioteca manter noindex. Incluir rota no sitemap do domínio final se indexável.
- Confirmar autorização de fotos e referências externas, indicadores comerciais, preço, promessas e endereço; fotos conceituais seguem identificadas.
- Integrar formulário a destino autorizado e testar envio real; configurar aviso/Política de Privacidade, consentimento quando aplicável e tags GTM/GA4/Pixel somente com IDs e regras aprovados. Sem cookies de analytics instalados nesta cópia.
- Executar PageSpeed Insights mobile/desktop no URL real. Metas (não resultados): LCP <=2,5 s, INP <=200 ms, CLS <=0,1. Testar FAQ, menu, 3D, desenho, scroll, formulário e responsividade em navegador. Nenhuma nota PSI ou dado CrUX medido nesta etapa.
- Links externos restantes (Mahindra Techmaq, Raphaelli, Curtlimp) precisam confirmação HTTP e autorização.

## Fontes de fotos V22
# Fotos dos serviços V22
Origem: pacote OUZE-IMAGENS-SERVICOS(1).zip enviado pelo usuário; FONTES-E-VALIDACAO.md aponta a galeria https://lp.ouzecv.com.br/#galeria, não o Instagram. Fotografias preservadas em WebP original (sem upscale). Autoria, datas e autorização comercial não comprovadas; confirmar antes de campanha. Totens: enquadramento aproximado de comunicação vertical; redes: apenas uma unidade Oral Sin, sem comprovação de padronização. Sinalização: externa, não sistema direcional interno. 

- fachada-acm-clinica-maranatha-640.webp — https://lp.ouzecv.com.br/assets/img/fachada-acm-clinica-maranatha-640.webp — Git blob e672528492f6b89e11b9a7b4c06e3f809795a65b
- letra-caixa-pompeia-640.webp — https://lp.ouzecv.com.br/assets/img/letra-caixa-pompeia-640.webp — Git blob 78e1bed39e45646c36bbb5816aca513985c26374
- fachada-acm-pompeia-noite-1280.webp — https://lp.ouzecv.com.br/assets/img/fachada-acm-pompeia-noite-1280.webp — Git blob 37e08b88463aa4ce30e10397f6c7d8d3ad83dfc9
- fachada-totem-oral-sin-640.webp — https://lp.ouzecv.com.br/assets/img/fachada-totem-oral-sin-640.webp — Git blob 64214c3201238b614a1d59947cf46d0097f6b9a8
- fachada-letra-caixa-vitrine-do-mar-640.webp — https://lp.ouzecv.com.br/assets/img/fachada-letra-caixa-vitrine-do-mar-640.webp — Git blob c95ba102aaa7d6d9fe0aa88695ff333c9b586acd


## V24 — imagens dos cards
Substituídas as seis imagens de baixa resolução pelas versões restauradas fornecidas pelo usuário (arquivos WebP do envio, não novas gerações). Redimensionamento proporcional para 1200×960, WebP qualidade 84, total 812010 bytes. Correspondência: acm = Maranatha; letra = Pompéia — detalhe; led = Pompéia — noturna; totens = Curtlimp; sinalizacao = Vitrine do Mar; franquias = Oral Sin. Curtlimp ilustra sinalização vertical; Oral Sin exemplifica uma unidade de rede, não várias unidades comprovadas. Raphaelli não usada porque há seis cards e sete fotos. Degradê inferior em CSS, alt, dimensões e lazy loading. Não alterados portfólio, hero, formulário, scripts, indexação ou versão da biblioteca. Integridade das imagens verificada por SHA. Conferência visual em navegador e PSI ainda pendentes; confirmar fidelidade das restaurações e autorização comercial.

## V25 — Holofote compartilhado nos serviços
Referência aplicada: `cards-holofote` (`efeitos/hover/cards-holofote/spotlight.css` e `spotlight.js`, consultados no commit 99d701fcd2a63b9dfd9e841fc6b2f6fe1ed4028d). Gradiente radial e contorno mascarado compartilhados entre cards vizinhos, em verde OUZE, movimento ambiente suave de 30fps. IntersectionObserver interrompe o loop fora da viewport, pausa em aba oculta, modo estático para toque e movimento reduzido. Exclui os seis cards do efeito individual anterior para não duplicar handlers. Fotos, textos, degradê de leitura, formulários, SEO e demais seções preservados. Sintaxe JS e escopo estático verificados. Conferência visual e PageSpeed pendentes.

## V27 — sincronização da entrega e mobile
# OUZE V27 — lp-trasfouse

Copie somente a pasta lp-trasfouse/ para a raiz pública do site do cliente, preservando as demais páginas. HTML estático, sem npm/build. Base: V26, com SVG de WhatsApp reaproveitado da Fastnet, único link wa.me, WebP e GSAP locais.

V27: giro SVG 360° sincronizado ao scroll, sticky em retrato a partir de 480px de altura, gesto horizontal com touch-action:pan-y, limite de aproximadamente 30 atualizações/s no mobile, geometria estável, desenho vetorial com finalização automática de 1,95s, faixa neon e demais efeitos preservados. Sem loop 3D ocioso. Respeita reduced motion. Testes simulados em 360×600, 393×852, 768×1024, 667×375 e 1440×900; testes de desenho e faixa aprovados. Não é medição de FPS ou validação visual em navegador real.

Antes de tráfego: formulário continua demonstrativo e não transmite leads; WhatsApp flutuante permanece operacional como link. Confirmar envio, domínio definitivo/canonical/OG, política de privacidade, autorização de fotos, métricas comerciais e tags de rastreamento. Executar PSI mobile e desktop no domínio final. Nenhuma pontuação medida nesta entrega. A prévia da biblioteca permanece noindex; a cópia para o cliente usa index,follow.

## V28 — indicadores de movimentação
Reutilizado o chevron SVG de biblioteca/biblioteca.js (função card, viewBox 115 110 282 292, commit 2b488d5990950e99e4f2eb61de4596fb12a6a88b), sem círculos nos guias e controles do portfólio; direção adaptada por rotação CSS. Hero, maquete, quatro capítulos e sete links de portfólio recebem o mesmo vetor. Mantidos aria-label, áreas de toque, estado disabled e lógica JavaScript. Revisão estática concluída; conferência visual pendente.

## V30 — CTA Pill STEL Energia
Reutilizado `stel-energia-pill` (componentes/botoes/stel-energia-pill/button.css e index.html, commit ef8068cfb1ff5cdda653df9389c05b778a7b3be0). Onze CTAs principais, inclusive continuar e enviar no formulário, adaptados com fundo verde OUZE, cápsula, disco escuro e seta diagonal SVG original rotacionando 45° no hover/foco/toque. Sem JS adicional, sem fonte externa; removido brilho duplicado nesses CTAs. Áreas de toque e larguras responsivas preservadas, reduced motion e estado disabled. WhatsApp, controles do carrossel, textos, links, assets e demais scripts preservados. Revisão estática concluída; validação visual pendente.

## V31 — CTA tipografia e cabeçalho mobile
CTA de orçamento do cabeçalho oculto até 900px, mantendo modo dia/noite, menu hambúrguer e link de orçamento no menu móvel. CTAs STEL com caixa alta, peso 800, 16px desktop, 15px mobile e 14px em telas até 380px; CTA compacto desktop 13px. Sem alterações de textos originais, links, JS ou assets. Validação estática de escopo; conferência visual pendente.

## V32 — revisão A/B pela copy de 27/11/2026
A: somente hero alterada, título, subtítulo, dois CTAs, linha de prova e faixa de segmentos conforme arquivo; foto noturna Pompéia existente no portfólio, tema Dia/Noite permanece sem trocar esta foto. Todo o HTML após hero preservado byte a byte. CSS apenas escopado na hero, preload ajustado. B: ordem das 13 seções do documento (menu + 12 seções), sem narrativa de quatro estados, sem preço mínimo fora do formulário, sem modo Dia/Noite ou WhatsApp flutuante; quatro cards de segmentos, desenho vetorial movido ao projeto 3D, comparador arrastável Maranatha com os arquivos originais de projeto 3D e obra entregue do repositório do cliente, sete obras com fotos do repositório do cliente, seis serviços com CTA, diferenciais, processo, três slots de depoimentos pendentes, formulário demonstrativo em duas etapas com unidades condicional, sete FAQs, fechamento e rodapé. Pendências editoriais explícitas; nenhuma prova ou garantia inventada. Não cria páginas por anúncio nesta revisão. B sem envio real, confirmação prevista registrada no template. Prévia noindex. Validação estática: JS parseável, IDs únicos, âncoras válidas, 12 sections; visual e PSI não medidos.

Recuperados cinco WebP originais de gefersongilas-debug/ouze, commit 9f99dbb74d1ff5013ca2445eeaefcb65e852ffd3, com hashes conferidos. O par Maranatha já constava do comparador na página principal do cliente; adaptação com range nativo. Autorização de uso comercial, confirmação de métricas, garantia, prazo, cobrança do 3D e depoimentos permanecem pendentes. Não houve modificação no repositório do cliente.

## V33 — restaurar banners originais nas duas variantes
Hero desktop hero-noite.webp e mobile hero-mobile.webp, enquadramento, degradê e legenda originais V31 restaurados. A retoma JS V27 original (alternância Dia/Noite com dia-mobile.webp e hero-dia.webp); B permanece sem seletor, conforme copy. Nova copy e restante de ambas as páginas preservados byte a byte. Preloads restaurados. CSS mantém apenas adaptações de tipografia e CTAs necessárias à nova copy, sem sobrepor geometria da imagem original. Conferência estática, sem render em navegador.

## V34 — somente versão A
Por solicitação do usuário, a variante B foi removida das rotas públicas e do build. A permanece exatamente como V33: banner original desktop/mobile, copy atualizada exclusivamente na hero, layout e conteúdo das demais seções preservados. Entrega incremental para o cliente contém apenas lp02/index.html e lp02/css/site-copy-a33.css; HTML fora da hero e da referência de CSS idêntico ao repositório do cliente, JS e imagens existentes preservados. Validação estática dos caminhos absolutos /lp02/; formulário demonstrativo permanece como antes.
