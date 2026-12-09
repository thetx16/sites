# Fastnet — Internet Fibra — Engenharia reversa e implementação

- ID: `fastnet`
- Fonte: [`sites-completos/fastnet/`](https://github.com/thetx16/sites/tree/ae67e47805ee6c5a848a5f62afd22bd88b7761fa/sites-completos/fastnet)
- [Prévia](https://sites-five-opal.vercel.app/sites-completos/fastnet/)
- Commit analisado: `ae67e47805ee6c5a848a5f62afd22bd88b7761fa`
- Árvore da referência: `2ddae4a4023de66635d358665eb6c7988fb167ec`
- Perfil: Dinâmico
- Reutilizar para: LP comercial focada em planos, faixa de cobertura, benefícios e FAQ pinado.

Método: leitura estática do entry e arquivos de autoria/trechos de efeitos relevantes. Não implica teste visual, benchmark ou validação de integrações. A copy é decomposta por função e sequência, sem reproduzir textos comerciais integralmente. Exemplos de assets são caminhos de referência, não autorização de uso. Para adaptar, leia somente os seletores/módulos indicados; se a árvore do código mudou, revise o guia da parte afetada. Não execute scripts comerciais de origem durante análise.

## Layout e narrativa
index.html, css/site.css, js/site.js. Plus Jakarta Sans; azul #0E5AE8, vermelho #D50B0C, navy #07163c, fundo claro #f5f8ff. Header desktop/mobile; hero fotográfica com problema cotidiano e solução, CTA principal/secundário e prova; #planos (oferta comparável) → .connection-band (cobertura) → #streaming (benefício contextual) → #beneficios (quatro contextos: filmes, jogos, trabalho, família) → #diferenciais (features) → #duvidas → .final-section → footer. Converte dor em escolha de plano, prova de adequação e redução de objeções. Não reaproveitar velocidades, preços ou promoções sem confirmação.

## Implementação dos efeitos
Entry carrega GSAP 3.13, ScrollTrigger e ScrollSmoother por CDN; js/site.js: configureSmoother/mountFaqPin, desktop min 901px; ScrollSmoother apenas desktop e movimento permitido, FAQ pin desmontado junto com smoother. Fundos estáticos (não parallax fixo). heroTimeline e revealGroup organizam entradas; fallback Web Animations/IntersectionObserver se GSAP ausente. updateScrollState agrupado por RAF; menu hidden/aria e acordeão animado por details. CSS breakpoints 1140/900/600/300, hero desktop/mobile e keyframe whatsapp-breathe. reduced-motion mantém leitura sem depender das animações.

## Assets e reuso
assets/fastnet-hero.webp e fastnet-hero-mobile.webp são composições específicas; streaming-familia.webp, fastnet-conexao-3d.webp (imagem, não engine 3D) e logo. Criar fotos para hero e contexto de uso, planos com dados reais e cartões de benefícios. Reusar hierarquia e sequência, depois importar somente os grupos de animação pertinentes. Desativar pin em telas pequenas, validar anchors, FAQ e mudanças de altura. A cópia do catálogo desativa links comerciais/rastreadores; não reativar sem autorização.

## Checklist antes de entrega
- Conferir conteúdo e dados do cliente, direitos de assets, destinos de CTA e licenças.
- Abrir apenas arquivos de implementação relevantes, adaptar tokens/seletores, evitar bibliotecas duplicadas.
- Conferir desktop/mobile, altura curta, teclado, reduced-motion, fallback sem JS e console quando aplicável; não declarar teste não realizado.
- Registrar IDs e caminhos usados no projeto de destino e, após entrega efetiva, no registro de inteligência.

## Mapa de decomposição visual e produção de assets — V2

Quantidade = slots/masters da referência, não necessariamente novas gerações. Dimensões são declaradas no HTML, não medidas binárias; w indica largura de variante. Sugestões de novos recortes não são medidas originais. Inventário não confirma carregamento em navegador. Arquivos com mesmo master devem ser derivados, não gerados novamente.

| Seção/slot | Quantidade/tipo | Origem e dimensões declaradas | Direção de produção desktop/mobile |
|---|---|---|---|
| Header/rodapé | Logo e favicon | fastnet-logo-white.webp 640×139; fastsimbol.png | Logo autorizado, versão clara e símbolo. |
| Hero | 2 composições | fastnet-hero.webp 1672×941; fastnet-hero-mobile.webp ≤600px | Desktop 16:9; mobile reenquadrado, proporção a medir/definir (4:5 ou 9:16 como opção). Área livre de texto. |
| Planos/cobertura | Dados e ícones | HTML/CSS | Não rasterizar ofertas. |
| #streaming | 1 foto contextual | streaming-familia.webp 1585×1220 | Representar público. |
| #beneficios | 1 render ilustrativo | fastnet-conexao-3d.webp 1300×650 | 2:1, imagem 2D, não GLB. |
| Diferenciais, FAQ, CTA | Ícones e texto | HTML/CSS | Sem imagem obrigatória adicional. |

### Aplicação guiada
Cruzar somente as seções escolhidas com material já entregue. Solicitar primeiro identidade, dados comerciais e fotos reais/autorizadas. Gerar ilustração apenas se apropriado; aprovar master antes de derivar camadas, pares, mobile, thumbs e posters. Definir área livre de texto, enquadramento, alpha, formatos, peso e fallback. Registrar no ASSETS.md do projeto: slot, prioridade, quantidade, dimensões desktop/mobile, formato/alpha, ação solicitar/gerar/derivar/reutilizar/CSS, status, dependência e fallback. Validar dimensões reais, existência, direitos, decode e alinhamento antes de entregar; não marcar produzido sem arquivo.
