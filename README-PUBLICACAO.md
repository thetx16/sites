# Romano — entrega técnica V5.0
Base V4.22: 4b784cc6a41698b26bf2423becab29af98ec0444. Site estático, sem WordPress nem comando de build. Extraia na pasta desejada; em Vercel, framework Other. Em Apache, .htaccess opcional conforme módulos. Não sobrescreva arquivos de outro site sem revisar conflitos.

## Antes de publicar
1. Defina o domínio HTTPS final. Na pasta extraída execute: node configurar-dominio.mjs https://SEU-DOMINIO/ (substitua pela URL real, incluindo subpasta se houver). Gera canonical, OG URL/imagem, sitemap.xml absoluto e robots.txt com sitemap. Não use a biblioteca como canonical. Se a LP estiver em subpasta, acrescente a linha Sitemap ao robots.txt da raiz. Não é necessário publicar este README nem o script depois de configurar.
2. O formulário permanece demonstrativo conforme decisão anterior: valida e redireciona para obrigado, sem envio de dados/lead. CTA WhatsApp permanece ativo. Não divulgue a confirmação como recepção real de lead. Política de privacidade em rascunho; aprovar com cliente, confirmar razão social/CNPJ/canal de privacidade e autorização das imagens clínicas/depoimentos antes de campanha comercial.
3. Publique somente arquivos desta entrega. Confira HTTPS, HTTP 200, cache e compressão no servidor final.
4. Verifique domínio no Google Search Console, envie sitemap e solicite indexação. Confirme NAP no Perfil da Empresa. SEO/GEO não garante indexação nem citações de IA.
5. Rode PageSpeed Insights mobile/desktop no domínio definitivo: metas LCP <= 2,5 s; INP <= 200 ms; CLS <= 0,1 (percentil 75 em dados reais). Nenhuma nota oficial foi medida nesta exportação.

## Otimizações
HTML rastreável, title/description local, OG/Twitter, JSON-LD Dentist/WebPage/Person, hierarquia semântica, index/follow na LP e noindex nas auxiliares; fontes locais, preload responsivo do banner, prioridade alta no hero, lazy loading e prioridade baixa abaixo da dobra, dimensões declaradas, CSS compacto, JS defer, cache e compressão configuráveis. Assets históricos e integrações inativas excluídos. Fotografias aprovadas preservadas byte a byte; sem nova IA, analytics, automação ou cobrança. Validação estática de links, IDs, H1 e inventário de arquivos; testes de navegador e PSI final não realizados nesta exportação.
