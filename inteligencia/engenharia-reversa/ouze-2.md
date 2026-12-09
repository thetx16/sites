# OUZE-2 — Engenharia reversa e implementação

- ID: `ouze-2` — LP11, variação V2 (pacote V8), em construção.
- Fonte: `sites-completos/ouze-2/`
- Commit de origem: `6c043d1bc6e2726cb4dcf43afe8d62cab8d45f5a`
- Árvore: `0346a683c049dfdfbce2c7d6b335cecbb5bde833`
- Prévia: https://sites-five-opal.vercel.app/sites-completos/ouze-2/
- Referência estrutural: Fastnet. Efeitos selecionados: Trier Wailer, New Moblly CTA, Cards Holofote e OUZE.

## Arquitetura e movimento
HTML/CSS/JS nativo. Entrada index.html; runtime css/ouze.stable-v11.css e js/ouze.stable-v11.js. Hero responsiva, abertura SVG, zoom desktop, quatro capítulos reversíveis, faixa comercial, projeto técnico em estados, comparador, portfólio, serviços, diferenciais, processo, formulário, FAQ e fechamento. Modo dia/noite, scroll nativo, holofote por cursor, brilho CTA, progresso e reduced motion. Projeto técnico ilustrativo com geometria 3D procedural e projeção SVG; sem motor WebGL. Formulário demonstrativo sem integração ativa. Noindex.

## Mapa de assets V2
| Slot | Arquivos locais | Direção de reutilização |
|---|---|---|
| Hero | hero-noite.webp, hero-dia.webp, hero-mobile.webp, dia-mobile.webp | Masters diurno/noturno e recortes mobile; preservar área de copy |
| Marca | logo-ouze.webp, logo-ouze-oficial.svg, favicon.svg | WebP na navegação; SVG na abertura e zoom |
| Capítulos | hero-dia.webp, hero-noite.webp, fachada-desbotada.webp, fachada-apagada.webp | Estados alinhados e reversíveis |
| Projeto técnico | SVG estático inline + modelScene() no bundle | Maquete conceitual XYZ sem medidas levantadas; nenhuma foto neste quadro |
| Comparador | estudo-tecnico.svg e hero-noite.webp | Par ilustrativo identificado, originais pendentes |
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
