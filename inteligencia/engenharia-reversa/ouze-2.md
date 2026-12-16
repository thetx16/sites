# OUZE-2 — Engenharia reversa e implementação

- ID: `ouze-2` — LP11, variação V2 (pacote V8), finalizada conforme confirmação do usuário.
- Fonte: `sites-completos/ouze-2/`
- Commit de origem: `a4fa8b00119c4af645e4c85a0d18fb26f5cb3023`
- Árvore: `98889fbf8c41d21eedacddc9b9524ffff74b5224`
- Prévia: https://sites-five-opal.vercel.app/sites-completos/ouze-2/
- Referência estrutural: Fastnet. Efeitos selecionados: Trier Wailer, New Moblly CTA, Cards Holofote e OUZE.

## Arquitetura e movimento
HTML/CSS/JS nativo. Entrada index.html; runtime css/site-v27.min.css e js/site-v27.js. Hero responsiva, abertura SVG, quatro capítulos reversíveis, faixa comercial, projeto técnico em estados, comparador, portfólio, serviços, diferenciais, processo, formulário, FAQ e fechamento. Modo dia/noite, scroll nativo, holofote por cursor, brilho CTA, progresso e reduced motion. Projeto técnico ilustrativo com geometria 3D procedural e projeção SVG; sem motor WebGL. Formulário demonstrativo sem integração ativa. Noindex.

## Mapa de assets V2
| Slot | Arquivos locais | Direção de reutilização |
|---|---|---|
| Hero | hero-noite.webp, hero-dia.webp, hero-mobile.webp, dia-mobile.webp | Masters diurno/noturno e recortes mobile; preservar área de copy |
| Marca | logo-ouze.webp, logo-ouze-oficial.svg, favicon.svg | WebP na navegação; SVG na abertura |
| Capítulos | hero-dia.webp, hero-noite.webp, fachada-desbotada.webp, fachada-apagada.webp | Estados alinhados e reversíveis |
| Projeto técnico | SVG estático inline + modelScene() no bundle | Maquete conceitual XYZ sem medidas levantadas; nenhuma foto neste quadro |
| Desenho e revelação | SVG inline de 68 paths e hero-noite.webp | Mesmo enquadramento 1672×941, traços sequenciais; asset ilustrativo, par oficial pendente |
| Portfólio | Dados dos casos no HTML | Fotografias oficiais pendentes |
| Serviços | detalhe-acm.webp, detalhe-iluminacao.webp, detalhe-vidro.webp | WebP local |
| FAQ e processo | HTML/CSS/JS | Sem mídia obrigatória |

## Build e validação
Build copia index.html, assets, css e js para as rotas organizada e legada; preserva a OUZE original. A V10 altera somente o runtime da OUZE-2; demais projetos preservados. Testes locais em oito resoluções registrados na etapa anterior; métricas reais e dispositivos físicos não comprovados por este mapa. Não reutilizar contatos, dados comerciais ou integrações de outros clientes.

## Refação V9 — desenho da fachada
Na seção #projeto3d, 15 grupos de traços vetoriais alinhados à fotografia diurna são animados em sequência. Ao terminar o último traço, mantém-se o desenho por 220 ms e então a imagem decodificada é revelada por opacidade em 720 ms, mantendo o desenho como fundo durante a transição. A rolagem não antecipa a revelação inicial; os controles manuais continuam disponíveis e a etapa 01 permite repetir o desenho. No desktop a rolagem alterna os estados diurno/noturno após a sequência. Reduced motion desativa os traçados animados. Sem dependência externa. Teste visual em produção ainda pendente.

