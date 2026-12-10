# C’Alma — Chocolates — Engenharia reversa V2

- ID: `calma-chocolates`
- Fonte: [código](https://github.com/thetx16/sites/tree/edcf35a97e870cc99703ccf41bad6621c9e3ee69/sites-completos/calma-chocolates)
- Commit: `edcf35a97e870cc99703ccf41bad6621c9e3ee69`
- Árvore: `d1610ec099379c141899fc79cbd690fce8941608`
- Referência modelada: `pousada-serra-clara`; implementação própria, sem copiar código do template.
- Perfil: estrutural com motion leve. HTML/CSS/JS; prévia em construção com noindex.

## Layout e narrativa
Hero com moldura, fotografia de produto, título editorial e oferta; guia de presentes, três kits, personalização, história, processo, prêmios, opções complementares, entrega, FAQ, CTA final e rodapé. Depoimentos ocultos até aprovação. Navegação por âncoras e CTA mobile contextual. Não reutilizar dados comerciais, preços, marca, fotos ou URLs de compra em outros clientes.

## Código e efeitos
- `index.html`: .masthead, .hero, .gift-guide, .story, .craft, .awards, .delivery, .faq, .closing.
- `css/base.css` e `css/redesign.css`: identidade verde/vinho/dourado, composição editorial, fotografia em moldura, grids e CTA pill; regras responsivas e prefers-reduced-motion. Fontes originais incorporadas no CSS.
- `js/main.js`: menu mobile com Escape e clique externo; estado is-scrolled após 50px; IntersectionObserver para revelar .guide-links li, .kit-photo, .story-photos, .craft-photos, .awards-photos, .moment e .delivery-steps; .mobile-action oculta na hero/CTA final e fora do breakpoint 800px.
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
