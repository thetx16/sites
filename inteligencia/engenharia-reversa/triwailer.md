# Trier Wailer — Atelier — Engenharia reversa e implementação

- ID: `triwailer`
- Fonte: [`sites-completos/triwailer/`](https://github.com/thetx16/sites/tree/ae67e47805ee6c5a848a5f62afd22bd88b7761fa/sites-completos/triwailer)
- [Prévia](https://sites-five-opal.vercel.app/sites-completos/triwailer/)
- Commit analisado: `ae67e47805ee6c5a848a5f62afd22bd88b7761fa`
- Árvore da referência: `cea13d3df3b1b3951b18aac79b54d3369ff90063`
- Perfil: Imersivo
- Reutilizar para: Hero óptica multicamadas, abertura cinematográfica de logo, digitação por scroll, transição cromática e carrossel em arco.

Método: leitura estática do entry e arquivos de autoria/trechos de efeitos relevantes. Não implica teste visual, benchmark ou validação de integrações. A copy é decomposta por função e sequência, sem reproduzir textos comerciais integralmente. Exemplos de assets são caminhos de referência, não autorização de uso. Para adaptar, leia somente os seletores/módulos indicados; se a árvore do código mudou, revise o guia da parte afetada. Não execute scripts comerciais de origem durante análise.

## Layout e copy
index.html combina CSS/JS separados e muitos patches inline. Instrument Serif + Bricolage Grotesque; tinta #171210, papel #f7f0e6, marfim #eee4d7, dourado #ab8c32. Hero com três planos; composições editoriais claro/escuro, detalhes de tecido e tipografia serifada. Ordem: #hero (vestido sob medida) → #para-quem (personalização e identificação) → #experiencia (cinco etapas) → #diferencial (cinco benefícios, noivas) → #galeria → #manifesto → #tranquilidade (reviews) → #historia → #agenda (tempo/ateliês) → #curadoria (alternativa a prazo curto) → #perguntas → #agendar (seis perguntas de qualificação) → #rodape. Narrativa: exclusividade, experiência, prova visual, confiança, prazo e agendamento. Não copiar depoimentos, orçamento, contatos ou promessas.

## Mapa dos efeitos e transições
- css/hero-3d.css, js/hero-3d.js: .plane--background/.plane--bride e foreground, window.HERO_CONFIG; ponteiro fino, medida da cena, IO, pausa fora da tela/aba/intro e em scroll touch; evita conflito com logo/rosto. Assets assets/hero/background.webp, bride.webp, foreground.webp. index também referencia variantes mobile HD; verificar existência na árvore e fallback antes de usar (nem toda URL de preload é prova de arquivo presente).
- css/intro.css, js/intro.js?v=27: desenho de assinatura e wordmark, medição do SVG, overlay opaco durante fontes/layout, zoom/defocus contínuo, bounded wait e eventos trier:intro-prepare/layout/end; GSAP com fallback CSS. Usar logo vetorial autorizada.
- js/editorial-v7.js + css/editorial-v7.css: ScrollTrigger/ScrollSmoother desktop, native touch; .v7-reveal em textos/elementos independentes, não opacity no ancestral de split text; refresh controlado.
- index inline tw-safe-reveals-v11: divisão e progresso de texto, mobileProgress/mobileCustomProgress, paint; preservar layout e semântica, leitura reversível no trecho sincronizado. Inline tw-immersive-motion-v8 + tw-desktop-canvas-v49 + tw-mobile-scroll-v32 + tw-mobile-performance-v30: superfícies fixas, canvas cromático, contraste/scroll estável, reduzir repaints. Outros patches: tw-cinematic-scroll-v9, tw-reveal-lens-v13, tw-footer-handoff-v19, tw-atmosphere-v23, tw-manifesto-auto-lens-v43 e tw-curadoria-croqui-v48-js. Localizar pelo ID e observar a cascata final; não copiar todos os patches cumulativos.
- js/experience-steps.js + css/experience-steps.css: coluna visual, fotos por etapa, rail/fill e saltos manuais; decode antes da troca; ticker só visível. benefits-cards.js/css: seleção de noivas por dots/teclado, prewarm e parallax, pausa fora da tela. gallery-ribbon.js/css: perspectiva (centro maior, bordas menores), loop fora do campo, drag/teclado, resize/IO e limitação mobile. review-stack.js/css: mede texto e deck, modo desktop ≥901/altura≥600, fallback em fluxo.
- experience-flow.js/css: FAQ e formulário multi-etapas, picker mês/ano, progresso chega a 100% só na submissão válida. Página obrigado e privacidade separadas. Atenção: entry ainda referencia widget NPS externo e lista GSAP/intro em mais de um ponto; não transplantar integrações ou duplicações.

## Assets e implementação
Separar fundo/noiva/primeiro plano no mesmo enquadramento, logo SVG, fotos verticais recortadas para benefícios e fotos/miniaturas de vestidos para galeria. Recriar base editorial e estado estático; escolher um efeito por vez, importar dependências uma só vez; adaptar slots sem achatar camadas. Verificar mobile e scroll invertido, text split sem reflow, LCP/poster, restauração de foco e intro sem travar rolagem. Não transportar formulário ativo, NPS ou config.js. Este guia é mapa das implementações atuais, não auditoria de cada patch inline ou cálculo de performance.

## Checklist antes de entrega
- Conferir conteúdo e dados do cliente, direitos de assets, destinos de CTA e licenças.
- Abrir apenas arquivos de implementação relevantes, adaptar tokens/seletores, evitar bibliotecas duplicadas.
- Conferir desktop/mobile, altura curta, teclado, reduced-motion, fallback sem JS e console quando aplicável; não declarar teste não realizado.
- Registrar IDs e caminhos usados no projeto de destino e, após entrega efetiva, no registro de inteligência.
