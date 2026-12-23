# Direito Empresarial — Dra. Thais Franchesca (LP02)

- ID: `thais-franchesca-lp02`
- Código: `landing-page/thais-franchesca/lp02/`
- Prévia: `/landing-page/thais-franchesca/lp02/`
- Árvore analisada: `2331f4b4ad0e64bf8dd2f318b4570df5041ff4d1`
- Último commit da pasta: `366a351530d1079ed1cbb13940ce35d75a01ac0e`
- Dependências compartilhadas: `../assets/` (árvore `f3f363d90de693e9386ad472de7fde0eb57877ba` na revisão analisada).
- Origem: derivada da LP de família V17 conforme README da pasta, com copy e imagens fornecidas para a versão empresarial. Uso dos ativos e fontes sujeito à autorização e às respectivas licenças.

## Estrutura e função narrativa

| Seção / seletor | Função e composição | Motion / comportamento |
|---|---|---|
| `#brand-opening` | Abertura sobre fundo escuro com marca vetorial. | Clones de paths SVG e animação de traço por comprimento, preenchimento escalonado, transição da abertura e inicialização do runtime. Fallback por timeout e movimento reduzido. |
| `.hero` | Headline, retrato editorial, identidade e CTA de contato. | Imagem responsiva única com deslocamento óptico reduzido, luz/atmosfera, pin e escala com scroll em desktop; menu e enquadramento próprios no mobile. |
| `#atuacao` | Situações empresariais em cards horizontais. | Scroll vertical convertido em progresso horizontal; controles, arraste, teclado, sticky móvel e fallback de navegação manual. |
| `.manifesto` | Questão de valor sobre contratos, com cena de fundo. | Filme pausado, seek proporcional ao scroll, digitação e transições da cena; seleção da variante de vídeo em 900 px. |
| `#processo` | Três serviços empresariais e chamada final. | Imagem persistente e crossfade conforme avanço, rail de progresso e tipografia revelada. |
| `#sobre` | Posicionamento e retrato da especialista. | Revelação de texto e imagem, paleta contínua entre seções. |
| `#duvidas` | Perguntas frequentes com CTA de contato. | Intro acompanhando o grid no desktop; accordion com details/summary, altura e opacidade animadas. |
| `#contato`, rodapé | Informações profissionais, identidade e contato. | Transição cromática final, crédito SVG e WhatsApp flutuante. |

## Arquitetura técnica

- HTML estático, CSS e JavaScript sem framework. `opening.js` controla a abertura e carrega `app.js`; GSAP, ScrollTrigger e ScrollSmoother são carregados de `../assets/vendor/` no HTML.
- ScrollSmoother no desktop, scroll nativo no touch; as medidas da cena horizontal e os estados de cores são sincronizados pelo ticker. O CSS usa DM Sans e Instrument Serif via Google Fonts, tons de marrom, cobre e marfim.
- A LP inclui links manuais de WhatsApp próprios do cliente. As perguntas expandem para CTA, sem respostas jurídicas inventadas ou formulário. Para adaptar, substituir copy, marca, retrato e destinos de contato por materiais autorizados do novo negócio.
- Acessibilidade: navegação por teclado do carrossel, aria-expandido no menu, details/summary e preferência por movimento reduzido com retorno ao fluxo estático. Preservar os fallbacks ao adaptar.

## Mapa de decomposição visual e produção (V2)

| Slot | Arquivos ativos | Masters, proporções e direção de produção |
|---|---|---|
| Hero desktop | `assets/hero-desktop.webp` | 1344×756, master 16:9 com pessoa à direita e área escura livre à esquerda. Uma camada de fotografia, luz/atmosfera em CSS. |
| Hero mobile | `assets/hero-mobile.webp` | 864×1152, master 3:4 com rosto central/topo e área de texto abaixo. Seleção responsiva até 720 px. |
| Marca e abertura | `assets/logo-vector-v2.svg`, SVG inline em `#brand-opening` | Vetor com viewBox 347×100; paths reais traçados, preservar anatomia e proporções. |
| Situações | Cards e SVG inline | Não exigem fotografias adicionais; textos e ícones próprios do briefing. |
| Filme por scroll | `assets/scroll-desktop.mp4`, `assets/scroll-mobile.mp4`, respectivos `-poster.webp` | Duas versões paisagem/retrato, posters 640×360 e 360×640. Garantir enquadramento, seek reversível e compatibilidade H.264. |
| Serviços | `assets/service-5.webp`, `service-6.webp`, `service-7.webp` | Três masters paisagem 500×270; manter coerência, contraste e área focal para crossfade. |
| Sobre | `../assets/thais-retrato.webp` | Retrato compartilhado; dependência explícita da pasta superior. |
| Rodapé | `assets/logo-vector-v2.svg`, `assets/theodoro-franco-logo.svg` | Vetores de marca e crédito com escala responsiva. |

Os arquivos `contract-*.mp4`, seus posters e `logo-vector.svg` permanecem na pasta como histórico/alternativas. O runtime atual usa os arquivos listados na tabela de slots. Verificar a árvore compartilhada se a LP for usada de forma independente.

## Verificação da referência

Em 23/12/2026, a rota pública respondeu HTTP 200 nos viewports 1440×810 e 390×844 em Chromium. A abertura concluiu, a hero foi renderizada e inspecionada visualmente, as sete seções foram percorridas e o primeiro FAQ expandiu. Nenhum erro de página, falha de asset observada ou overflow horizontal nesses ensaios. Miniatura real capturada em 1440×810 e convertida em WebP 720×405 após a abertura. Não houve envio de mensagens nem teste exaustivo de dispositivos ou reprodução de vídeo em navegadores diferentes.
