# Hero vetorial editorial responsiva

- ID técnico: `hero-vetorial-editorial-responsiva`
- Situação: testado neste projeto; recomendação, não regra obrigatória
- Projeto de evidência: `sites-completos/atelier-lume/`
- Fonte validada: `4deab88ef3ef3d3784d41663d534525bba7a50e7`
- Referências consultadas: `arquitetura-moura` (`ae67e47805ee6c5a848a5f62afd22bd88b7761fa`) e `ouze-2` (`a4fa8b00119c4af645e4c85a0d18fb26f5cb3023`)

## Problema

Uma demonstração de arquitetura precisava de uma cena expressiva sem reutilizar fotos de terceiros, alegar obras reais ou depender de uma imagem remota. O fallback não deveria deixar a hero vazia nem retirar a legibilidade do título.

## Solução aplicada

- Desenhar uma cena SVG original e local (`assets/volume-crepusculo.svg`), com geometria, gradientes e atmosfera próprios. Arquivo de origem: 3.390 bytes; os seis SVGs do projeto somam 11.100 bytes.
- Manter título, contexto e navegação em HTML, sobre uma camada de contraste em CSS. A ilustração usa `object-fit: cover` com enquadramento responsivo; o fundo sólido continua visível se a imagem falhar.
- Priorizar o SVG da hero (`fetchpriority="high"` e preload) e deixar as ilustrações abaixo da dobra em lazy loading.
- Para mostrar desenho e volume, alinhar um SVG técnico transparente ao mesmo `viewBox` do master e controlar sua revelação com range nativo e `clip-path`; não simular uma fotografia ou geometria 3D.
- Desativar a escala de entrada e as revelações quando `prefers-reduced-motion` estiver ativo. O texto continua legível mesmo sem JavaScript.

## Evidência e reprodução

Implementação em `sites-completos/atelier-lume/index.html`, `styles.css`, `app.js` e `assets/`. O build integrado foi executado. Chrome local foi verificado em 320×780, 390×844, 768×900 e 1440×900: sem overflow horizontal; as imagens SVG decodificaram; menu, trilha, range e movimento reduzido responderam; não houve erro de console nem falha de request local no teste.

## Quando usar / quando evitar

Usar para demonstração conceitual, diagramas, estudos de massa e identidades que aceitam ilustração estilizada. O desenho autoral evita dependência de foto e mantém pouco peso de rede, mas não prova materiais, execução, escala ou resultado de obra.

Evitar como substituto de fotografia/documentação quando o usuário exigir representação fiel de projeto construído, produto real ou cliente. Nesse caso, solicitar assets autorizados, manter autoria e origem claras, e tratar o SVG como esquema complementar. `viewBox` e teste em Chrome não garantem qualidade em todos os browsers nem equivalência visual com render fotográfico.

## Limitações e estado

Sem benchmark de LCP/CLS/INP, Lighthouse/PSI, medição de FPS, aparelho físico ou teste em Firefox/Safari. O comparador é uma sobreposição 2D; não é CAD, render 3D nem transição fotográfica real. Não promover a técnica a regra obrigatória sem nova evidência e aprovação explícita.
