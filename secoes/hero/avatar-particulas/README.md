# Avatar em partículas — Sintonia

Referência de hero imersiva, recebida como `Avatar em particulas.zip`. Sintonia é um produto fictício de paisagens sonoras. Os 10 arquivos de runtime foram importados sem alterações, com SHA Git verificado contra os bytes do ZIP.

## Engenharia reversa (análise estática)

- Desktop: hero de altura da viewport, retrato central, headline à esquerda e descrição à direita; CTA abre um diálogo nativo de apresentação do conceito.
- Mobile (até 700 px): grid em coluna, headline e CTA antes do retrato; instrução alternativa de toque.
- Renderização: Three.js r170/WebGL dentro de `.stage`, bundle local minificado. O modelo binário local alimenta 66.000 partículas. Shaders controlam montagem, luz, brilho e movimento do retrato; cursor/toque movimentam o foco de iluminação. Não se trata de vídeo nem imagem CSS animada.
- Entrada: loader com anel SVG e contador; leitura em streaming do modelo; estados `loading` / `ready` revelam os textos com transições.
- Desempenho: preload do módulo e do modelo, fontes WOFF2 locais, pausa por visibilidade da aba e IntersectionObserver, tratamento de perda de contexto WebGL. Movimento reduzido considerado no CSS e runtime.
- Fallback: imagens WebP específicas por breakpoint; boot trata falha de import e evento heroerror; noscript mostra imagem e textos. O modal depende de JS.

## Mapa de assets

| Arquivo | Função | Dimensões / tamanho |
|---|---|---|
| assets/models/bust-points.bin | Nuvem de pontos, dependência central | 1.386.032 bytes |
| assets/js/hero.min.js | Runtime minificado, inclui Three.js | 491.325 bytes |
| assets/js/boot.js | Modal e fallback | 1.034 bytes |
| assets/css/style.css | Tokens, layout e estados | 10.085 bytes |
| assets/images/hero-fallback.webp | Retrato estático desktop | 1440 × 900 px |
| assets/images/hero-fallback-mobile.webp | Retrato estático mobile | 390 × 844 px |
| assets/fonts/*.woff2 | Geist, Geist Mono e Instrument Serif | três arquivos locais |

## Reutilização em TFBuilder

Preserve a estrutura de caminhos relativos. Sirva por HTTP(S), não por file://. Use esta referência quando um retrato/nuvem de pontos interativo contribuir para a narrativa. Para outro produto ou pessoa, será necessário produzir novo modelo de pontos compatível com o formato binário e novas imagens fallback; o ZIP não inclui pipeline de produção, shader não minificado ou fonte 3D original. Não presuma que trocar a imagem WebP altera o avatar WebGL. Adapte copy, identidade e CTA; valide interação, legibilidade, suporte WebGL, fallback, INP e comportamento em aparelhos reais.

## Origem e licenças

Pacote fornecido pelo usuário para inclusão na biblioteca. O bundle identifica Three.js r170 (MIT); o arquivo legal indicado no fim do bundle estava ausente do ZIP. Foi acrescentado o texto MIT oficial identificado, sem alterar o bundle. As fontes contêm metadados SIL OFL; os textos oficiais e os avisos de copyright identificados nos arquivos estão em assets/fonts/licenses/. Não há licença específica para o restante do projeto no ZIP; não presumir direitos adicionais de redistribuição de assets de terceiros. 

## Integridade

- `assets/css/style.css`: `bba6d1d06252a698315d5198b9d60bdd3da3fb94`
- `assets/fonts/geist.woff2`: `991445d78ae619a7378ff219385588c7811c88ab`
- `assets/fonts/geistmono.woff2`: `0750682c8dd850428e3394807cf40113e94f46ca`
- `assets/fonts/instrumentserif.woff2`: `0ad69719cac6f45ed3057825095b0cdffa7d3c99`
- `assets/images/hero-fallback-mobile.webp`: `3d0df71ce716fb38fc86efc48f663511876316f8`
- `assets/images/hero-fallback.webp`: `0b97744fc4cdba03101e795b34a4089fe049d856`
- `assets/js/boot.js`: `dbc572f85e36d7735fad80f0abd86a025dff7a75`
- `assets/js/hero.min.js`: `0dd1124c3bc9bed34df5fbb87b2e181748b6761a`
- `assets/models/bust-points.bin`: `fe6683a290e62616115e1dfe3de7f62f34d26bd0`
- `index.html`: `2a84c7a04c29865a86dd66b083cdcd7e38e72d4e`

O mapa deriva do código recebido; o teste de navegação e o status de deploy são verificados separadamente.

## Estudo técnico ampliado
Consulte [ENGENHARIA-REVERSA.md](ENGENHARIA-REVERSA.md) para o formato binário, arquitetura dos shaders, tracking, pesquisa cruzada, pipeline de imagens/modelos 3D e extensões propostas de morphing por scroll. O runtime original permanece intacto.
