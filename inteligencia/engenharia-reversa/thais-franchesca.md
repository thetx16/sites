# Direito de Família — Thais Franchesca (V17)

- ID: `thais-franchesca`
- Código: `landing-page/thais-franchesca/`
- Prévia: `/landing-page/thais-franchesca/`
- Árvore analisada: `b5e88761f0ddb61c8fc59de94c72029a6caae90d`
- Último commit da pasta: `c114df30aaf48a139a000e6e8b08230382a1c0d8`
- Escopo: análise estática do runtime existente, documentação de implementação e inventário de assets (sem validação visual ou deploy neste cadastro).

## Estrutura e função narrativa

| Seção / seletor | Função e composição | Motion / comportamento |
|---|---|---|
| `.hero`, `.hero-frame`, `.hero-depth` | Retrato editorial, logo, identificação profissional, headline, explicação e CTA; marca integrada na copy desktop, menu apenas mobile. | Pin/scrub de escala do frame no desktop; superfície óptica com fundo e recorte, coordenadas diferenciais do ponteiro; mobile com master vertical e transição de enquadramento. |
| `#atuacao .services-scene` | Introdução e cinco cards de áreas com ícones vetoriais originais, texto e CTA; controles laterais. | Seção de altura calculada = cena + distância real de scrollLeft. Desktop compensa a posição do ScrollSmoother por translate3d; mobile sticky nativo. Controles/teclado navegam pela posição vertical, liberação ao último card e reversão. Fallback manual quando não cabe na viewport. |
| `#processo .process-grid` | Introdução, foto de etapa, rail, cinco passos e conclusão editorial. | Foto fixa desktop com ScrollTrigger, sticky nativo mobile; crossfade das imagens e texto/linha por progresso; palavra final reversível. |
| `.manifesto`, `.manifesto-frame` | Cena emocional com texto e fundo de mãos. | Expansão, digitação e retração por timeline; vídeo pausado com seek mapeado aos 240 quadros; fonte horizontal a partir de 900 px e vertical abaixo; poster e carregamento na aproximação. A timeline encerra no último quadro, reverte no scroll inverso. |
| `#sobre` | Retrato profissional e apresentação. | Revelação tipográfica, movimento leve na imagem, transição de paleta. |
| `#duvidas .faq-grid` | Intro editorial e oito perguntas em cartões. | Intro acompanha viewport no desktop, limitada ao grid; perguntas sempre legíveis; details/summary e WAAPI para altura/opacidade, uma resposta por vez. |
| `#contato`, rodapé | CTA informativo, ficha profissional, logo e credenciais. | CTA magnético, botão WhatsApp fixo, digitação do rodapé finaliza por tempo mesmo no fim da página. |

## Arquitetura técnica

`index.html`: HTML estático sem framework, estrutura semântica, ícones SVG inline, links de ação.
`style.css`: variáveis marfim, cobre, marrom; Instrument Serif e DM Sans, tokens responsivos e preferências de movimento reduzido.
`app.js`: GSAP/ScrollTrigger (hero, manifesto e jornada), ScrollSmoother desktop; touch com scroll nativo. O ticker sincroniza cena de serviços, tema contínuo, progresso da jornada e revelação de texto.
`assets/vendor/`: GSAP, ScrollTrigger e ScrollSmoother locais; cabeçalhos de licença preservados. Não transferir bibliotecas ou ativos fora dos termos aplicáveis.
A paleta é calculada a partir das fronteiras das cenas, com três superfícies e troca de contraste. Links, setas, foco de teclado, feedback de clique e fallback de movimento reduzido foram implementados. Não há formulário nem envio automático de mensagens.

## Mapa de decomposição visual e produção (V2)

| Slot | Arquivos existentes | Masters e direção de produção |
|---|---|---|
| Hero desktop | `hero.webp`, `hero-depth-bg.webp`, `hero-depth-person.webp` | 1600×900 no master atual; cenário sem pessoa, retrato recortado com alfa, alinhamento exato, layers independentes; texto sobre área livre à esquerda. |
| Hero mobile | `hero-mobile.webp` | 690×941; versão vertical, preservar busto/rosto e área de texto abaixo. |
| Logo | `logo.png` | Original 347×100; integrar à copy com contraste, sem alterar identidade. |
| Cards | SVG inline em `.service-icon` | Cinco ícones de traço, 32×32 viewBox; ações com seta canônica. Sem imagens adicionais. |
| Jornada | `escritorio.jpg` e `processo-{analise,medidas,mediacao,acompanhamento}.webp` | Cinco cenas independentes coerentes, fotos editoriais e conceituais, proporção adaptada via object-fit. |
| Filme desktop | `manifesto-hands-desktop.mp4`, `manifesto-hands-desktop-poster.webp` | 960×540, 10 s, 24 fps, 240 quadros, 836.427 bytes, H.264 sem áudio, keyframes a cada 0,25 s; poster 1280×720. |
| Filme mobile | `manifesto-hands-scroll.mp4`, `manifesto-hands-poster.webp` | 540×960, 10 s, 24 fps, 240 quadros, 910.263 bytes, H.264 sem áudio, keyframes a cada 0,25 s; poster 720×1280. Mesma narrativa em enquadramento vertical independente. |
| Sobre e contato | `thais-retrato.webp`, `perfil.jpg` | Retratos do projeto, sem reaproveitar rostos ou dados de cliente em novo negócio. |

O inventário histórico `ASSETS.md` documenta a origem e pendências; o fundo estático `familia.webp` e grafismo V8 não são mais o runtime do manifesto/hero. A miniatura do catálogo é um poster derivado da hero, não uma captura do layout; a prévia interativa usa a própria página.

## Adaptação a outro nicho

Consulte os efeitos, não copie a marca, a pessoa, as imagens ou o conteúdo jurídico. Reconstrua os slots fotográficos para o novo briefing e mantenha o ritmo de scroll conforme altura e largura reais. Garanta que cenas fixadas liberem naturalmente, que o vídeo termine no último quadro, que texto e ações estejam legíveis sem animação e que controles manuais sejam acessíveis. Revisar conteúdo, direitos de ativos e fidelidade ao retrato antes de uso comercial. Não há verificação de comportamento em navegador neste guia.

## V17 — transição contínua
A faixa de tópicos foi removida; a cena de serviços desktop/mobile é transparente e herda a paleta global do canvas. O blend tem distância máxima de 420px/45% da viewport, limitada pela geometria das cenas adjacentes; não há fundo rígido na passagem hero → áreas de atuação.
