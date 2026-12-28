# Essência — Mente & Arquétipos
Fonte: `sites-completos/essencia-arquetipos/index.html`; árvore `02e7bc0214a52ca205bab1b1408904b8d7c391a2`; commit `bb855e0500a5b61bf55d5b250830a664197a6f12`.

## Mapa de layout e comportamento
- Hero editorial escura com órbitas CSS animadas e apresentação dos dois módulos; compacta ao iniciar.
- Desafios cognitivos: 16 questões, quatro por categoria (lógica, números, verbal e espacial). Sequências animadas, matrizes, grades visualmente rotacionadas/espelhadas, ordenação por clique com desfazer e limpar. Navegação por teclado, foco e progresso combinado; gabarito apenas ao final.
- Arquétipos: 24 afirmações, escala Likert de cinco opções, duas por perfil. 
- Resultado duplo: 0–16 acertos, por categoria e percentual absoluto; gabarito comentado expansível. Não estima QI psicométrico. Afinidade individual de 0 a 100 dos arquétipos, com empates preservados; revisão e reinício.
- Pontuação cognitiva: um ponto por resposta certa, soma por categoria, sem norma populacional. Arquétipos: soma/8 × 100. Respostas em memória, sem coleta.
- Motion: entrada escalonada de tiles, transição de questão, órbita CSS e barras de resultado; prefers-reduced-motion. Foco visível e opções com role/aria, ordem por botões e alternativas textuais para grades.

## Assets e slots V2
| Slot | Master | Desktop | Mobile | Dependências |
|---|---|---|---|---|
| Hero orbital | CSS | 250px | 140px | Sem imagem externa |
| Puzzles visuais | DOM/CSS | grade 3×3, tiles flexíveis | grid e flex adaptáveis | JS nativo |
| Questionário e resultados | DOM/CSS | máximo 860px | fluido | JS nativo |
| Tipografia | sistema | system-ui | idem | nenhuma externa |
Não há mídia externa, fontes baixadas, integrações ou dependências de rede.

## Validação
Sintaxe JavaScript, distribuição dos 40 itens, gabarito das rotações/espelhamento, resultados mínimo/máximo, 12 perfis e empate neutro verificados. Fluxo de início, 40 respostas, ordenação, resultados e revisão exercitado em DOM simulado. Validação visual real pendente: Chromium local indisponível. Instrumento recreativo, não psicológico validado.