## Refação V10 — maquete 3D procedural
Substitui integralmente a sequência de imagens e o traçado V9 no quadro #projeto3d. A câmera usa projeção ortográfica com base em eixos right/up/eye, adaptando o princípio de camera() e box() da referência new-moblly-3d (commit ae67e47805ee6c5a848a5f62afd22bd88b7761fa); não importa seu código comercial, WebGL ou dependências. O volume do prédio, base, painel de comunicação, marquise, revestimento, esquadrias e juntas são definidos em XYZ: 75 faces e 32 linhas de detalhe. Faces visíveis são ordenadas pela profundidade. O desenho conserva aspecto de projeto técnico, com grade e linhas de acento verde. Profundidade e fundos estimados, sem planta executiva. Scroll reversível de 360°, sticky em telas adequadas, fallback estático inline sem JS e controles frontal/perspectiva/lateral. Respeita reduced-motion. Render sob demanda em RAF, sem loop ocioso. Validação executada: sintaxe JS e projeção em 25 ângulos (0°–360°); teste visual em navegador e aparelhos físicos pendente.

## Refação V11 — estabilidade cromática
Desativa a camada de fundo fixa e remove a escrita de --paper durante o scroll; restaura fundos próprios por seção, com tema Dia/Noite manual preservado. Entrada por deslocamento de 8px sem alterar opacidade, excluindo o contêiner sticky do 3D. Capítulos: decodifica a imagem de destino, mantém a imagem anterior opaca sob a nova durante crossfade de 320ms, usa token contra corridas e finaliza a limpeza em 380ms. Mantém textos, assets e geometria V10. Nenhum asset substituído; revisão de imagens permanece em planejamento. Sintaxe JS validada, teste visual em navegador pendente.

## Refação V12 — traçado fiel e revelação por scroll
Substitui o slider em #comparador. Vetor em coordenadas da imagem hero-noite.webp (master 1672×941), contornos arquitetônicos traçados manualmente sobre o master e contornos das letras extraídos por segmentação de cor e aproximação vetorial. 113 paths individuais com comprimento ponderado e stroke-dashoffset normalizado. Imagem e SVG compartilham proporção e enquadramento integral (contain); sem crop do topo. Sticky limitado à seção, com dimensionamento por viewport, scroll reversível: até 76% desenha, 76–81% mantém o vetor completo, 81–100% revela a imagem e remove as linhas. Fallback foto estática sem JS ou com reduced-motion. Só inicia após decode da foto. Bundle versionado e controle manual antigo removido do runtime e fonte. Testes de sintaxe e estado simulado desktop/mobile (avanço, retrocesso, reduced motion) aprovados; renderização visual no browser ainda pendente. Outros blocos e imagens permanecem intactos.

## Refação V13 — refinamento editorial do desenho
Reconstrução de contornos fechados da fachada, marquise, painéis e vidro sobre o master integral. 68 caminhos organizados por estrutura, acabamento e comunicação visual. Remove vegetação, mobiliário e piso; mantém os contornos extraídos das letras reais (6 caminhos da marca). Traço principal 1.75, secundário 1.0, verde da marca 1.8 em coordenadas do SVG. Remove vector-effect não escalável da animação e explicita os estados oculto, parcial e completo (dasharray none), garantindo conclusão integral. Desenho até 72%, pausa visual até 84%, revelação reversível até 100%. Teste simulado confirmou 68/68 traços completos antes de mostrar a foto e retrocesso. Validação visual no navegador pendente. Foto e demais seções preservadas.

## Refação V14 — hero sem sobreposição de marca
Removido o SVG hero-scroll-mark e as escritas de --mark-alpha e --mark-scale durante o scroll, incluindo a medição de geometria exclusiva para o efeito. A abertura SVG, fotografia, copy e demais seções foram preservadas. Sintaxe JS validada; conferência visual no navegador pendente.

## Refação V15 — tipografia e ativação da marca
Substitui 22 contornos irregulares de COMUNICAÇÃO VISUAL por texto SVG em Arial/Helvetica bold, duas linhas, inclinação de -0,15 e revelação por máscara. Preserva os seis contornos aprovados OUZE e aplica preenchimento composto evenodd (vazados preservados). Sequência reversível: arquitetura 0–49%, comunicação 49–56%, marca 56–69%, preenchimento 69–74%, brilho localizado 74–82%, escala 1→1,24→1 em 82–91%, foto 91–100%. Traços concluídos explicitamente antes do preenchimento. Testes simulados de estados, retorno e reduced motion aprovados. Aparência final ainda requer revisão visual em navegador. Sem alterações na hero ou demais seções.

