# Yellow Box — Cardápio — Engenharia reversa e implementação

- ID: `yellow-box`
- Fonte: [`sites-completos/yellow-box/`](https://github.com/thetx16/sites/tree/ae67e47805ee6c5a848a5f62afd22bd88b7761fa/sites-completos/yellow-box)
- [Prévia](https://sites-five-opal.vercel.app/sites-completos/yellow-box/)
- Commit analisado: `ae67e47805ee6c5a848a5f62afd22bd88b7761fa`
- Árvore da referência: `4b634554de028613f16e68909ee03a72ef5e571f`
- Perfil: Estrutural/impresso
- Reutilizar para: Diagramação de cardápio impresso, tríptico e layout editorial gastronômico; não usar como funil de LP.

Método: leitura estática do entry e arquivos de autoria/trechos de efeitos relevantes. Não implica teste visual, benchmark ou validação de integrações. A copy é decomposta por função e sequência, sem reproduzir textos comerciais integralmente. Exemplos de assets são caminhos de referência, não autorização de uso. Para adaptar, leia somente os seletores/módulos indicados; se a árvore do código mudou, revise o guia da parte afetada. Não execute scripts comerciais de origem durante análise.

## Estrutura, layout e copy
index.html autocontido. nav sticky com troca de visualização; main com #flat e #fold, folhas .sheet em 297×210 mm e grid de três painéis; .panel, .cover, .menu-title e artigos de produto. Categorias: combos da semana, novos sabores barbecue, tradicionais, doces, capa/versões dobráveis. Copy informativa por sabor, descrição, preço e destaque de oferta; não tem narrativa de lead ou etapas comerciais. Estilo vermelho #92271e, amarelo #fce43b, creme #fff5dd, contraste gastronômico; Barlow Condensed 900 italic e Lobster nos títulos, Arial no corpo. CSS acumula versões de redesign: respeitar última declaração aplicável.
## Efeitos e transições
JS mode(id) alterna hidden entre flat/fold. Não há GSAP, keyframes ou scroll cinematográfico no código analisado. Composição de capas e painéis usa ::before/::after, gradientes, texturas/fotos e máscaras, blend modes, xadrez conic-gradient. @page A4 landscape margin 0 e @media print removem nav/sombra, definem page breaks e preservam cores; largura fixa cria scroll horizontal na web, proposital para folha, não layout mobile fluido.
## Aplicação
Para cardápio: organizar fonte de dados (itens, descrição, preço), montar grade 3 colunas em mm, reservar sangria/margens conforme gráfica, criar capa e duas imposições, verificar PDF/print e ordem de dobra. Para LP gastronômica: aproveitar apenas identidade de painéis, cards de produtos e hierarquia de preço; criar layout responsivo próprio. Logo restaurada e imagens autorizadas; HTML tem imagens embutidas e CSS com URLs externas Unsplash, verificar direitos e substituir por assets locais. Não transportar preços ou identidade comercial sem confirmação. Auditoria de estrutura e estilo; prova de impressão física não realizada.

## Checklist antes de entrega
- Conferir conteúdo e dados do cliente, direitos de assets, destinos de CTA e licenças.
- Abrir apenas arquivos de implementação relevantes, adaptar tokens/seletores, evitar bibliotecas duplicadas.
- Conferir desktop/mobile, altura curta, teclado, reduced-motion, fallback sem JS e console quando aplicável; não declarar teste não realizado.
- Registrar IDs e caminhos usados no projeto de destino e, após entrega efetiva, no registro de inteligência.
