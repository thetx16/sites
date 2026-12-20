# Yellow Box • Cardápio A4 encadernado

- ID `yellow-box` · perfil estrutural, impresso
- [Código da referência](https://github.com/thetx16/sites/tree/564515da920e231c65e6121ecf9abd0a91a4abe8/sites-completos/yellow-box) · [Prévia](https://sites-five-opal.vercel.app/sites-completos/yellow-box/)
- Commit analisado `564515da920e231c65e6121ecf9abd0a91a4abe8`
- Árvore do projeto `e8cfd0d1bb2b8f2141e07d7a24771d064cf4fadf`

## Estrutura e comportamento

A página de entrada é `sites-completos/yellow-box/index.html`. O miolo e a capa são seis seções HTML irmãs em `#book`. Cada seção corresponde a uma face A4 retrato de 210 × 297 mm. A capa tem índice de âncoras. Nas páginas seguintes o selo e a assinatura voltam à capa. As duas listas mantêm a numeração de origem. Títulos, nomes, ingredientes, numeração e valores são texto editável no HTML.

A folha usa medidas físicas. Em `assets/cardapio.css`, as variáveis de margem começam em 21 mm do lado do furo e 13 mm do lado externo. A opção frente e verso troca os lados nas folhas pares. Só frente mantém o espaço à esquerda. O conteúdo deve ficar a pelo menos 20 mm da lombada e 12 mm das outras bordas. Apenas artes decorativas alcançam os limites do papel. A arte não inclui sangria fora do A4.

O script `assets/visualizador.js` ajusta a escala à largura disponível até 100% e permite zoom manual de 25% a 200%. A altura da área de visualização acompanha a escala. Em impressão, não há transformação, barra de ações, aviso de prévia ou sombra da folha. O botão aguarda as fontes e a decodificação das imagens. A configuração de frente e verso da impressora é independente do posicionamento das margens.

## Mapa de assets V2

| Uso | Recursos medidos | Reaplicação |
| --- | --- | --- |
| Capa | Pizza inteira em WebP 2120 × 2120, nove guarnições e marca original | Fundo radial, bandeira, título HTML em duas famílias, pizza de 147 mm e índice clicável. |
| Miolo | Uma fatia de 1932 × 1320 e quatro ilustrações de 768 × 512 em WebP | Cabeçalho com grafismo à direita, moldura à esquerda e coluna amarela de 62 mm. As duas listas usam numeração contínua entre colunas. |
| Detalhes | Pincelada, rodapé e logo em SVG | Adornos separados dos títulos. A marca é a única imagem com letras. |
| Tipos | 4 arquivos WOFF e 1 TTF locais | Yellowtail, Alfa Slab One, Cabin Sketch Bold para o efeito de giz, Open Sans Semibold e ExtraBold Italic. |

O celular e o desktop usam a mesma arte proporcional. Ver [origem e dimensões](../../sites-completos/yellow-box/ASSETS.md). O código não depende de imagens externas nem de fontes remotas. Os materiais de marca e as ilustrações pertencem a este projeto. Reutilizar a grade em outro trabalho requer substituir os materiais específicos.

## Verificação

- Comparação das seis seções com o HTML anterior, incluindo ordem, numeração, descrições e preços.
- Prévia local em Chromium entre 320 e 1280 px, índice e retorno ao topo, limites de zoom e troca de encadernação.
- Exportação local dos dois modos em PDF, seis páginas A4, fontes incorporadas, extração dos títulos como texto, verificação das margens de texto e revisão visual. Prova física não realizada.
- A publicação passa por `build.sh`, que copia a mesma implementação para `/yellow-box/` e `/sites-completos/yellow-box/`. Preservar os dois endereços.
