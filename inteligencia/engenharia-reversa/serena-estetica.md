# Serena — Estética — Engenharia reversa e implementação

- ID: `serena-estetica`
- Fonte: [`sites-completos/serena-estetica/`](https://github.com/thetx16/sites/tree/ae67e47805ee6c5a848a5f62afd22bd88b7761fa/sites-completos/serena-estetica)
- [Prévia](https://sites-five-opal.vercel.app/sites-completos/serena-estetica/)
- Commit analisado: `ae67e47805ee6c5a848a5f62afd22bd88b7761fa`
- Árvore da referência: `4a4790895257834f703487c93dc80b34c5b63491`
- Perfil: Estrutural/dinâmico leve
- Reutilizar para: Editorial clean, carrossel de prova, serviços e preços por grupos, modal de mensagem.

Método: leitura estática do entry e arquivos de autoria/trechos de efeitos relevantes. Não implica teste visual, benchmark ou validação de integrações. A copy é decomposta por função e sequência, sem reproduzir textos comerciais integralmente. Exemplos de assets são caminhos de referência, não autorização de uso. Para adaptar, leia somente os seletores/módulos indicados; se a árvore do código mudou, revise o guia da parte afetada. Não execute scripts comerciais de origem durante análise.

## Layout e conteúdo
A raiz publica build Vite; código de autoria em codigo-fonte/src/Serena.jsx, content.js e styles.css. React e @phosphor-icons/react. Manrope Variable; papel #f9f8f4, tinta #292722, dourado #795d37 e gradiente metálico. Hero em container com texto e retrato. Componentes Header, Hero, Results, Treatments, FeaturedPackage, Prices, About, FAQ, Contact; seguir a ordem do render principal ao adaptar. A copy centra autocuidado e acolhimento: promessa pessoal → relatos ilustrativos → três famílias de cuidados → pacote → valores → profissional → dúvidas → mensagem. content.js separa business, serviceGroups, featuredPackage, testimonials, faqs e formatPrice. Marca, profissional, preços e depoimentos são fictícios no próprio código; não representar como reais.

## Interações
ResultsCarousel usa refs/estado, medição, auto-scroll via RAF, IntersectionObserver, pausa e drag, teclado e reduced-motion. ResultCard e clones permitem trilha circular; manter foco e aria-hidden nos duplicados. FAQ usa botão aria-expanded/aria-controls e estado openIndex. Contact prepara mensagem local, com função copy, modal e Escape; não agenda nem envia dados. Sem GSAP no código de autoria examinado. CSS breakpoints 1100/820/620/390; sem keyframes explícitos no CSS analisado. Estética vem de grid, tipografia, recortes e transições controladas, não de scroll pesado.

## Implementação e assets
Separar dados de serviços dos componentes para atualização, adaptar marca e copy, criar grupos e pacote com valores aprovados. Produzir retrato editorial e fotos de tratamentos/ambiente, retratos autorizados para relatos reais (ou marcar fictícios), manter proporções. Reutilizar componente React se stack compatível; caso HTML, portar contratos de estado, não o bundle minificado. Verificar carrossel em touch/teclado, FAQ e modal, reduzido e contraste. Abrir codigo-fonte/package.json antes de alterar dependências.

## Checklist antes de entrega
- Conferir conteúdo e dados do cliente, direitos de assets, destinos de CTA e licenças.
- Abrir apenas arquivos de implementação relevantes, adaptar tokens/seletores, evitar bibliotecas duplicadas.
- Conferir desktop/mobile, altura curta, teclado, reduced-motion, fallback sem JS e console quando aplicável; não declarar teste não realizado.
- Registrar IDs e caminhos usados no projeto de destino e, após entrega efetiva, no registro de inteligência.
