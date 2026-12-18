# Stitch — avatar em partículas

[Ver a página](https://sites-five-opal.vercel.app/secoes/hero/stitch-particulas/) · [Engenharia reversa](../../../inteligencia/engenharia-reversa/stitch-particulas.md) · [Módulos reutilizáveis](../../../skills/tf-web-builder/templates/avatar-frontal/) · [Testes](../../../skills/tf-web-builder/tests/avatar-frontal.test.mjs)

## Versão publicada

O build copia apenas [index.html](index.html) para esta rota. A versão de referência é [47c1704](https://github.com/thetx16/sites/commit/47c17041c8d199be400950eba0ab4913b9b57067). O arquivo `index-v3.html` é histórico.

A partir da imagem frontal fornecida, a vetorização simplificada embutida no HTML alimenta uma máscara de 368 × 388 px. O código estima o volume pela distância à borda e separa o peso do movimento da cabeça do volume do corpo. A montagem parte da silhueta expandida e dura 2,25 s. O verso é uma aproximação para rotações parciais.

| Perfil | Base, incluindo ligação interna | Reforço externo | Total inicial |
|---|---:|---:|---:|
| Desktop | 160.000 | 32.000 | 192.000 |
| Celular ou ponteiro impreciso | 46.000 | 9.200 | 55.200 |

O reforço segue a curvatura no topo e nas orelhas. Uma em cada seis posições do buffer é reservada ao contorno, inclusive durante a redução adaptativa. Para aplicar o efeito em outra arte, consulte a [seção 9.1 do TFBuilder](../../../skills/tf-web-builder/SKILL.md#91-imagem-frontal-em-partículas-com-cabeça-móvel). O modelo reutilizável é independente da página publicada.

<details>
<summary>Histórico de ajustes da V1 · valores anteriores à revisão do contorno</summary>

Protótipo independente inspirado no comportamento de avatar-particulas (Sintonia, commit 42211105e999b413ac840486675922516ab6688c); não altera a referência ou BALY.

## Asset e método
Imagem frontal fornecida pelo usuário, 736 × 1041. Vetorização simplificada baseada nos contornos e nas cores, embutida no HTML. O SVG é rasterizado localmente para amostrar uma máscara RGBA; campo de distância 2D aproxima profundidade e normais. Nuvem de pontos 2.5D com volume frontal/traseiro inferido, não uma malha 3D fiel ou reconstrução de vistas ocultas. Personagem e direitos pertencem aos respectivos titulares; estudo visual não oficial.

## Runtime
WebGL 1 / GLSL, buffer de 160.000 pontos, 46.000 iniciais no mobile; redução adaptativa por frame time; seed fixo; rotação parcial da cabeça em torno do pescoço por atributo regional; corpo sem rotação; iluminação com cursor, montagem em anel, botões tracking/centralizar/remontar. DPR limitado, suspensão em aba invisível ou fora da viewport, suporte toque e movimento reduzido, fallback SVG. Sem CDN nem dependências externas. SVG e runtime no mesmo index.html.

## Validação
Conferir carregamento WebGL, fidelidade do desenho, movimento da cabeça e junção no pescoço, toque, fallback, FPS e qualidade visual em aparelhos reais. Etiqueta Em construção removida por solicitação do usuário; sem alegações de benchmark.

## Refinamento V1 — tracking e entrada
Desenho SVG, mapa de profundidade, segmentação da cabeça e densidade originais preservados. Tracking exponencial de 7 para 11 s⁻¹, yaw máximo 0,62 rad, pitch assimétrico de 0,32 rad para cima e 0,42 rad para baixo, sensibilidade 1,24× horizontal e 1,15× vertical; iluminação suavizada separadamente. Entrada de 2,5 s com dispersão inicial em anel de raio variável e opacidade progressiva; SVG oculto desde o CSS inicial, exibido somente em fallback ou sem JS. Canvas revelado após a primeira chamada de desenho. Precisões dos varyings GLSL explicitamente iguais nos dois shaders. Revisão estática; testar visual e interações em navegador com GPU.

## Refinamento da montagem — nuvem espacial
Substituição do anel por distribuição determinística independente em X/Y da viewport e Z entre -2,4 e 1,5. Origem calculada inversamente à projeção perspectiva para preencher a tela em qualquer proporção. Cada ponto recebe atraso de até 28% do tempo, easing quintic e desvio curvo que zera nas extremidades. Duração 3,2 s e fade-in progressivo. A posição final, o desenho, a densidade e o tracking permanecem intactos; reduced-motion mantém formação instantânea. Sem teste visual em GPU nesta etapa.

## Ajuste fino — dispersão intermediária
A origem da montagem passa a ocupar uma nuvem central responsiva, dimensionada em relação à proporção do canvas, em vez de preencher toda a viewport. Redução da amplitude lateral, da profundidade inicial (Z -1,55 a 1,05) e dos desvios curvos. Mantidos 3,2 s, easing quintic, atrasos individuais, desenho e tracking. Sem retorno ao anel. Revisão estática; validação visual em navegador pendente.

## Montagem por expansão da silhueta — primeira versão
Em substituição às origens circular e retangular, cada ponto parte da sua própria posição anatômica já expandida: escala X média 1,34 e Y média 1,19, modulação individual de 0,78–1,22, jitter XY limitado a ±0,13/±0,10 e profundidade inicial z = 1,65 × z final + ruído ±0,60 - 0,16. A compensação de perspectiva em XY mantém a silhueta reconhecível mesmo com o espalhamento em Z. O desvio curvo diminui para preservar o contorno durante a convergência, e zera no destino. Duração 3,2 s, easing quintic e atrasos mantidos. Sem alteração no desenho original, densidade, tracking, fallback ou estado do catálogo. Técnica aplicável à expansão/contração de outros objetos em partículas, a partir de seus próprios pontos-alvo; não exige geometria adicional. Revisão estática; validação visual em GPU pendente.

## Ajuste fino — expansão anatômica e velocidade
Montagem acelerada de 3,2 para 2,25 s. Expansão XY média de 1,34/1,19 para 1,43/1,27, jitter ±0,20/±0,16, profundidade inicial 1,85 × z final + ruído ±0,78 - 0,16. Atraso individual máximo de 22% e desvio curvo ligeiramente ampliado. Preservados origem anatômica, compensação de perspectiva, easing quintic, destino de cada partícula, SVG, tracking, fallback e densidade. Revisão estática; validação visual em GPU pendente.

</details>
