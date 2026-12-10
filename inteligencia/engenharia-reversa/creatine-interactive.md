# Creatine Interactive — Vitora | Engenharia reversa e implementação

- ID: `creatine-interactive`.
- Origem: ZIP Creatine Interactive enviado pelo usuário; 7 arquivos, 3.729.848 bytes descompactados.
- Estado: runtime original importado, sete arquivos verificados por hash Git; deploy a confirmar.
- Perfil: imersivo, scrollytelling de produto em quatro cenas, transições discretas e reversíveis.
- Stack: HTML, CSS e JavaScript nativos, fontes Google Outfit e Playfair Display. Sem GSAP, Three.js ou WebGL.
- Fonte: `sites-completos/creatine-interactive/`. Commit de origem: `a40640023c095ae5a84adc9683dd0e7a9d6a0cd6`. Árvore: `66feb8c9d01925735b7dd72f18d38807351a40f5`. Rota de publicação: https://sites-five-opal.vercel.app/sites-completos/creatine-interactive/.
- Proveniência de código/ativos: material recebido; licença de terceiros não confirmada. Reutilizar padrões e assets autorizados; não transferir marca, claims ou depoimentos.

## Arquitetura, layout e copy

Paleta CSS: #FAF4EC, #FBF4E9, #F2E6D3, #E8621A, #2A2118, #2B1F14. Outfit para navegação/texto; Playfair Display para títulos editoriais. Stage fixo em 100vw × 100dvh (fallback vh/svh); html/body com overflow hidden, sem rolagem nativa. Camadas absolutas empilhadas: hero (z1), ingredientes (z3), benefícios e cena final (z4), produto persistente (z5), navegação (z20). Base geométrica 1440×900; computeLayout calcula cover (s), contain (c), offsets e posições em pixels. Portrait quando vw/vh < 0,9; CSS complementa com max-width 600px.

| Estado / seletor | Composição | Função da copy |
|---|---|---|
| 0 — #hero-layer | Paisagem, dois elementos de vídeo sobre a mesma base, wordmark e pote central | Apresentar marca e produto com impacto; apenas marca na hero, sem headline comercial adicional. |
| 1 — #ingr-layer | Cinco chips circulares em arco desktop, 3+2 mobile; pote desce e cresce | Explicar composição, sabor, quantidade e atributos em títulos curtos + complemento. |
| 2 — #bene-layer | Pote à esquerda e três linhas de ícone/título/descrição à direita; mobile lista acima do pote | Traduzir atributos em três benefícios. |
| 3 — #scene-layer | Fundo fotográfico, pote menor sobre superfície, tagline em duas linhas e CTA pill | Síntese emocional e chamada à ação. |
| #nav | Cinco links fixos que apontam a quatro estados | Início, fórmula, benefícios, avaliações (mesmo estado 2), comprar (estado 3). Não há seção de avaliações separada. |

A copy original é de suplemento; as alegações de desempenho, composição e rendimento são conteúdo de origem, não validadas. Adaptar função narrativa, não reproduzir claims sem comprovação. CTA original Garantir Meu Pote retorna à cena 0; não há checkout, formulário, FAQ ou depoimentos funcionais.