## Refação V16 — finalização automática após gatilho de scroll
Desenho permanece progressivo com scroll até 74% do percurso. Gatilho inicia timeline temporal de 1950ms: preenchimento verde 0–240ms, expansão 1→1,24 e neon localizado 240–770ms, retorno suave 770–1300ms, revelação da foto 1300–1950ms. Neon com duas camadas de drop-shadow, cor verde e intensidade limitada à marca. Sem scroll locking; timeline não é acelerada por rolagem nem reiniciada durante reprodução. Rearme após conclusão e retrocesso abaixo de 54%. RAF somente durante reprodução ou scroll; respeita reduced motion. Testes simulados de scroll parado/rápido e mobile confirmam mesma duração, ordem, finalização, rearme e reduced motion. SVG aprovado preservado. Revisão visual no navegador pendente.

## Refação V17 — cards fotográficos de serviços
Seis imagens geradas e aprovadas para aplicação: servico-acm.webp, servico-letra-caixa.webp, servico-led.webp, servico-totens.webp, servico-sinalizacao.webp, servico-franquias.webp. 1000×800 cada, 379.950 bytes no total, hashes verificados na transferência. Cards full-bleed em proporção 5:4 com altura mínima responsiva; gradiente CSS inferior contínuo, texto HTML e ícones sobrepostos, contraste estável em ambos os temas, lazy loading e alt descritivo. Imagens ilustrativas, com nota de transparência na seção. Identidade dos letreiros gerados não equivale a logo oficial certificada. Outros blocos, JS e V16 preservados. Validação de estrutura e integridade concluída; conferir visual em produção.

## Refação V18 — formulário imersivo multi-etapas
Referências consultadas: triwailer/js/experience-flow.js (progresso 100% após validação, foco e navegação), new-moblly/formulario/index.html (renderização de uma pergunta por etapa e máscara). Adaptação nativa sem importar integrações. Apresentação e fatos comerciais centralizados acima de formulário de largura máxima 680px, fundo estático e leve halo CSS; uma pergunta por vez, seis campos originais nome, whatsapp, empresa, cidade, interesse, investimento, opções e obrigatoriedade preservadas. Progresso inicia 0%, botão Continuar largura integral, Voltar discreto, Enter em inputs, preservação de dados e validação por etapa; DDI +55 tratado, 100% somente após validação final. Sem envio de dados; botão inativo sem JS. Teste simulado das seis etapas, bloqueio vazio/telefone inválido, máscara, retorno e submissão local aprovado. Demais seções e scripts de animação preservados. Conferência visual no navegador pendente.

## Refação V19 — divisória neon no fechamento
Faixa verde #8bf000 de largura integral entre FAQ e seção final, 12px desktop e 8px mobile. Revelação lateral única com transform scaleX em 750ms acionada por IntersectionObserver, sem scroll locking ou loop. Fallback estático para reduced-motion, ausência de JS e acesso direto à seção. Mantém foto, copy, CTA, footer e demais animações. Sintaxe JS e escopo das mudanças verificados; validação visual em navegador pendente.

## Refação V20 — GSAP e responsividade
Referência técnica consultada: sites-completos/fastnet/js/site.js (entradas GSAP e acordeão semântico). Arquivos oficiais de greensock/GSAP tag 3.13.0 em js/vendor: gsap.min.js, ScrollTrigger.min.js, ScrollToPlugin.min.js, carregados localmente em defer, hashes idênticos à origem. Não aplicar ScrollSmoother por wrapper transformado: os capítulos sticky, a órbita 3D e o traçado dependem de scrollY e geometria nativos. ScrollToPlugin amortece passos grandes da roda do mouse no desktop e âncoras, preserva toque, pequenos deltas de trackpad, áreas roláveis, controles e movimento reduzido; cancelamento em interação. Entradas únicas por ScrollTrigger com deslocamento de 8px sem alterar opacidade global. FAQ mantém details/summary, altura animada 440/360ms, indicador +/−, reversão durante animação e limpeza de estilos. Revisões CSS para tablet <=900px, mobile <=700px, telas <=380px e paisagem baixa: colunas, tipografia, formulário, controles, cards, margens e sticky. Sem alteração de conteúdo, fotos, formulário ou lógica das animações especiais. Validação: sintaxe, hashes dos vendors e testes simulados de abertura/fechamento, reversão, scroll e reduced motion. Não constitui teste de renderização em navegador físico; conferência visual ainda pendente.

