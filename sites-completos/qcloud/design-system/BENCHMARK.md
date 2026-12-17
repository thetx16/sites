# QCloud — benchmark e design system V1
Data: 17/12/2026. Fontes: arquivos ZIP de EVEO, Binario.cloud e Skyone fornecidos pelo usuário. EVEO e Binario também consultados online; Skyone online indisponível na consulta.

## Achados e adaptação
### EVEO
https://www.eveo.com.br/
- Hero com presença editorial, faixa de marcas e cards de portfólio com imagens específicas.
- Carrossel de soluções, narrativa sticky e alternância de superfícies.
- Webflow + GSAP/ScrollTrigger, Lenis e Swiper identificados no ZIP.
Adaptação: Cards de solução com imagens próprias, trilha de conteúdo e movimento seletivo.

### Binario.cloud
https://binario.cloud/
- Mega menu com categorias e descrições; prova social próxima da abertura.
- Comparação de modalidades em cards claros e escuros; plataforma como elemento central.
- WordPress/Elementor, abas, carrosséis e microinterações.
Adaptação: Navegação mais institucional, módulo de plataforma e comparação contextual.

### Skyone
https://www.skyone.solutions/
- Bento grid de soluções, abas de produtos e conteúdo visual em duas colunas.
- Cases e resultados em módulos próprios, área de recursos editorial.
- WordPress, GSAP e blocos personalizados identificados na captura.
Adaptação: Bento modular, abas com conteúdo contextual e cards de recursos/cases.

## Decisões
- Light-first como hipótese (70/20/10), comparável com híbrido e dark por controle funcional.
- Tokens originais QCloud, turquesa profundo derivado para acessibilidade. Exo 2 já hospedada; Arial no corpo.
- CSS e SVG originais, sem importar material dos concorrentes. HTML/CSS/JS sem biblioteca adicional.
- Componentes demonstrados: botões, iconografia, bento, abas, timeline, mega menu, FAQ, formulário imersivo local, reveal, microparallax e spotlight.
- Hero de comparação usa headline, descrição e diferenciais atuais extraídos do HTML da Home. Demais textos demonstrativos identificados; não são nova copy aprovada.
- Captura real do Portal existente reutilizada somente para demonstração funcional. Ilustrações SVG conceituais, não topologia real. Modelo WebGL original intocado.
- Rota isolada no build existente. Não alterar Home, internas, copy, assets ou estilos compartilhados.
- Validação: sintaxe JS e estrutura básica; renderização e testes manuais em navegador ainda pendentes.
