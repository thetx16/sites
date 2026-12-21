# GEM Voyage — ativos e conversão

Rota independente: /landing-page/gem-voyage/. Referência principal: Stel Energia (estrutura comercial, navegação flutuante, faixas, cards, simulador, tabs, FAQ e captação). Identidade, fotografia e dados institucionais da GEM Voyage já existentes; nenhum vídeo, nenhum preço/condição/prazo promocional fictício.

| Slot | Arquivos | Uso |
|---|---|---|
| Hero desktop/mobile | hero-desktop-v1.webp / hero-mobile-v1.webp | preload responsivo e picture |
| Marca | gem-logo-v2.svg / gem-mark-v2.svg | SVG vetorial transparente, dimensões explícitas, favicon |
| Experiências | gem-01-brasil-rio, gem-02-internacional, gem-03-familia, gem-04-negocios | WebP 400/640 e original; lazy, srcset, tab sob demanda |
| CTA final | gem-05-banner-final.webp | WebP, lazy |

Os arquivos binários são os blobs já existentes na GEM Voyage institucional. JavaScript nativo, animações leves e fallback prefers-reduced-motion. Formulário qualifica serviço, região/destino, partida, período, viajantes, orçamento e contato; não envia automaticamente. Prepara e-mail ao contato institucional conhecido; integração comercial real e política definitiva pendentes. Página demonstrativa noindex. Sem alteração no site institucional.

## V2 — contraste e animação
- `gem-logo-dark-v2.svg` e `gem-mark-dark-v2.svg`: paths, viewBox, proporções e fill-rules originais preservados; azul escuro #072878 → #f7fbff e azul #0879bf → #5ac8f5, mantendo o laranja #f87908. Fundo transparente. Logo original no menu claro; variantes claras nas áreas escuras, rodapé, seção Sobre, captação e ícones.
- Abertura Light Trace reaproveita exatamente o mapa de peças/tempos do site institucional (diamante, arcos, avião e rastros, letras GEM Voyage e Turismo). Contorno percorrido por comprimento real e cauda/cabeça luminosa; preenchimento final com a versão clara. Fundo azul-marinho, encerramento suave com skip, Escape, watchdog, reduced motion e sessão independente. Replay explícito: ?intro=1.

## V3 — vídeo da hero
- Origem: vídeo de 10 s enviado pelo usuário, 1280×720. Arquivos mp4 H.264 faststart sem nenhuma faixa de áudio: desktop 1280×720 (1.089.597 bytes), mobile recorte 540×540 com foco no litoral à direita (327.462 bytes). Posters WebP do primeiro frame (~51 kB e 20 kB), com preload condicional. A mídia anterior fica preservada no repositório.
- Reprodução muted loop playsinline após abertura Light Trace, somente quando hero está visível. CSS revela o vídeo em 1,05s, de blur/leve escala à nitidez, sem alterar textos. Pausa fora da viewport, documento oculto e reduced-motion. Sem download se Save-Data ou conexão 2G; poster estático mantém a composição. Sem alteração do site institucional.

## V4 — card de experiências
Brasil: imagem original do Rio de Janeiro restaurada por IA para reduzir névoa e elevar nitidez e saturação natural (ilustração aprimorada, não fotografia documental). Pão de Açúcar no lado direito e enquadramento responsivo. WebP 480/800/1100/1448 px, respectivamente 33.722/86.774/153.380/250.092 bytes; srcset, sizes, lazy. As quatro abas compartilham card full-bleed: foto cobre inclusive a área de descrição/CTA, com degradê de contraste apenas inferior. As fotos das demais experiências permanecem as existentes. CSS de grid minmax e min-width para evitar transbordamento. Institucional e vídeo preservados.


## V5 — vídeo substituído pelo trecho final
- Vídeo `286085.mp4` enviado pelo usuário: recorte exato de 10,000 s ao fim do conteúdo visual (10 s), transições originais preservadas. H.264 faststart, sem faixa de áudio: desktop 1280×720 (1.465.965 bytes), mobile 540×540 (506.716 bytes), recorte central da imagem para manter os destinos enquadrados. Posters WebP obtidos do primeiro frame: 78.644/28.084 bytes. Preload condicional e autoplay silencioso em loop mantidos, assim como a entrada desfocada e a abertura Light Trace. Demais seções e site institucional preservados.

## V6 — reprodução antecipada
- O vídeo já carrega e reproduz enquanto a abertura da marca está visível. A versão é selecionada pelo breakpoint de 800 px e o poster permanece até o evento `playing`. A troca usa apenas uma transição de opacidade de 160 ms, sem filtro CSS sobre o vídeo. Pausa ao sair da área visível ou ocultar a guia, com fallback para redução de movimento, Save-Data, 2G e falha de reprodução.

## V7 — atendimento pelo WhatsApp
- O simulador cria uma mensagem com orçamento por adulto, número de adultos e total estimado. O botão secundário leva os mesmos dados para o formulário.
- O formulário apresenta o resumo e abre o WhatsApp com a mensagem da cotação preenchida para revisão e envio pelo visitante.

## V8 — imagem de compartilhamento
- `gem-logo-share-v1.png`: PNG opaco 1000×1000, 61.415 bytes, derivado do SVG `gem-logo-v2.svg`. Marca com proporção original, fundo branco e margem lateral de segurança para a miniatura quadrada. Metadados Open Graph e Twitter apontam para o arquivo versionado; sem impacto no carregamento da hero.

## V9 — abertura cinematográfica pela geometria do diamante
- Light Trace acelerado para 1,46 s; câmera SVG de 720 ms amplia a silhueta externa real de `#diamond`, extraída do primeiro contorno fechado. Máscara luminância abre o fundo azul sobre a LP ao vivo e acompanha o zoom. Pivô interno (164,1; 37) em unidades do vetor; escala final calculada pelo raio inscrito conservador de 18 unidades e pela diagonal da viewport. As peças da marca permanecem intactas durante o traçado. Entrada ~2,18 s, sem novas bibliotecas, skip, Escape, movimento reduzido e watchdog de 3 s.
