# C’Alma — Chocolates — Engenharia reversa V2

- ID: `calma-chocolates`
- Fonte: [código](https://github.com/thetx16/sites/tree/e8335244448e7371105998fd170cef23b024f6fa/sites-completos/calma-chocolates)
- Commit: `e8335244448e7371105998fd170cef23b024f6fa`
- Árvore: `268e3a0bc8b935b8c2288ad4431f2f89988c98bc`
- Referência modelada: `pousada-serra-clara`; implementação própria, sem copiar código do template.
- Perfil: estrutural com motion leve. HTML/CSS/JS; prévia em construção com noindex.

## Layout e narrativa
Hero com moldura, fotografia de produto, título editorial e oferta; guia de presentes, três kits, personalização, história, processo, prêmios, opções complementares, entrega, FAQ, CTA final e rodapé. Depoimentos ocultos até aprovação. Navegação por âncoras e CTA mobile contextual. Não reutilizar dados comerciais, preços, marca, fotos ou URLs de compra em outros clientes.

## Código e efeitos
- `index.html`: .masthead, .hero, .gift-guide, .story, .craft, .awards, .delivery, .faq, .closing.
- `css/base.css` e `css/redesign.css`: identidade verde/vinho/dourado, composição editorial, fotografia em moldura, grids e CTA pill; regras responsivas e prefers-reduced-motion. Fontes originais incorporadas no CSS.
- `js/main.js`: menu mobile com Escape e clique externo; estado is-scrolled após 50px; IntersectionObserver de fallback para entradas quando GSAP ou plugins não estão disponíveis; .mobile-action oculta na hero/CTA final e fora do breakpoint 800px.
- FAQ e detalhes dos produtos usam elementos nativos; manter fallback sem JS.
- Validação original em Chromium na versão autônoma a 320, 390, 820 e 1440px; não equivale a teste do checkout externo.

## Mapa de produção V2
Medidas reais verificadas na entrega, nomes dos arquivos em assets/. Derivar variantes do mesmo master, sem duplicação.

| Slot | Masters | Arquivos e resolução | Mobile / direção |
|---|---|---|---|
| Hero | 1 | foto de kit 1024×684; variante 560w | fotografia acima do texto; preservar produto |
| Kits | 3 | kit-calma, kit-pausa, kit-identidades 1024×684; variantes 560×374 | preservar embalagem; grid empilhado |
| História | 2 | ariana-cacau 1200×801 + 640×427; ariana-chocolates 560×556 | retrato e cena; crop responsivo |
| Processo | 2 | chocolate-origem 1200×802 + 640×428; chocolate-producao 864×540 | fotos reais |
| Sabores | 2 | coco-cafe e pastelinho-goias 688×1030 | vertical |
| Complementares | 2 | kit-premiados e kit-cerrado 1024×684 | reutilizar masters |
| Presente | 1 | presente-natal 744×748 | quadrado |
| Identidade | 2 | marca 271×146, marca-selo 163×164 | preservar proporção |

Não gerar assets quando houver fotos reais autorizadas. Usar o inventário ASSETS.md local para confirmar os slots; adaptar copy e links ao negócio de destino. Sem novos assets obrigatórios; depoimentos reais pendentes.

## Revisão de copy — V2
Foco em compra direta: headline identifica kits de Natal, guia de escolha e descrições mais curtas, CTAs explícitos por produto, história e processo condensados, FAQ direto. Redução aproximada de 40% no texto (contagem estática do HTML, excluindo depoimentos ocultos); links, preços e listas de conteúdo dos kits comparados sem diferenças. CSS, JS e fotos não alterados. Revisão visual e validação de checkout externo não executadas nesta etapa.

## V3 — GSAP local e interações
Origem: `ouze-2/js/site-v27.js` e `ouze-2/js/vendor/` no commit `e04767d180223ccaf820f6df9c46215577fab3bc`. Reutilizados os três blobs GSAP, ScrollTrigger e ScrollToPlugin 3.13.0, com avisos de licença preservados (120.651 bytes). `js/motion-v3.js` adapta rolagem de âncoras com offset do cabeçalho e cancelamento por gesto; roda suavizada apenas em mouse desktop, toque e deltas pequenos nativos. Entradas únicas sob demanda, deslocamento de 12–22px e opacidade inicial 0,78; hero com sequência breve. FAQ agrupado e detalhes de kits usam altura animada com tratamento de cliques sucessivos e limpeza de estilos. Feedback de pressão sem atrasar CTA. Respeita reduced motion, sem scroll container artificial, sem alterar fotos ou copy. `css/motion-v3.css` evita duplicar as animações CSS da hero e o smooth scroll nativo. Sintaxe do novo JS e identidade textual verificadas; teste real de interação em navegador ainda pendente.

## V4 — Black glass e hero panorâmica
`css/black-v4.css` aplica paleta black quente, superfícies translúcidas, blur seletivo no cabeçalho e oferta, CTA dourado e contraste tipográfico. `js/spotlight-v4.js` adapta `cards-holofote` (commit ca0a2a111ec630e236b451f097ca8e61c2654af5) com iluminação compartilhada, borda mascarada, IntersectionObserver, atualizações por evento a ~30 fps e estado estático para touch/reduced motion. Sem loop ambiente. Hero IA panorâmica `assets/hero-v4.webp` 1672×941 (188158 bytes); variante recortada `hero-v4-mobile.webp` 1000×736 (107810 bytes), ambas derivadas da imagem escolhida pelo usuário. Picture responsivo a 1050px. Desktop: fotografia integral e gradiente contínuo, copy e oferta à esquerda. Mobile: fotografia acima, fusão inferior com fundo escuro. Recriação ilustrativa; fidelidade dos rótulos não certificada. As fotos reais dos kits e demais seções foram preservadas. GSAP V3, preços e links intactos. Sintaxe e hashes verificados; validação visual em navegador pendente.
