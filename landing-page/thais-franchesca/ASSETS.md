# Inventário de assets — V1 (prévia para aprovação)

| Slot | Arquivo | Origem | Formato / dimensões | Observação |
|---|---|---|---|---|
| Hero desktop | assets/hero.webp | composição editorial IA baseada no perfil atual e retrato original | WebP 1600×900 aprox. | Revisar fidelidade facial com a cliente antes de campanha. |
| Hero mobile | assets/hero-mobile.webp | derivado do mesmo master | WebP 690×941 | Recorte centrado no rosto, título no degradê inferior. |
| Manifesto | assets/familia.webp | ilustração fotográfica IA | WebP 1440×810 aprox. | Imagem conceitual, não cliente real. |
| Processo | assets/escritorio.jpg | fotografia pública do Instagram (post 16/12/2024) | JPG 512×640 | Real. |
| Institucional | assets/thais-retrato.webp | retrato original da LP antiga | WebP 620×615 | Recorte sem editar rosto. |
| Contato | assets/perfil.jpg | foto pública atual do Instagram | JPG 150×150 | Real, mantida em escala reduzida. |
| Marca | assets/logo.png | logotipo original da LP antiga | PNG 347×100 | Original. |

## V2 — composição e jornada interativas

- `hero-depth-bg.webp`: cenário limpo em WebP, gerado a partir do mesmo enquadramento da hero.
- `hero-depth-person.webp`: recorte com canal alfa e os pixels do retrato aprovado na V1; a máscara foi produzida a partir do mesmo master, preservando o rosto.
- `processo-analise.webp`, `processo-medidas.webp`, `processo-mediacao.webp`, `processo-acompanhamento.webp`: imagens editoriais conceituais, sem representar clientes/casos reais; quatro cenas distintas.
- `assets/vendor/`: GSAP, ScrollTrigger e ScrollSmoother da configuração de referência; cabeçalhos de licença preservados.


## V8 — arte caligráfica independente
- `assets/hero-signature.svg`: arte decorativa “Dra. Thais”, 1280×510, vetorizada a partir da fonte Mea Culpa (Google Fonts, SIL OFL; https://github.com/googlefonts/mea-culpa), com composição, inclinação, arremate e gradação cobre próprios. Não representa autógrafo da advogada. Sem texto dinâmico ou dependência de fonte externa.
- `assets/hero-signature-mask.png`: máscara alfa de proteção do retrato no mobile; 690×941, derivada do plano de recorte da V2 e registrada no crop vertical já existente (x=898, altura 941), com margem de proteção do contorno. Nenhum pixel da foto de origem foi regravado.

## V9
- Grafismo e máscara exclusivos da V8 foram desativados por solicitação do usuário; permanecem no histórico e não são mais carregados pela página.

## V10 — filme do manifesto
- `assets/manifesto-hands-scroll.mp4`: vídeo fornecido pelo usuário (287225.mp4), otimizado para scrub; H.264, 540×960, 24 fps, 240 quadros, 10 s, sem áudio, keyframes a cada 6 quadros, faststart, 910.263 bytes.
- `assets/manifesto-hands-poster.webp`: primeiro quadro do vídeo, 720×1280, WebP; fallback visual e de movimento reduzido.

## V11 — versão horizontal do filme
- `assets/manifesto-hands-desktop.mp4`: vídeo fornecido pelo usuário (287226.mp4), H.264, 960×540 (16:9), 24 fps, 240 quadros, 10 s, sem áudio, keyframes a cada 6 quadros, faststart, 836.427 bytes. Selecionado em telas a partir de 900 px; o arquivo vertical da V10 continua no mobile.
- `assets/manifesto-hands-desktop-poster.webp`: primeiro quadro do vídeo horizontal, WebP 1280×720, fallback para desktop.