## Mapa técnico de efeitos
- `assets/js/app.js`: class Channel, createCubicBezier, EJ/EP/EF/EY, snapToState, goToState, tryStep, render. Canais interpolam posição X/Y, largura do pote, opacidade hero/rows e tradução das camadas. O mesmo #jar-img usa translate3d e scale em todos os estados; origem em 50% 100%. K0/K1/K2/K4 são coordenadas e escalas (K4 = cena 3), não modelos 3D. Transições principais do pote 1150ms; 2→3 Y/escala 1600ms; hero 700ms; camadas 650ms; timers de classe 350–1350ms; cancelamento do timer ao trocar de cena. Hero faz fade e escala até 1.06; benefícios e final sobem por translateY; navegação clara quando sceneChannel > .96.
- `computeLayout()`: recalcula em resize e snap; desktop chips por coordenadas em arco, mobile dois níveis e reserva espaço para pote abaixo dos benefícios. K0 (x720,y600,w290) em coordenadas cover 1440×900; K1 (720,1012,466) em contain; K2 (430, centro vertical,380); K4 (720,697,183). Ajustar dimensões/âncoras à proporção real do produto.
- `initVideoLoop/updateVideoLoop`: dois vídeos mudos playsinline da mesma fonte; crossfade de 600ms nos últimos .6s, alterna z-index e opacidade, pausa ambos quando hero invisível; imagem hero-plate de fallback se autoplay bloqueado. Não é vídeo scrub pelo scroll. Mobile usa mesmo vídeo e crop, não possui variante dedicada.
- `wheel` acumula delta até 24, pausa de input 1000ms; touch usa swipe vertical >35px; teclas PageUp/Down, setas, espaço, Home/End e nav direta. Scroll é máquina de estados, não timeline contínua nem scroll nativo. Failsafe 3500ms; aguarda fonts.ready e src do pote; parâmetro ?scene=n e window.hiven.go para teste. cleanCutout e hand-img são resíduos, não recursos ativos.
- CSS .chip .in-w, #stage.ingr-on, .row/.bene-on, .tagline/.discover-btn/.scene-on: stagger, scale, opacity e tradução; reduced-motion CSS e snapToState, vídeo não iniciado por loop quando preferência reduzida.
- Riscos: RAF escreve estilos indefinidamente mesmo parado; wheel/touch bloqueiam scroll/zoom; viewport user-scalable=no, foco e leitura das cenas ocultas precisam revisão; nav Avaliações sem conteúdo específico; CTA não converte; ?scene não validado; múltiplos vídeos preload auto; não confundir essas limitações com recursos aprovados. Para nova LP, preferir RAF sob demanda, pausar mídia/loop em aba oculta, validar estados, fallback em fluxo nativo para mobile/teclado/reduced-motion, permitir zoom e gerenciar foco/aria. Testar redimensionamento, troca rápida de cenas e navegação direta a partir de qualquer estado.

## Mapa de produção de assets — V2 (dimensões medidas nos arquivos)
| Slot | Quantidade e origem | Dimensão/formato medidos | Direção de produção e mobile |
|---|---|---|---|
| Hero | 1 imagem hero-plate.webp | 1920×1080, RGB WebP, 128.142 bytes | Cenário limpo, composição equivalente ao vídeo, área segura do produto e wordmark. Crop mobile atual; produzir versão retrato própria somente se necessário. |
| Hero vídeo | 1 v2.webm, usado duas vezes | VP9, 1920×1080, 24 fps, 5,959s, 1.623.085 bytes | Filme ambiente coerente com poster e produto, loop compatível com crossfade; 1 master, não dois vídeos distintos. Recomendar MP4 fallback e variante 9:16 caso novo layout demande. |
| Todas as cenas | 1 pote.png | 1086×1448, RGBA, 1.843.811 bytes | Produto isolado com alpha, luz/ângulo constantes e bordas limpas. Mesma imagem para todas as escalas; não gerar quatro recortes diferentes. WebP alpha pode ser derivado após conferir fidelidade. |
| Fórmula e benefícios | 8 SVGs inline | viewBox 0 0 24 24 | 5 ícones de atributo + 3 de benefício; gerar vetor/CSS, não fotos. |
| Final | 1 scene-plate.webp | 2048×1376, RGB WebP, 89.194 bytes | Fundo de mesa/superfície e iluminação quente, área livre de tagline, ponto de apoio do produto alinhado ao K4. Crop mobile; reenquadrar se necessário. |
| Wordmark / CTA / navegação | Texto HTML e fontes | Sem logo imagem externa | Solicitar marca vetorial se necessária; manter texto editável e CTA real. |

## Guia de implementação
1. Adaptar quatro funções de copy ao briefing. Usar mapa ASSETS.md: pedir produto/logo reais, produzir cenário e vídeo ilustrativos autorizados; derivar crops e poster do master, não duplicar o pote. Criar cena final com superfície e iluminação compatíveis.
2. Montar stage com quatro cenas e elemento de produto persistente; garantir alternativa estática navegável. Adaptar coordenadas, proporções e zonas seguras desktop/mobile.
3. Implementar state machine, canais interpolados, transição reversa e navegação com teclado/toque acessíveis. Adicionar crossfade só se vídeo necessário, com poster/MP4. Ajustar animações a motion reduzido.
4. Integrar CTA real, fatos aprovados, comportamento de navegação. Testar 1440×900, 1920×1080, 390×844, 360×640, tablet/paisagem, teclado, zoom, autoplay bloqueado, vídeos fora de vista e mudança de cena rápida. Medir desempenho e memory/GPU; não afirmar benchmark sem teste.

## Validação
ZIP íntegro, dimensões/mídia inspecionadas, sintaxe JS com node --check aprovada. Os sete arquivos da origem estão no GitHub com hashes idênticos. Teste visual em navegador e validação do deploy ainda pendentes. Não registrar este cadastro como projeto concluído/reutilização efetiva na estatística da inteligência.