## Refação V21 — continuidade dos capítulos da fachada
Quatro imagens ilustrativas geradas com composição frontal próxima, exportadas 1280×720 WebP: dia, desbotada, apagada (exposição local reduzida, letreiro sem brilho; iluminação residual ambiental), acesa. 314966 bytes em conjunto. As imagens têm pequenas diferenças inerentes à geração, não são fotografias documentais. Quadro 16:9 com contain e sem filtros, deslocamento ou zoom. Transição CSS de 640ms: imagem anterior permanece opaca até a próxima decodificada entrar; fila mantém apenas último destino durante a transição, evita camadas vazias e piscadas, suporta retorno e reduced motion. Preload por proximidade e fallback estático. GSAP V20 e demais seções preservados. Testes simulados de troca, fila, retrocesso e rótulos aprovados; revisão visual em navegador real pendente.

## Refação V22 — fotos fornecidas de serviços
Cinco WebP do ZIP OUZE-IMAGENS-SERVICOS(1), hashes conferidos; Maranatha (ACM), Pompéia detalhe (letra-caixa) e noturna (luminosos), Oral Sin (totens/rede, recortes distintos) e Vitrine do Mar (sinalização externa). 193.616 bytes sem upscale. Proveniência e limitações em FONTES-SERVICOS-V22.md. Foto de Oral Sin não comprova base independente nem padronização de várias unidades; manter ressalva. Gradiente CSS contínuo fixo, sem filtro, enquadramentos individualizados e largura explícita dos cards para evitar invasão do gap. Grid 3/2/1, sem alterações nas demais seções ou JS. Autorização comercial pendente de confirmação; teste visual em navegador pendente.

## V23–V27 — entrega e sincronização
# OUZE V27 — lp-trasfouse

Copie somente a pasta lp-trasfouse/ para a raiz pública do site do cliente, preservando as demais páginas. HTML estático, sem npm/build. Base: V26, com SVG de WhatsApp reaproveitado da Fastnet, único link wa.me, WebP e GSAP locais.

V27: giro SVG 360° sincronizado ao scroll, sticky em retrato a partir de 480px de altura, gesto horizontal com touch-action:pan-y, limite de aproximadamente 30 atualizações/s no mobile, geometria estável, desenho vetorial com finalização automática de 1,95s, faixa neon e demais efeitos preservados. Sem loop 3D ocioso. Respeita reduced motion. Testes simulados em 360×600, 393×852, 768×1024, 667×375 e 1440×900; testes de desenho e faixa aprovados. Não é medição de FPS ou validação visual em navegador real.

Antes de tráfego: formulário continua demonstrativo e não transmite leads; WhatsApp flutuante permanece operacional como link. Confirmar envio, domínio definitivo/canonical/OG, política de privacidade, autorização de fotos, métricas comerciais e tags de rastreamento. Executar PSI mobile e desktop no domínio final. Nenhuma pontuação medida nesta entrega. A prévia da biblioteca permanece noindex; a cópia para o cliente usa index,follow.

As duas rotas da biblioteca utilizam exatamente a mesma árvore de execução, sem modificar a OUZE original. O guia histórico acima descreve versões anteriores; a abertura em tela cheia foi removida no pacote V23.

## V28 — indicadores de movimentação
Reutilizado o chevron SVG de biblioteca/biblioteca.js (função card, viewBox 115 110 282 292, commit 2b488d5990950e99e4f2eb61de4596fb12a6a88b), sem círculos nos guias e controles do portfólio; direção adaptada por rotação CSS. Hero, maquete, quatro capítulos e sete links de portfólio recebem o mesmo vetor. Mantidos aria-label, áreas de toque, estado disabled e lógica JavaScript. Revisão estática concluída; conferência visual pendente.

