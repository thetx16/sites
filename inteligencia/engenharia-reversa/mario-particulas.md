# Mario em partículas · perfil de referência

[Página](../../secoes/hero/mario-particulas/) · [Código analisado](https://github.com/thetx16/sites/tree/de5920aef830e94e96eb6aa9075d6c76948c9bbb/secoes/hero/mario-particulas) · [Método de origem](stitch-particulas.md)

O módulo de renderização js/avatar.mjs tem blob 3a72c8a1a12ac1469bfd08e976c901c755ad331d. A pasta do projeto contém também js/nuvem.mjs, js/perfil.mjs e js/main.mjs. A referência original e os módulos do TFBuilder ficam independentes desta calibração.

## Amostragem e anatomia

A máscara vetorial acompanha o WebP frontal de 412 × 640. O recorte preserva o branco das luvas e os espaços internos. Uma margem de 2 px cria o raster RGBA de 416 × 644. Os pixels de cor perto do recorte são lidos mais para dentro para eliminar resíduos do fundo. O ponto permanece no contorno.

O pivô no raster é [208, 249, 0.035], com centro [208, 322] e 320 px por unidade. A curva inferior do queixo controla a transição de 23 px. A partir de y=268 o peso é zero. Os relevos do boné, aba, olhos, nariz, bigode, orelhas, tronco, botões, mãos e botas foram calibrados no perfil local. O giro horizontal chega a ±0,52 rad. A inclinação vai de −0,255 a 0,31 rad.

O campo de distância dá suporte ao relevo. A frente usa uma sequência de baixa discrepância e o verso estimado usa 68% da profundidade. Há uma ponte interna de até sete pixels e uma faixa curva externa a cada seis pontos. Ambas se distribuem ao longo do buffer. O RGB das laterais acompanha o material local. Em repouso, compensar a perspectiva no shader preserva as proporções da frente.

## Interação e economia

A montagem expande a própria silhueta em XYZ, com atraso individual e interpolação quíntica ao longo de 2,25 s. Cabeça e luz têm suavização independente. A página interrompe o loop quando a pose estabiliza ou a aba fica oculta. O corte adaptativo preserva múltiplos de seis e chega a 40% do orçamento inicial. O DPR tem teto de 2 no desktop, 1,5 no perfil móvel e limite global de 4,2 milhões de pixels no canvas WebGL.

| Perfil | Total inicial | Faixa externa | Pontes internas no teste local |
|---|---:|---:|---:|
| Desktop | 192.000 | 32.000 | 8.655 |
| Celular ou ponteiro impreciso | 67.200 | 11.200 | 2.939 |

## Verificações

- Suíte de origem com cinco testes aprovados. No raster do destino foram conferidos determinismo, finitude, normais, pesos da articulação e cobertura da espessura no topo e nas laterais nos primeiros 40% do buffer.
- Os shaders foram compilados e renderizados em OpenGL ES local por software, incluindo frente, giros extremos, inclinação, montagem e densidade móvel reduzida.
- Com eventos simulados foram exercitados ponteiro, toque, controle de acompanhamento, luz, centralização, remontagem, movimento reduzido, pausa, queda de densidade e fallback.
- Aparência em navegador e desempenho em hardware físico ficam para avaliação visual no dispositivo. Os números de pontos não medem FPS. O verso é uma aproximação para esta vista frontal.
