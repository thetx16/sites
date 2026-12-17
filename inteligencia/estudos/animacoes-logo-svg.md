# Motion design — animação de logo por anatomia SVG (V2)

## Regra central
A marca define a animação. Não fazer um recorte diagonal/retangular sobre a logo inteira, fatiar letras aleatoriamente, substituir o símbolo genérico de uma abertura ou reutilizar a mesma trajetória sem analisar seus traços. Os únicos limites de luz, amostra e geometria são os paths/grupos autorizados. Máscaras exatas derivadas do path são válidas para efeito interno; não para inventar peças.

## Pipeline obrigatório
1. Inventariar SVG e viewBox, paths e grupos, transformações, subpaths, fill-rule e furos, cores, proporções, espaço negativo e alinhamento. Consolidar/desagrupar somente quando preserva a forma final.
2. Mapear peças semânticas e conexões: ID, papel, geometria, pivô, eixo dominante, direção de entrada, ordem e delays. O mapa exige decisão específica da marca; quando necessário, autorar pontos/curvas intermediários.
3. Selecionar efeitos adequados ao símbolo; prototipar começo, meio e estado final. Para cada nova logo, reconstruir o mapa e ajustar cada técnica — não apenas trocar um arquivo de imagem.
4. Renderizar e encerrar com o vetor exato, sem alteração residual de path, transformação, opacidade ou proporção. Saída para o site por movimento contínuo; sem pop, piso luminoso ou flash arbitrário.
5. Verificar replay, skip, reduced motion, resize/mobile, performance, fallback e estado final. Distinguir validação estática, build e teste em navegador. Aplicação ao cliente só depois de conferir adequação à marca.

## Caso de referência implementado: TF
Fonte autorizada: `biblioteca/logo-tf.svg`, blob 45d9723eb26a709f95acc16ef7be93ce8a11b537. Três contornos fechados: aba superior (horizontal), haste principal (curva ascendente diagonal), aba interna (curta à direita). Mapa executado: `efeitos/animacoes-de-logos/logo-tf-motion-lab/logo-model.json`. Os vetores de entrada são específicos: aba superior [-215,-70], haste [-165,225], aba interna [185,65] em unidades SVG. Eixos luminosos próprios e ângulos de órbita por peça. Estado final usa os três paths exatos e a cor roxa de apresentação.

| Referência | Modelagem executada |
|---|---|
| logo-corte-diagonal | Encaixe das três peças reais nos eixos naturais da marca; sem corte artificial. |
| logo-traco-continuo | Traçado dos contornos reais com preenchimento por comprimento e hierarquia. |
| logo-entrada-sequencial | Aba superior, haste principal e aba interna se encaixam em direções próprias. |
| logo-faixas-de-luz | Faixas luminosas percorrem cada peça no seu eixo, confinadas ao contorno SVG. |
| logo-pulso-e-orbita | As peças percorrem arcos de entrada; a energia acompanha seus próprios contornos. |
| logo-desenho-vetorial | O símbolo se desenha por hierarquia real, com preenchimento individual. |
| logo-particulas | Cada nuvem nasce da silhueta ampliada da sua peça e converge ao preenchimento original. |
| logo-light-trace | Cabeça luminosa e cauda seguem o comprimento de cada contorno real. |
| logo-fluid-morph | Os contornos reais se deformam e voltam ao SVG intacto, sem trocar a geometria final. |

## Origens técnicas
Cinco demos de biblioteca, inspiradas conceitualmente em Strix, Meta, Tilly, Netflix, Spotify (catálogo anterior; não é análise quadro a quadro). As quatro aberturas QCloud estão em `sites-completos/qcloud/assets/opening/opening.js` (blob 4c0c1a50a95afe31f88b9c8d5c80e89582de5d7e): desenho, partículas por rasterização vetorial, Light Trace por comprimento real e Fluid Morph por amostragem de contornos. Adaptado ao mapa TF. QCloud original não alterada. Instagram @mid_nightdesigner: contexto conceitual anterior, sem nova inspeção dos Reels.

## Contratos de implementação
- Encaixe: transforms individuais até identidade; nada de fatiamento por clipPath genérico.
- Traço: dasharray/dashoffset pelo comprimento real; Light Trace tem ponto de cabeça via getPointAtLength e cauda vinculada ao path.
- Partículas: rasterização Path2D de cada peça, amostragem proporcional à área, expansão da própria silhueta e offsets naturais, 1.900/4.200 pontos adaptativos. Canvas 2D, sem alegação 3D.
- Luz: gradientes alinhados ao eixo de cada path, confinados ao preenchimento exato; órbita por curva de entrada e pulsos do próprio contorno.
- Morph: amostra contornos originais, deforma no tempo e dissolve no path original, não no contorno aproximado.
- Segurança UX: pular, replay, prefers-reduced-motion, watchdog, cancelamento de RAF, fallback vetorial. Nenhuma CDN necessária.

## Validação
Sintaxe JS verificada antes do commit. Build e validação visual são etapas distintas. Renderização em navegador, mobile real e comparação visual de frames ainda pendentes. Não tratar como aprovação explícita do usuário.

## V3 — curadoria do acervo ativo
Por solicitação do usuário, manter como referências ativas apenas `logo-light-trace` e `logo-particulas` (além do laboratório). Traço contínuo, desenho vetorial, corte diagonal, entrada sequencial, faixas de luz, pulso e órbita e Fluid Morph foram removidos das demonstrações ativas. A tabela V2 acima é histórico técnico, não lista de referências disponíveis nem recomendação atual. Não duplicar variações de traçado; preferir Light Trace como referência única de contorno luminoso e partículas como alternativa distinta. Não considerar esta curadoria uma aprovação visual definitiva. QCloud e demais sites existentes não foram modificados.
