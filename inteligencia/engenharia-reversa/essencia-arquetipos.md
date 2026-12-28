# Essência — questionário interativo
Fonte: `sites-completos/essencia-arquetipos/index.html`; árvore `62e85055beb775f47ceb32042b598bce699dc96f`; commit `bcaa04cdbc87ffe0b949b3744a7c2a117c3ddba4`.

## Mapa de layout e comportamento
- Hero editorial escura: título, explicação, duração estimada e formas orbitais produzidas em CSS.
- Teste: cartão responsivo com afirmação, escala Likert de cinco opções, navegação voltar/próxima e progresso proporcional às perguntas respondidas.
- Resultado: exibido ao fim; perfil predominante, pontos fortes, desafio de desenvolvimento e ranking de todos os perfis; empates não recebem desempate arbitrário; 12 iguais retornam sem predominância. Revisão e reinício.
- Pontuação: 24 afirmações, duas por perfil, 0–4 pontos por resposta, afinidade = soma/8 × 100. Respostas em memória e processadas localmente. Não representa avaliação psicológica validada.
- Acessibilidade: foco, radiogroup e teclado, progressbar, redução de movimento e botões sem seta. Mobile abaixo de 680px: hero em coluna, largura fluida e cartão de resultados em coluna.

## Assets e slots V2
| Slot | Master | Desktop | Mobile | Dependências |
|---|---|---|---|---|
| Hero / órbitas | CSS próprio | 250px | 160px | CSS, sem imagem |
| Questionário e resultado | DOM e CSS | largura máxima 850px | fluido | JavaScript nativo |
| Tipografia | sistema | Inter se instalado / fallback | idem | nenhuma externa |
Não há mídia externa, fontes baixadas, integrações ou dependências de rede.

## Validação e reutilização
Sintaxe e pontuação verificadas: mínimo, máximo, empate neutro, todas as 12 predominâncias e distribuição de dois itens por perfil. Validação visual real em navegador pendente. Reutilizar o fluxo e o mecanismo de pontuação, recalibrando itens e critérios conforme a finalidade; não usar como instrumento clínico.
