# Love in code — engenharia reversa V2
Fonte: `sites-completos/love-letter-ascii`, árvore `7b34a8fb81b6e335fe76620f5112b1490abadd88`, commit `90e498868df8c6b4927edd15b1a6bb84863f4b36`. Estudo do projeto novo, não engenharia reversa do código proprietário do Reel.
## Sequência e componentes
| Cena | Composição | Movimento | Interação |
|---|---|---|---|
| Envelope | Envelope procedural com 5 faces, selo paramétrico, caracteres em atlas | Pontos convergem à própria face, leve perspectiva com mouse | Clique no botão ou envelope |
| Carta | Papel marfim, texto editorial | Aba gira em torno da aresta superior, envelope recua, carta surge e mensagem é digitada | Botão libera surpresa |
| Rosa | Escultura paramétrica de pétalas em caracteres, textura atlas | Florescimento, dispersão reduzida, rotação e resposta ao ponteiro | Repetir |
## Reutilização
- `rose-immersive` e `rose-particulas`: modelo procedural original MIT, atlas, cálculo de posição e fluxo de instâncias Three/WebGL; fallback de projeção Canvas.
- `logo-particulas`: princípio construção pela silhueta de cada peça, não uma nuvem retangular.
## Mapa de produção
| Slot | Master | Variante | Observação |
|---|---|---|---|
| Envelope | 820×510 WebP transparente | densidade variável runtime | posterior estático até montagem |
| Rosa | 640×782 WebP | modelo matemático, Canvas fallback | renderer WebGL ou projeção 3D |
| Miniatura | 720×405 WebP | proporção editorial 16:9 | render real aproximado |
| Mensagem | HTML editável | texto completo leitor de tela | copy demonstrativa original |
## Padrões
Máquina de estados; integração progressiva (poster → Canvas → WebGL); atlas de caracteres; densidade adaptativa; abertura por eixo; tipografia acessível; replay; movimento reduzido; requestAnimationFrame e visibilidade; assets locais e licenças MIT; layout sem menu flutuante; nenhum áudio.
## Validação
Sintaxe JavaScript verificada. Teste de dispositivo físico, desempenho e WebGL real pendentes. Os projetos de rosa anteriores permanecem intactos.

Deploy Vercel READY; teste desktop em navegador: envelope montado, aba aberta, carta digitada, botão surpresa, florescimento e replay funcionais via Canvas. Ajuste de espaçamento e limite de tempo entre quadros após teste. WebGL real e teste físico mobile não confirmados.