## V30 — CTA Pill STEL Energia
Reutilizado `stel-energia-pill` (componentes/botoes/stel-energia-pill/button.css e index.html, commit ef8068cfb1ff5cdda653df9389c05b778a7b3be0). Onze CTAs principais, inclusive continuar e enviar no formulário, adaptados com fundo verde OUZE, cápsula, disco escuro e seta diagonal SVG original rotacionando 45° no hover/foco/toque. Sem JS adicional, sem fonte externa; removido brilho duplicado nesses CTAs. Áreas de toque e larguras responsivas preservadas, reduced motion e estado disabled. WhatsApp, controles do carrossel, textos, links, assets e demais scripts preservados. Revisão estática concluída; validação visual pendente.

## V31 — CTA tipografia e cabeçalho mobile
CTA de orçamento do cabeçalho oculto até 900px, mantendo modo dia/noite, menu hambúrguer e link de orçamento no menu móvel. CTAs STEL com caixa alta, peso 800, 16px desktop, 15px mobile e 14px em telas até 380px; CTA compacto desktop 13px. Sem alterações de textos originais, links, JS ou assets. Validação estática de escopo; conferência visual pendente.

## V32 — revisão A/B pela copy de 27/11/2026
A: somente hero alterada, título, subtítulo, dois CTAs, linha de prova e faixa de segmentos conforme arquivo; foto noturna Pompéia existente no portfólio, tema Dia/Noite permanece sem trocar esta foto. Todo o HTML após hero preservado byte a byte. CSS apenas escopado na hero, preload ajustado. B: ordem das 13 seções do documento (menu + 12 seções), sem narrativa de quatro estados, sem preço mínimo fora do formulário, sem modo Dia/Noite ou WhatsApp flutuante; quatro cards de segmentos, desenho vetorial movido ao projeto 3D, comparador arrastável Maranatha com os arquivos originais de projeto 3D e obra entregue do repositório do cliente, sete obras com fotos do repositório do cliente, seis serviços com CTA, diferenciais, processo, três slots de depoimentos pendentes, formulário demonstrativo em duas etapas com unidades condicional, sete FAQs, fechamento e rodapé. Pendências editoriais explícitas; nenhuma prova ou garantia inventada. Não cria páginas por anúncio nesta revisão. B sem envio real, confirmação prevista registrada no template. Prévia noindex. Validação estática: JS parseável, IDs únicos, âncoras válidas, 12 sections; visual e PSI não medidos.

Recuperados cinco WebP originais de gefersongilas-debug/ouze, commit 9f99dbb74d1ff5013ca2445eeaefcb65e852ffd3, com hashes conferidos. O par Maranatha já constava do comparador na página principal do cliente; adaptação com range nativo. Autorização de uso comercial, confirmação de métricas, garantia, prazo, cobrança do 3D e depoimentos permanecem pendentes. Não houve modificação no repositório do cliente.

## V33 — restaurar banners originais nas duas variantes
Hero desktop hero-noite.webp e mobile hero-mobile.webp, enquadramento, degradê e legenda originais V31 restaurados. A retoma JS V27 original (alternância Dia/Noite com dia-mobile.webp e hero-dia.webp); B permanece sem seletor, conforme copy. Nova copy e restante de ambas as páginas preservados byte a byte. Preloads restaurados. CSS mantém apenas adaptações de tipografia e CTAs necessárias à nova copy, sem sobrepor geometria da imagem original. Conferência estática, sem render em navegador.

## V34 — somente versão A
Por solicitação do usuário, a variante B foi removida das rotas públicas e do build. A permanece exatamente como V33: banner original desktop/mobile, copy atualizada exclusivamente na hero, layout e conteúdo das demais seções preservados. Entrega incremental para o cliente contém apenas lp02/index.html e lp02/css/site-copy-a33.css; HTML fora da hero e da referência de CSS idêntico ao repositório do cliente, JS e imagens existentes preservados. Validação estática dos caminhos absolutos /lp02/; formulário demonstrativo permanece como antes.
