# ROSE — O código floresce
Landing page experimental independente. A versão de laboratório `efeitos/efeitos-3d/rose-particulas/` é preservada, sem mudanças. A geometria e shaders foram adaptados/copiados de forma isolada para esta LP, com a licença MIT original de FORM//FLUX (Sxnjiq, 2026) e Three.js r170. Tipografia ROSE original composta em fonte serifada do sistema. Copy conceitual proposta, sem oferta, promessa de venda ou dados inventados.

## Runtime
- `index.html`: hero, forma, código e fechamento; âncoras reais e controles de reconstrução, pausa e pular.
- `style.css`: palco sticky com escultura persistente, tipografia de fundo à frente do gradiente e atrás da rosa. Desktop: escultura alterna centro, direita, esquerda; mobile: composição única central acima da narrativa. Scroll nativo e CTA de replay.
- `model.mjs`: cópia byte a byte do modelo de `rose-particulas` (42 pétalas, folhas, caule, sépalas).
- `app.mjs`: relógio único de 5,6 s. A máscara Canvas rasteriza cada letra de ROSE, amostra pontos dentro da própria silhueta, expande em torno do centro individual e converge para o contorno exato. Os quatro grupos têm pequenos delays. O preenchimento estático surge no final, sem perder a palavra; a rosa e o lettering compartilham progresso, sem timers independentes de entrada.
- Three.js r170 via import CDN, instâncias e malhas de oclusão, com alternativa Canvas 2D projetando a mesma geometria. Fallback com atlas de sprites pré-coloridos e depth map de baixa resolução. O fallback é uma projeção da geometria 3D, não um contexto WebGL. Redução de densidade, DPR, IntersectionObserver, visibilidade de aba, resize; poster estático caso JS não execute; reduced-motion e iframe iniciam montados, pausa manual e skip.
- A seção sticky usa scroll contínuo e reversível, sem interceptar a rolagem. O título de fundo desaparece gradualmente enquanto a escultura passa pelos capítulos. O ponteiro aplica rotação suave separada do scroll.
- `rose-poster.webp`: render transparente do próprio modelo para estado estático (640 × 782 aproximado), sem imagem externa; capa editorial gerada a partir do mesmo modelo. 

## Referências TFBuilder
- rose-particulas: modelo, shaders, licença e mudança do contexto de laboratório para narrativa de LP; commit de origem `fb7e0476d0531d112e58513bbb38b86ee0f8454b` (modelo blob `46912bbaf6641a9c07a629fefa144c093767a29d`).
- logo-particulas: método de amostrar cada letra/peça pela silhueta, expandir e remontar.
- creatine-interactive: escultura/produto persistente entre cenas, reimplementada com scroll nativo contínuo em vez do wheel capturado.
- avatar-particulas: densidade adaptativa, visibilidade, fallback e prefers-reduced-motion.

## Testes
Node --check dos módulos e geometria original testada previamente. Capa estática inspecionada visualmente; deploy READY no Vercel, página aberta em navegador remoto. A entrada em partículas, estado formado de ROSE, skip e transição do primeiro capítulo foram observados no fallback Canvas. Three.js carregou, mas o ambiente não fornece contexto WebGL. Refinamento de escala e deslocamento aplicado após a observação para reduzir corte nas cenas; teste em dispositivo móvel, WebGL e PageSpeed permanecem pendentes. Não usar como benchmark de FPS.

## V2 — ajuste de composição
Menu superior removido, sem barra flutuante; replay transferido para os controles inferiores da hero. Área da escultura deslocada para baixo com margem superior de 13% desktop / 7% mobile, mantendo enquadramento e sincronização. A mudança é exclusiva desta LP; experimento original preservado.
