# Ritmo — painel de treino pessoal

## Perfil e fonte
Aplicação responsiva estrutural, HTML/CSS/JS sem framework. Código em `sites-completos/ritmo-meu-treino/`. Referência técnica: tf-crm (arquitetura de dashboard, sidebar e armazenamento local). Design e implementação próprios.

## Mapa de layout e fluxo
- Desktop: sidebar fixa, cabeçalho de data, calendário semanal, card do treino e progresso circular; lista de exercícios expansível e painel de meta.
- Mobile: navegação inferior fixa, calendário compacto, cards em coluna e cronômetro flutuante acima da navegação.
- Planejamento: seleção recorrente do treino por dia da semana, preservando registros já iniciados.
- Sessões: registro de carga, repetições/segundos e séries; início/pausa/finalização; descanso configurável; cronômetro por exercício.
- Evolução: contagens diária/semanal/mensal e histórico de peso; objetivo opcional e diferença calculada com dados reais.
- Histórico e configurações: backup JSON, CSV e agenda ICS.

## Layout, tokens e assets (V2)
Paleta creme/rosa/vinho, bordas e raios de 12–20 px, fonte system-ui. Anel de progresso CSS, barras e gráfico leve em SVG. Não precisa de fotos, vídeo, logo externo ou fontes remotas. Todos os assets são CSS/HTML/SVG inline e se adaptam por viewport; nenhum arquivo de imagem é exigido.
- Header e menu: marca textual e ícone SVG inline.
- Hero funcional: gradiente CSS e anel conic-gradient; sem banner.
- Exercícios: texto e controles nativos; sem foto, incluindo no mobile.
- Gráficos: SVG inline e barras CSS; dados locais reais.
- Fallback: controles e conteúdo HTML; prefers-reduced-motion.

## Persistência e limites
LocalStorage versionado, sem dados pessoais pré-cadastrados e sem tráfego de dados de treino para servidor. Dados isolados por origem do navegador, exportação para migração futura. Banco, login e alertas de servidor são pendentes. Lembrete local funciona com a página aberta ou via agenda ICS importada pelo usuário. 

## Validação
Código JS verificado por node --check; no navegador da versão original, início de sessão, série marcada, descanso automático, mudança de progresso e navegação de evolução verificados. Revisão pública preserva o mesmo runtime. QA em dispositivo móvel real e sincronização de backend não efetuados.
