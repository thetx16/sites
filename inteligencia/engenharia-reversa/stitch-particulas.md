# Avatar frontal em partículas com cabeça móvel

[Ver efeito publicado](https://sites-five-opal.vercel.app/secoes/hero/stitch-particulas/) · [Código analisado](https://github.com/thetx16/sites/blob/47c17041c8d199be400950eba0ab4913b9b57067/secoes/hero/stitch-particulas/index.html) · [TFBuilder § 9.1](../../skills/tf-web-builder/SKILL.md#91-imagem-frontal-em-partículas-com-cabeça-móvel) · [Módulos para adaptar](../../skills/tf-web-builder/templates/avatar-frontal/)

Use esta referência quando houver **uma vista frontal** e a pessoa quiser acompanhar o mouse com a cabeça, manter o corpo estável e formar a figura com partículas. A sensação de volume vem de uma nuvem 2.5D. A cor da frente vem da imagem. A profundidade e o verso são aproximações desenhadas para giros limitados.

> Exemplo de pedido — “@TFBuilder, modele esta imagem com o efeito de avatar frontal em partículas. Mantenha o corpo parado, a cabeça seguindo o cursor e o contorno preenchido.”

Se a entrega precisa revelar as costas reais, girar 360°, trocar poses ou articular a expressão, use o [fluxo de personagem 3D](../../skills/tf-character-3d-motion-hub/SKILL.md). A referência [avatar-particulas](../../secoes/hero/avatar-particulas/ENGENHARIA-REVERSA.md) usa outro formato de pontos. Aqui o próprio navegador gera o buffer a partir de uma máscara RGBA.

## 1. Qual versão usar

| Campo | Fonte |
|---|---|
| Catálogo | `stitch-particulas` · `secoes/hero/stitch-particulas/index.html` |
| Revisão publicada | [`47c1704`](https://github.com/thetx16/sites/commit/47c17041c8d199be400950eba0ab4913b9b57067) |
| Blob Git do HTML | `148c73dfe9d9973955b06f2b666525ae5fc40e51` |
| Execução | WebGL 1 e GLSL embutidos, sem CDN, GLB ou arquivo BIN |
| Escopo do build | `build.sh` copia somente o HTML ativo desta pasta. `index-v3.html` e o histórico do README não são a versão em uso. |

Antes de uma nova modelagem, compare o resultado de `git hash-object secoes/hero/stitch-particulas/index.html` com `technicalStudy.sourceRuntimeBlob` no catálogo. Se mudou, revise o diff do HTML desde o commit acima. Uma edição de documentação sozinha não invalida a análise.

## 2. Da foto à frente aprovada

A descrição histórica informa uma imagem original de 736 × 1041. O arquivo fotográfico não está na pasta. O que se pode conferir é o **SVG frontal simplificado já preparado** dentro do HTML. A seleção dos contornos e a vetorização antecederam a execução. O código não faz segmentação automática de uma foto bruta.

1. Obtenha uma vista frontal autorizada. Preserve enquadramento, traços e proporções. Separe o fundo e preserve aberturas reais entre as partes. Deixe uma margem transparente de pelo menos um pixel no raster final.
2. Para arte gráfica, use o contorno externo e depois os planos de cor, marcas, traços e reflexos. Para fotografia, um recorte RGBA mantém a textura. Compare a frente estática com a original antes de estimar o volume.
3. Marque no raster o centro da articulação, faixa de transição da cabeça para o corpo, limites laterais, relevos da face e paleta de borda. Faça esse mapeamento novamente em cada figura. Partes em alturas sobrepostas podem precisar de uma máscara de pesos.
4. Teste a construção de frente, antes de habilitar a rotação. Depois confira os dois lados e o topo durante o movimento.

| Slot | Referência publicada | Adaptação a outra arte |
|---|---|---|
| Figura e fallback | Um SVG inline, `viewBox="0 83 368 388"`, raster 368 × 388 | Um SVG autônomo ou PNG/WebP transparente, na mesma origem. A mesma arte pode atender desktop, celular e fallback. |
| Máscara e volume | Alpha e profundidade calculados localmente | A foto sem recorte inclui o fundo na nuvem. Confirme a máscara antes de calibrar. |
| Peso de rotação | Faixa suave no pescoço | Use `weightAt(x,y)` entre 0 e 1 se as mãos, cabelo ou acessórios atravessarem a faixa. |
| Luz e montagem | Shaders por ponto | Sem vídeo ou sequência de imagens. Ajuste o enquadramento no destino sem esticar a arte. |

## 3. Como o volume é construído

[Máscara e profundidade](https://github.com/thetx16/sites/blob/47c17041c8d199be400950eba0ab4913b9b57067/secoes/hero/stitch-particulas/index.html#L27-L35) · [Amostragem](https://github.com/thetx16/sites/blob/47c17041c8d199be400950eba0ab4913b9b57067/secoes/hero/stitch-particulas/index.html#L36-L77) · [Shaders](https://github.com/thetx16/sites/blob/47c17041c8d199be400950eba0ab4913b9b57067/secoes/hero/stitch-particulas/index.html#L78-L105) · [Controles](https://github.com/thetx16/sites/blob/47c17041c8d199be400950eba0ab4913b9b57067/secoes/hero/stitch-particulas/index.html#L106-L115)

**Coordenadas.** O raster começa em `y=0`, mas o desenho original começa em `Y=83`. Assim, `Y=y+83`. A posição no mundo, antes do pequeno ruído subpixel, é `((x−184)/180, (193−y)/180, z)`. Aplicar 83 duas vezes deslocaria o pescoço.

**Espessura.** O alpha acima de 125 define a silhueta. Duas passagens aproximam a distância interna à borda, com custos 1 e 1,414. A profundidade base cresce como `sqrt(min(1, distância/47))`. Na cabeça o multiplicador começa em 0,48 e diminui até 0,18 nas laterais finas. No corpo vale 0,39. Um relevo gaussiano local dá projeção ao nariz. Essa separação permite trocar o relevo sem alterar os olhos ou o contorno frontal.

**Amostragem.** A semente 63263 mantém os pontos estáveis. Fora da ligação, a probabilidade é de 84% para a frente em `+z` e 16% para o verso em `−0,68z`. O gradiente da profundidade orienta as normais. Cada ponto tem 11 floats, com passo de 44 bytes.

| Atributo | Índices | Uso |
|---|---|---|
| Posição | 0–2 | Coordenadas locais XYZ |
| Normal | 3–5 | Orientação da luz e da superfície |
| RGB | 6–8 | Cor frontal, traseira ou interpolada |
| Peso | 9 | 1 na parte móvel, 0 na fixa e valores graduais na articulação |
| Variação | 10 | Atraso, tamanho, oscilação e brilho individuais |

### A faixa que uniu a frente ao verso

A superfície original tinha duas camadas. Quando a cabeça girava, a distância entre elas aparecia no topo e nas orelhas. A correção tem duas partes complementares.

1. **Preencher a espessura.** Na amostragem de base, 17% dos sorteios elegíveis da região superior são redirecionados à faixa de até 7 px da borda. Para `t` de 0 a 1, a posição percorre `z × (−0,68 + 1,68t)`. Normal e cor mudam junto com a profundidade. Os 17% se aplicam à região elegível, não à figura inteira.
2. **Reforçar a superfície curva.** Selecione a borda de 1 px, pondere pela espessura local e reserve cada sexto ponto. Para `t` entre −1 e 1, desloque a amostra para dentro por `6t²` pixels. A extensão no eixo Z é `profundidade × √7`, reduzida para 68% no lado traseiro. A cor lateral predomina até a transição suave de 0,55 a 1 no sentido da frente. Isso evita estender um traço escuro de contorno por toda a junção.

| Perfil | Base com ligação interna | Reforço curvo | Total inicial | DPR máximo |
|---|---:|---:|---:|---:|
| Desktop | 160.000 | 32.000 | 192.000 | 2 |
| Ponteiro impreciso ou largura até 800 px | 46.000 | 9.200 | 55.200 | 1,5 |

O reforço é calculado em uma segunda passagem, mas ocupa posições intercaladas no mesmo buffer. O desenho adaptativo usa o começo desse buffer. Se os pontos extras fossem todos acrescentados ao fim, seriam os primeiros a desaparecer quando o desempenho caísse.

## 4. Movimento, luz e entrada

- **Cabeça.** O peso ativo é `1 − smoothstep(204,226,y)` no raster. O vértice interpola a posição original e a rotação em torno do pivô `[0, -0.105, 0.12]`. A normal também gira. A faixa que muda a espessura (203–232) é independente da faixa de movimento.
- **Tracking.** Mouse ou toque são normalizados pelo retângulo do canvas. Ganhos de 1,24 em X e 1,15 em Y com saturação em ±1. Limites em radianos de ±0,62 na horizontal, −0,32 para cima e +0,42 para baixo. A resposta usa `1−exp(−11·dt)` para a cabeça e `1−exp(−8·dt)` para a luz. Centralizar zera o alvo. Desligar o tracking preserva a iluminação interativa.
- **Formação.** Comece pela própria posição anatômica expandida, com fatores médios X/Y de 1,43 e 1,27, variação de ±0,20/±0,16 e profundidade inicial `1,85z + ruído de ±0,78 − 0,16`. Compense a perspectiva por `(5,2−zInicial)/(5,2−zFinal)`. Em 2,25 s, o atraso individual de até 22%, a interpolação quíntica e a curva que zera nos extremos devolvem cada ponto ao seu destino. Remontar reinicia o relógio sem sortear outra nuvem.
- **Desempenho.** A cada 60 quadros a referência pode baixar a contagem em 20% se mais de 30 quadros forem lentos (>35 ms), respeitando o intervalo de ajuste. O tamanho dos pontos aumenta pela raiz da razão entre orçamento e contagem. A execução pausa fora da tela ou em aba oculta. Movimento reduzido mostra a forma pronta.

## 5. Aplicar em um novo projeto

Copie [avatar.mjs](../../skills/tf-web-builder/templates/avatar-frontal/avatar.mjs) e [nuvem.mjs](../../skills/tf-web-builder/templates/avatar-frontal/nuvem.mjs) juntos para a pasta de scripts do destino. São módulos ES sem dependências externas. O primeiro recebe a imagem, configura o WebGL e controla o movimento. O segundo recebe RGBA e devolve o buffer e o pivô. A página já publicada continua autônoma.

O exemplo pressupõe um recorte de **160 × 208** servido por HTTP na mesma origem, com o pescoço entre as linhas 109 e 126. Substitua a imagem e as medidas. `maxSide` define o maior lado do raster de trabalho, mantendo a proporção. Use valores de perfil medidos depois desse redimensionamento.

```html
<style>
  .avatar { position: relative; width: 100%; height: min(76svh, 760px); }
  .avatar > * { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
  .avatar [hidden] { display: none; }
</style>
<div class="avatar" role="img" aria-label="Mascote da equipe">
  <img src="./assets/frente.webp" alt="" width="160" height="208">
  <canvas hidden aria-hidden="true"></canvas>
</div>
<script type="module">
  import { mountAvatar } from './js/avatar.mjs';
  const stage = document.querySelector('.avatar');
  const image = stage.querySelector('img');
  const canvas = stage.querySelector('canvas');
  const profile = {
    neck: [109,126], pivot: [77,118,0.10], rimEnd: 113,
    back: [0.23,0.17,0.12], radius: 34,
    bumps: [[79,66,130,80,0.14]]
  };
  const avatar = await mountAvatar({ image, canvas, profile, maxSide: 208,
    onFallback: error => console.warn(error.message) });
  // Em aplicações com rotas, chame avatar?.destroy() ao desmontar a seção.
</script>
```

Atualize a descrição do contêiner para identificar a figura. Se o uso for decorativo, substitua o papel e o rótulo por `aria-hidden="true"`. Posicione controles acessíveis fora da área de tracking. Conecte os botões a `avatar.center()`, `avatar.replay()` e `avatar.setTracking(true/false)`. Se a ativação devolver `null`, mantenha a imagem e desabilite os controles.

### Calibração

| Parâmetro | Como medir |
|---|---|
| `neck`, `pivot` | Início e fim da transição em Y. No pivô, X e Y são pixels e Z está em unidades do modelo. Marque a junta no pescoço. |
| `origin`, `unit` | Centro em pixels e quantos pixels equivalem a uma unidade. Aumentar `unit` reduz a figura no quadro. |
| `depthBlend`, `headDepth`, `bodyDepth`, `radius` | Faixa de transição do volume, espessuras e distância de saturação em pixels. |
| `rimEnd`, `sides` | Última linha do contorno reforçado. Em `sides`, informe eixo X, duas distâncias laterais e redução de profundidade. Omita se não houver partes finas. |
| `bumps` | Cada relevo usa [centro X, centro Y, divisor X², divisor Y², amplitude]. Os divisores entram no expoente, em px². |
| `back`, `rimColor` | RGB de 0 a 1 escolhido na nova figura. Sem `rimColor`, a borda usa a cor traseira. |
| `yaw`, `up`, `down` | Amplitudes positivas em radianos. Diminua o ângulo se uma das partes começar a revelar um perfil não observado. |
| `desktopCount`, `mobileCount` | Orçamentos iniciais múltiplos de seis para intercalar o reforço. |

<details>
<summary>Perfil de controle usado para conferir o mesmo raster da referência (368 × 388)</summary>

```js
const controle = {
  neck:[204,226], pivot:[184,211.9,.12], origin:[184,193], unit:180,
  depthBlend:[203,232], rimEnd:209, sides:[183,78,114,.30],
  bumps:[[192,128,480,280,.21]], back:[.31,.49,.72], rimColor:[.33,.505,.72]
};
```

Valores exclusivos da arte medida. Use-os para auditar a implementação. Recalibre ao trocar a imagem.

</details>

## 6. Testes e manutenção

Da raiz do repositório, rode `node --test skills/tf-web-builder/tests/avatar-frontal.test.mjs`. A suíte checa a versão do HTML, os shaders, os perfis desktop e móvel em uma figura geométrica diferente, a distribuição no contorno, os pesos, o pivô, limites angulares e erros de entrada.

**Conferência da extração.** Com o mesmo raster RGBA do SVG de referência nos dois cálculos, a comparação local dos 11 componentes de todos os pontos teve diferença máxima zero em ambos os perfis. A contagem medida de pontes internas foi de 15.497 e 4.547, mais 32.000 e 9.200 pontos da superfície curva. Os valores da ponte podem variar com a rasterização e o formato da nova figura. O módulo mantém o shader com pivô configurável, lê uma imagem transparente e oferece descarte. Em movimento reduzido, redesenha sob demanda.

| Sinal observado | Ajuste no destino |
|---|---|
| A figura virou um retângulo | Verificar transparência, margem e recorte antes de aumentar a densidade. |
| Cabeça puxa o peito ou abre o pescoço | Reposicionar pivô e largura da transição. Verificar se há confusão entre o Y do SVG e o do raster. |
| Topo ou laterais parecem vazios durante o giro | Verificar se a faixa pega todo o topo, se há pontos em Z intermediário e se a reserva de um em seis sobrevive ao corte adaptativo. |
| Aparece uma linha preta ou uma borda colorida demais | Conferir a cor da borda e a transição para o RGB frontal. Evitar transportar a paleta do exemplo. |
| O corpo acompanha o mouse | Conferir pesos abaixo do pescoço e separar o movimento da luz do movimento da geometria. |

A comparação numérica não mede FPS ou aparência em aparelhos físicos. Antes de aprovar outra figura, valide no destino a frente, o topo com inclinação para baixo, os dois giros máximos, toque, replay, atraso de carregamento, fallback sem WebGL, modo reduzido e navegação por teclado. Registre o perfil, a origem autorizada do material e as limitações da nova entrega.
