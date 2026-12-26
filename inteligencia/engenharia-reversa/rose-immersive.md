# ROSE — O código floresce | Mapa de engenharia reversa V2
- ID: rose-immersive. Fonte: sites-completos/rose-immersive. Commit: 9a89f4069fb5e7f0491363469ba5b2d6febee50f. Árvore: d79afca9fd78f97c85106e4b0283a9df2ab8700c. Projeto conceitual independente; nenhuma alteração na demonstração rose-particulas.
- Stack: HTML/CSS/JS, Three.js r170, Canvas 2D; licenças MIT no destino. Copy de demonstração proposta, não comercial.
- Referências: rose-particulas (geometria e renderer), logo-particulas (amostra por silhueta por peça), creatine-interactive (objeto persistente entre cenas), avatar-particulas (fallback/performance). Referências não modificadas.

## Layout e copy
| Seção | Desktop | Mobile | Função |
|---|---|---|---|
| Hero | palco full viewport, lettering ROSE atrás da rosa central, copy inferior esquerda e CTA inferior direita | rosa acima da copy, lettering ajustado e controles agrupados | impacto e entrada |
| Forma | palco persistente, escultura direita e texto esquerdo | rosa central, texto inferior | geometria, 42 pétalas |
| Código | escultura esquerda e texto direito | rosa central, texto inferior | caracteres e reconstrução |
| Fechamento | headline editorial e CTA de replay | coluna | retornar ao começo |
Navegação por âncoras, footer com portfólio, experimento original e licença. Sem checkout, formulário ou integração comercial.

## Efeitos
`app.mjs` usa 5,6 s de relógio compartilhado. A máscara raster de fonte serifada é amostrada por contorno preenchido em quatro letras. A expansão nasce dos centros e limites individuais; convergência cúbica e preenchimento cruza com a mesma máscara. O progresso também mapeia o tempo de geometria de 0 a 12; florescimento por interpolação do botão à forma aberta. Não se usa vídeo ou fade genérico de texto. Scroll nativo normalizado em palco sticky, com parâmetros reversíveis de escala, lateralidade, giro e opacidade do título; sem bloquear wheel/touch. Movimento do mouse limitado e suavizado. Pausa, replay, skip, reduced-motion, visibilidade e fallback.
`model.mjs` é cópia isolada do modelo original. Three.js usa instâncias de glifos, atlas e superfícies. Canvas 2D alternativa usa projeção, atlas pré-colorido, mapa de profundidade e amostragem; mantém animação da rosa, não WebGL. 
## Mapa de assets V2
| Slot | Arquivo / origem | Formato / dimensões | Variantes |
|---|---|---|---|
| Hero, escultura persistente | model.mjs | 42 pétalas, 67.595 desktop / 35.261 mobile glifos antes de redução Canvas | densidade por dispositivo |
| Wordmark | Canvas font system Georgia | rasterização em viewport | escala por largura/altura |
| Fallback estático | rose-poster.webp | WebP RGBA 640×782 aprox. | contain responsivo |
| Prévia | biblioteca/miniaturas/rose-immersive.webp | WebP 720×405 | render estático, não screenshot |
| Fundo | CSS | gradientes e ruído | responsivo |
## Validação
Sintaxe Node e shell confirmada; render estático inspecionado. Deploy inicial READY, página inspecionada no navegador remoto: estado de montagem, lettering completo, skip e scroll para a segunda cena confirmados no Canvas. Contexto WebGL indisponível naquele navegador (Three.js carregado). Refinamento de enquadramento e densidade após inspeção; WebGL, mobile real e PageSpeed não presumidos.

## V2 — refinamento solicitado
Menu superior removido; controles de reconstrução permanecem na parte inferior da hero e no fechamento. A escultura tem margem superior maior e altura ajustada em desktop e mobile; estado e cronograma de montagem preservados.
