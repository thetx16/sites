# Vértice Motors — Automotive Editorial — Engenharia reversa e implementação

- ID: `vertice-motors`
- Fonte: [`sites-completos/vertice-motors/`](https://github.com/thetx16/sites/tree/ae67e47805ee6c5a848a5f62afd22bd88b7761fa/sites-completos/vertice-motors)
- [Prévia](https://sites-five-opal.vercel.app/sites-completos/vertice-motors/)
- Commit analisado: `ae67e47805ee6c5a848a5f62afd22bd88b7761fa`
- Árvore da referência: `e9230420d6352d0a299130a1c918db442440c469`
- Perfil: Dinâmico/imersivo
- Reutilizar para: Hero multicamadas, catálogo automotivo escuro, digitação reversível e cards com holofote.

Método: leitura estática do entry e arquivos de autoria/trechos de efeitos relevantes. Não implica teste visual, benchmark ou validação de integrações. A copy é decomposta por função e sequência, sem reproduzir textos comerciais integralmente. Exemplos de assets são caminhos de referência, não autorização de uso. Para adaptar, leia somente os seletores/módulos indicados; se a árvore do código mudou, revise o guia da parte afetada. Não execute scripts comerciais de origem durante análise.

## Layout e copy
HTML/CSS/JS. Barlow Condensed + Manrope. #101012, painel #19191d, prata #bfc3c9, vermelho #e32435; max 1280px. Hero 690–900px com min 720px na regra-base, poster, planos e shade. Cabeçalho/nav; .hero (experiência ao dirigir) → .benefits (quatro razões) → #veiculos (quatro veículos, ficha e interesse) → #experiencia (imagem e detalhes de performance) → .journey (quatro passos) → #sobre → #contato → footer/dialog. Copy premium orientada a sensação, confiança, catálogo e contato. Projeto fictício; trocar alegações, veículos e destino de contato.

## Efeitos efetivamente ativos (V3)
index.html carrega css/style.css e css/black-motion.css; js/main.js e js/black-motion.js. css/scroll-color.css e js/scroll-color.js existem, mas não são importados pelo entry atual: a transição branco/preto V2 foi removida por decisão registrada em REFERENCIAS.md. Não reativar ao usar V3.
- js/main.js configureLayers(): poster fica até scene.webp e carro decodificarem; .layers-ready troca opacity; desktop ≥768 com mouse fino e motion permitido. Parallax com interpolação .075 e transformações de planos; visibilidade via IO, pedido de frame sob demanda. Fallback poster/mobile.
- Benefícios: radial gradients com holofote por coordenada compartilhada; timeline .journey usa --line e etapas .active por progresso do scroll.
- js/black-motion.js: registerText/paint/progress dividem texto em spans e alternam vm-unwritten reversivelmente sem reflow; vm-typed/vm-type-active; preserve semântica e acessibilidade. Cards: vm-card-wait/vm-card-enter via IO, stagger limitado 180ms, animação vm-card-arrive; fallback de toque/reduced-motion, sem blur pesado.
- Diálogo de contato demonstra mensagem copiável; menu e Escape. REFERENCIAS.md registra adaptações de Trier (camadas e texto), New Moblly (produto/CTA), STEL (entradas), cards-holofote e Renascença (histórico cromático).

## Assets e implementação
assets/hero/desktop.webp, mobile.webp, scene.webp, porsche.webp; veículos recortados em assets/vehicles; fotos de performance e showroom. Produzir poster completo + fundo e veículo alinhados (transparência onde necessário); não gerar 3D se efeito é 2D em camadas. Criar HTML sem JS funcional; montar hero, catálogo, linha do tempo, modal e reveals; testar decode, viewport estreito, rolagem inversa e foco. Não tratar os carros ilustrativos como estoque real.

## Checklist antes de entrega
- Conferir conteúdo e dados do cliente, direitos de assets, destinos de CTA e licenças.
- Abrir apenas arquivos de implementação relevantes, adaptar tokens/seletores, evitar bibliotecas duplicadas.
- Conferir desktop/mobile, altura curta, teclado, reduced-motion, fallback sem JS e console quando aplicável; não declarar teste não realizado.
- Registrar IDs e caminhos usados no projeto de destino e, após entrega efetiva, no registro de inteligência.

## Mapa de decomposição visual e produção de assets — V2

Quantidade = slots/masters da referência, não necessariamente novas gerações. Dimensões são declaradas no HTML, não medidas binárias; w indica largura de variante. Sugestões de novos recortes não são medidas originais. Inventário não confirma carregamento em navegador. Arquivos com mesmo master devem ser derivados, não gerados novamente.

| Seção/slot | Quantidade/tipo | Origem e dimensões declaradas | Direção de produção desktop/mobile |
|---|---|---|---|
| Header/rodapé | Logo e variantes | logo-on-dark.svg 420×100, on-light, mono, favicon | Identidade autorizada. |
| Hero | 4 arquivos | desktop.webp 1672×941, mobile.webp ≤767px, scene.webp, porsche.webp 1375×944 | Poster desktop/mobile + fundo limpo e produto recortado alpha, mesma câmera/luz. Mobile reenquadrado; 4:5 sugerido se slot permitir. |
| Benefícios | Ícones/texto | CSS/SVG | Holofote não exige fotos. |
| #veiculos | 4 fotos | porsche/bmw/audi/mercedes 1200×900 | Mesmo ângulo/escala; estoque real exige fotos reais. |
| #experiencia | 2 banners + 3 detalhes | hero 1672×941, hero-mobile ≤767px; interior/wheel/finish 1000×750 | Reenquadrar mobile; detalhes 4:3. |
| Jornada | Números/ícones | CSS --line | Sem imagem. |
| #sobre | 1 foto | showroom.webp 1536×1024 | Ambiente autorizado. |
| Contato | Logo/mensagem | Reutilizar | Sem master novo. |

### Aplicação guiada
Cruzar somente as seções escolhidas com material já entregue. Solicitar primeiro identidade, dados comerciais e fotos reais/autorizadas. Gerar ilustração apenas se apropriado; aprovar master antes de derivar camadas, pares, mobile, thumbs e posters. Definir área livre de texto, enquadramento, alpha, formatos, peso e fallback. Registrar no ASSETS.md do projeto: slot, prioridade, quantidade, dimensões desktop/mobile, formato/alpha, ação solicitar/gerar/derivar/reutilizar/CSS, status, dependência e fallback. Validar dimensões reais, existência, direitos, decode e alinhamento antes de entregar; não marcar produzido sem arquivo.
