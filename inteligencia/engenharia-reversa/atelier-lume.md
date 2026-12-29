# Ateliê Lume — engenharia reversa e implementação

- ID: `atelier-lume`
- Fonte: `sites-completos/atelier-lume/`
- Prévia publicada: https://sites-five-opal.vercel.app/sites-completos/atelier-lume/
- Commit da fonte: `4deab88ef3ef3d3784d41663d534525bba7a50e7`
- Árvore da fonte: `a0040919f2104807ef37a76c2af7704e7202e376`
- Perfil: imersivo editorial, demonstração conceitual
- Referências consultadas: `arquitetura-moura` e `ouze-2`; nenhum código, texto, marca, integração ou asset foi copiado.

Este mapa descreve o código próprio do projeto. É uma demonstração fictícia: os estudos e desenhos são ilustrativos, não comprovam obras ou serviços. A leitura de código e os smoke tests locais não equivalem a revisão em dispositivos físicos, benchmark ou medição de Web Vitals.

## Arquitetura e direção

HTML, CSS, JavaScript e SVG locais, sem dependências de runtime. A composição usa papel mineral, verde profundo e acento argila; títulos serifados grandes contrastam com microtipografia sans. A cena de abertura é uma ilustração vetorial autoral; o texto permanece em HTML selecionável. A página tem `noindex, nofollow` e não contém formulário nem canal de contato funcional.

## Ordem e função narrativa

| Seção | Composição e função |
|---|---|
| `#inicio` / hero | Cena residencial vetorial em tela cheia, identificação explícita de demonstração e título sobre a relação entre arquitetura e lugar. |
| `#visao` | Manifesto conceitual e três princípios; contextualiza a direção antes dos estudos. |
| `#projetos` | Três estudos demonstrativos em trilha horizontal, com título, função e aviso conceitual em cada item. |
| `#estudo` | Imagem vetorial e desenho arquitetônico alinhados; controle range acessível revela as duas leituras. |
| `#processo` | Quatro momentos conceituais, sem promessas de prazo ou entrega comercial. |
| `#contato` | Fechamento com aviso de demonstração e retorno ao início, sem coleta de dados. |

## Movimento e interação

- Entrada: animação curta de escala da cena, limitada ao hero; CSS a desativa em `prefers-reduced-motion`.
- Revelações: `IntersectionObserver` observa `[data-reveal]`, aplica deslocamento curto uma vez e é omitido para movimento reduzido.
- Trilha de estudos: `scroll-snap` nativo, botões anterior/próximo, contador calculado pelo cartão mais próximo. Não há pin, scroll hijacking ou loop contínuo.
- Comparador: `input[type=range]` controla `clip-path: inset()` no SVG de traço, sobre uma ilustração com o mesmo `viewBox` 1500×1100.
- Indicador de progresso: listener passivo de scroll, uma atualização por `requestAnimationFrame`; sem RAF ocioso.
- Navegação mobile: painel acessível com `aria-expanded`, `inert` quando fechado, foco inicial, ciclo de Tab, Escape e retorno do foco. Desktop conserva links inline.

## Assets V2

Dimensões abaixo são `viewBox` declarados nos SVGs, não masters fotográficos. Todos os vetores são originais e locais; a arte não substitui fotografias reais quando a autenticidade for requisito.

| Slot | Arquivo | ViewBox | Uso e fallback |
|---|---|---:|---|
| Hero | `assets/volume-crepusculo.svg` | 1800×1220 | Cena vetorial opaca, `object-fit: cover`; a própria cor de fundo mantém a composição se o SVG não carregar. |
| Estudo 01 / comparador base | `assets/casa-entre-patios.svg` | 1500×1100 | Volume residencial conceitual, usado na galeria e no comparador. |
| Estudo 02 | `assets/casa-da-sombra.svg` | 1200×1100 | Fachada horizontal conceitual. |
| Estudo 03 | `assets/casa-em-calma.svg` | 1200×1100 | Interiores e jardim conceituais. |
| Comparador / camada de traço | `assets/desenho-casa.svg` | 1500×1100 | Desenho alinhado ao master base; fallback visual é a ilustração base. |
| Marca | `assets/marca.svg` | 64×64 | Favicon e assinatura geométrica decorativa. |

O hero tem prioridade de carregamento; imagens abaixo da dobra usam lazy loading. Não há vídeo, fonte externa, modelo 3D, imagem de cliente ou download de asset de referência. `ASSETS.md` registra os slots e lacunas.

## Validação executada

- Build integrado da raiz (`bash build.sh`) concluído localmente; o output inclui as rotas legada e organizada.
- Smoke test em Chrome com viewports 320×780, 390×844, 768×900 e 1440×900: `documentElement.scrollWidth` igual à largura de cada viewport.
- Verificados carregamento/decode dos SVGs, trilha e contador, controle desenho-volume, menu/teclado e `prefers-reduced-motion`.
- Console sem erros e requests locais sem respostas 4xx/5xx no smoke test.
- Não medidos: Web Vitals, PSI/Lighthouse, FPS em aparelho físico, Safari/Firefox e integrações reais.

## Aplicação guiada

Reutilizar a abordagem vetorial quando uma demonstração autoral puder comunicar forma e atmosfera sem se passar por fotografia ou prova de obra. Para um estúdio real, substituir os estudos conceituais por material autorizado, revisar direitos e manter a declaração de veracidade. O estudo técnico `inteligencia/estudos/hero-vetorial-editorial-responsiva.md` documenta o aprendizado validado e seus limites.
