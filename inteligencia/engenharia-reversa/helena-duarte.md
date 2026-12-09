# Helena Duarte — mapa estático V2
Projeto conceitual imersivo. Fonte: `sites-completos/helena-duarte/`.

| Seção / seletor | Função e composição | Assets / slots | Motion e mobile |
|---|---|---|---|
| `.hero` | Headline HTML, CTA e retrato sobre diagonal ácida | `retrato-hero-v2.png` 1122×1402 RGBA; `foto-hero.webp`; textura `grain.webp` | entrada por linha, parallax de cursor, orbit, quadro flutuante; empilhamento mobile |
| `.marquee` | Faixa editorial | Texto HTML | loop CSS, reduced motion |
| `.pin-scene` | Viewfinder de abertura | `palco.webp` como fundo | sticky, escala/rotação e posição controladas por scroll; proporção mobile distinta |
| `.coverage` | Três perspectivas documentais | `som.webp`, `coxia.webp`, `palco.webp` | cards rotacionados, reveal sequencial e tilt desktop; uma coluna mobile |
| `.film-scene` | Tira de filme narrativa | Reutiliza `coxia`, `palco`, `bastidores`, `som`, `foto-hero` | deslocamento horizontal proporcional ao scroll; fallback reduzido |
| `.process` | Seis etapas | `processo-1.webp` a `processo-6.webp` | reveal e escala de mídia; grid 3/2/1 |
| `.backstage` | Texto editorial e polaroid | `bastidores.webp` | revelação reversível por palavra, parallax; empilha no mobile |
| `.contact` | Formato, briefing e fechamento | `retrato-final-v2.png` 1122×1402 RGBA | parallax do retrato, sobreposição de barra escura; retrato abaixo do formulário no mobile |

Tokens: amarelo ácido #d8ff00, preto #101010, papel #eeede5; tipografia HTML sans-serif, sem stroke artificial. `css/style.css` e `js/motion.js` são a fonte de verdade. O formulário funciona localmente; não há integração de leads. O controle de scroll usa requestAnimationFrame, IntersectionObserver e preferência de movimento reduzido. Não há variantes fotográficas mobile independentes; os mesmos masters são reenquadrados por CSS. As imagens de palco são conceituais, não provas comerciais. Mapa estático; FPS e publicação não verificados.
