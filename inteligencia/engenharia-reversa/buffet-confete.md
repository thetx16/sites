# Confete — Buffet — Engenharia reversa e implementação

- ID: `buffet-confete`
- Fonte: [`sites-completos/buffet-confete/`](https://github.com/thetx16/sites/tree/ae67e47805ee6c5a848a5f62afd22bd88b7761fa/sites-completos/buffet-confete)
- [Prévia](https://sites-five-opal.vercel.app/sites-completos/buffet-confete/)
- Commit analisado: `ae67e47805ee6c5a848a5f62afd22bd88b7761fa`
- Árvore da referência: `7216e3d971693c51c6dac536911638dd538a0730`
- Perfil: Estrutural com motion leve
- Reutilizar para: LP comercial de eventos, hero central fotográfica, tipografia híbrida e narrativa de visita.

Método: leitura estática do entry e arquivos de autoria/trechos de efeitos relevantes. Não implica teste visual, benchmark ou validação de integrações. A copy é decomposta por função e sequência, sem reproduzir textos comerciais integralmente. Exemplos de assets são caminhos de referência, não autorização de uso. Para adaptar, leia somente os seletores/módulos indicados; se a árvore do código mudou, revise o guia da parte afetada. Não execute scripts comerciais de origem durante análise.

## Layout e copy
HTML estático com css/estilo.css e js/main.js. Bricolage Grotesque e Instrument Serif; creme #f6f0e6, papel #fffaf2, coral #ff6a4a, tinta #1f1612, ouro #e3b65c. Container 1240px, respiro clamp(84px,10vw,140px), raios 28/20px. Hero em moldura com foto absoluta, véu, título central grande com ênfase serifada, lead, dois CTAs e fatos. Cabeçalho/nav, hero #inicio → #festas (quatro categorias de eventos) → #espaco (salão/jardim) → #cardapios (salgados, doces, bebidas, fundo escuro) → #decoracao → #como-funciona (visita, orçamento, degustação, contrato) → #depoimentos → #duvidas → #agendar → #endereco → rodapé. A narrativa vende tranquilidade: promessa emocional, adequação ao tipo de evento, infraestrutura, serviço, processo, prova e visita. Substituir todos os fatos e relatos por dados autorizados.

## Efeitos e transições
- .hero__moldura/.hero__foto/.hero__veu/.hero__conteudo: camada fotográfica e contraste, hero-zoom 2,4s partindo de 1.06; CSS declara cair, surgir, faixa e pulso. Verificar seletor de aplicação antes de reutilizar cada keyframe.
- js/main.js: estado is-rolou após 0,6 altura de viewport, toggle is-aberto, navegação mobile; IntersectionObserver aplica is-visivel a .revela, contador animado por RAF e fallback sem IO; reduced-motion. Não exige GSAP.
- Alternância de superfícies secao--papel e secao--escura; não presumir transição cromática contínua.
- Mobile: breakpoints 1080/860/560, hero com moldura menor, título 40–60px em faixa estreita, CTAs empilhados; wrap com margens laterais menores.

## Implementar em outro nicho
Recriar a moldura, hierarquia de títulos, cards de categorias com fotos proporcionais, vitrine de serviços, quatro passos e conversão. Assets: img/hero.webp, infantil-800.webp, quinze-800.webp, casamento-800.webp, corporativo-800.webp, jardim-800.webp e decoracao-800.webp como papéis de imagem, não como autorização de uso. Fotos próprias de ambiente e categorias; sobreposição de grão pode ser produzida localmente. Testar CTA, menu, contraste e reveal. Código contém identificação Upward; consultar licença antes de reutilização literal, não redistribuir template restrito; produzir implementação própria quando necessário. Não copiar destino WhatsApp.

## Checklist antes de entrega
- Conferir conteúdo e dados do cliente, direitos de assets, destinos de CTA e licenças.
- Abrir apenas arquivos de implementação relevantes, adaptar tokens/seletores, evitar bibliotecas duplicadas.
- Conferir desktop/mobile, altura curta, teclado, reduced-motion, fallback sem JS e console quando aplicável; não declarar teste não realizado.
- Registrar IDs e caminhos usados no projeto de destino e, após entrega efetiva, no registro de inteligência.
