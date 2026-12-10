# C’Alma — Chocolates — Engenharia reversa V2

- ID: `calma-chocolates`
- Fonte: [código](https://github.com/thetx16/sites/tree/680eb3ab635e5d1abaeafb46ced19fc2b0dc27ab/sites-completos/calma-chocolates)
- Commit: `680eb3ab635e5d1abaeafb46ced19fc2b0dc27ab`
- Árvore: `8419723b62d8edd6daa1fecf80a98370221b8e8b`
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

## Revisão de copy — V2
Foco em compra direta: headline identifica kits de Natal, guia de escolha e descrições mais curtas, CTAs explícitos por produto, história e processo condensados, FAQ direto. Redução aproximada de 40% no texto (contagem estática do HTML, excluindo depoimentos ocultos); links, preços e listas de conteúdo dos kits comparados sem diferenças. CSS, JS e fotos não alterados. Revisão visual e validação de checkout externo não executadas nesta etapa.
