# Serra Clara — Pousada — Engenharia reversa e implementação

- ID: `pousada-serra-clara`
- Fonte: [`sites-completos/pousada-serra-clara/`](https://github.com/thetx16/sites/tree/ae67e47805ee6c5a848a5f62afd22bd88b7761fa/sites-completos/pousada-serra-clara)
- [Prévia](https://sites-five-opal.vercel.app/sites-completos/pousada-serra-clara/)
- Commit analisado: `ae67e47805ee6c5a848a5f62afd22bd88b7761fa`
- Árvore da referência: `7a329641024a2b77da06d60c94cd37621ea247e1`
- Perfil: Estrutural com motion leve
- Reutilizar para: Hospitalidade, hero editorial com cartão de oferta, catálogo de acomodações e reserva simples.

Método: leitura estática do entry e arquivos de autoria/trechos de efeitos relevantes. Não implica teste visual, benchmark ou validação de integrações. A copy é decomposta por função e sequência, sem reproduzir textos comerciais integralmente. Exemplos de assets são caminhos de referência, não autorização de uso. Para adaptar, leia somente os seletores/módulos indicados; se a árvore do código mudou, revise o guia da parte afetada. Não execute scripts comerciais de origem durante análise.

## Layout e copy
HTML estático; css/estilo.css, js/main.js. Instrument Serif + Schibsted Grotesk. Linho #f1ece3, papel #f8f5ef, areia #e6dccb, musgo #4c5a36 e âmbar #d9a05b. Container 1280px; respiro clamp(88px,11vw,160px); raio 30/20px. Hero de foto paisagística em moldura, título assimétrico grande (clamp 64px,11.4vw,184px), texto curto e cartão de preço destacado.
Ordem: #inicio (promessa de desacelerar) → #pousada (contexto) → #suites (quatro categorias) → #experiencias (café, trilhas, lareira) → #galeria → #reservar (três etapas via mensagem) → #politicas (expectativas e regras) → #depoimentos → #chegar → .chamada (CTA final) → rodapé. A copy vende sensação antes de características, depois explicita reserva, políticas e localização. Preços, disponibilidade e relatos precisam de dados do novo cliente.

## Efeitos
.hero__foto escala 1.06 e anima respira por 2,4s. JS aplica is-pronto em dois RAF; alterna is-rolou/passou-hero; menu mobile is-aberto; IntersectionObserver revela .revela e contador. CSS declara corre e pulsa (verificar uso no seletor). Superfícies papel, escuro, areia alternam por seção. Sem GSAP no entry. Breakpoints 1080/900/640; cartão vira grid compacto, coordenadas somem, hero mobile mínimo 680px. Reduced-motion e fallback sem IO.

## Guia de implementação
Usar como base para hotel, turismo, serviço premium ou experiência: hero com cartão de oferta → cards → experiências → galeria → passos → políticas → prova → contato. Assets: img/serra.webp, detalhe-800.webp, suite-clara/classica/jardim/mirante-800.webp, jantar-800.webp, paisagem secundária; adequar enquadramento e proporção ao slot. Construir CSS responsivo primeiro, depois observer/reveals e navegação. Validar em viewport baixo, teclado, carregamento de foto e destinos de reserva. Código identificado como Upward; licença deve ser verificada antes de copiar literalmente; não republicar template restrito nem reaproveitar dados comerciais.

## Checklist antes de entrega
- Conferir conteúdo e dados do cliente, direitos de assets, destinos de CTA e licenças.
- Abrir apenas arquivos de implementação relevantes, adaptar tokens/seletores, evitar bibliotecas duplicadas.
- Conferir desktop/mobile, altura curta, teclado, reduced-motion, fallback sem JS e console quando aplicável; não declarar teste não realizado.
- Registrar IDs e caminhos usados no projeto de destino e, após entrega efetiva, no registro de inteligência.
