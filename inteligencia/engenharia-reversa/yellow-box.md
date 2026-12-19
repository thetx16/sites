# Yellow Box • Cardápio A4 encadernado

- ID `yellow-box` · perfil estrutural, impresso
- [Código da referência](https://github.com/thetx16/sites/tree/bf62a899515742538c383ad27ef21f5fad1e2259/sites-completos/yellow-box) · [Prévia](https://sites-five-opal.vercel.app/sites-completos/yellow-box/)
- Commit analisado `bf62a899515742538c383ad27ef21f5fad1e2259`
- Árvore do projeto `2edc37c572a2b31d1c716599fa410e55f6fe731a`

## Estrutura e comportamento

A página de entrada é `sites-completos/yellow-box/index.html`. O miolo e a capa são seis seções HTML irmãs em `#book`. Cada seção corresponde a uma face A4 retrato de 210 × 297 mm. A capa tem índice de âncoras. Nas páginas seguintes o selo e a assinatura voltam à capa. As duas listas mantêm a numeração de origem. Os nomes, ingredientes e valores são texto editável no HTML.

A folha usa medidas físicas. Em `assets/cardapio.css`, as variáveis de margem começam em 21 mm do lado do furo e 13 mm do lado externo. A opção frente e verso troca os lados nas folhas pares. Só frente mantém o espaço à esquerda. O conteúdo deve ficar a pelo menos 20 mm da lombada e 12 mm das outras bordas. Apenas artes decorativas alcançam os limites do papel. A arte não inclui sangria fora do A4.

O script `assets/visualizador.js` ajusta a escala à largura disponível até 100% e permite zoom manual de 25% a 200%. A altura da área de visualização acompanha a escala. Em impressão, não há transformação, barra de ações, aviso de prévia ou sombra da folha. O botão aguarda as fontes e a decodificação das imagens. A configuração de frente e verso da impressora é independente do posicionamento das margens.

## Mapa de assets V2

| Uso | Recursos medidos | Reaplicação |
| --- | --- | --- |
| Capa | 4 elementos em SVG e logo original em SVG | Letreiro em curvas, pincelada, fatia e faixa inferior. Índice de texto clicável. |
| Cabeçalho | 5 imagens WebP diferentes, 1254 a 1548 px de largura | Vista superior sobre fundo radial, 94 a 99 mm, recorte no alto à direita, sem competir com o título. |
| Detalhes | 9 ingredientes WebP, formas auxiliares em CSS | Elementos decorativos sem texto. |
| Tipos | 4 arquivos WOFF locais | Yellowtail, Alfa Slab One, Open Sans Semibold e ExtraBold Italic. |

O celular e o desktop usam a mesma arte proporcional. Ver [origem e dimensões](../../sites-completos/yellow-box/ASSETS.md). O código não depende de imagens externas nem de fontes remotas. Os materiais de marca e as ilustrações pertencem a este projeto. Reutilizar a grade em outro trabalho requer substituir os materiais específicos.

## Verificação

- Comparação das seis seções com o HTML anterior, incluindo ordem, numeração, descrições e preços.
- Prévia local em Chromium entre 320 e 1280 px, índice e retorno ao topo, limites de zoom e troca de encadernação.
- Exportação local dos dois modos em PDF, seis páginas A4, fontes incorporadas, verificação das margens de texto e revisão visual. Prova física não realizada.
- A publicação passa por `build.sh`, que copia a mesma implementação para `/yellow-box/` e `/sites-completos/yellow-box/`. Preservar os dois endereços.
