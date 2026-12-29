# Ritmo · V4
Painel pessoal de treino com onboarding progressivo, planejamento semanal, execução de um exercício por vez, cronômetros de sessão/exercício/série/descanso, resumo, evolução e exportação. HTML/CSS/JS buildless. 
## Estado e persistência
Mantém chave local ritmo.v1 (mesma chave da versão anterior), com schemaVersion lógico 2. As sessões e pesos existentes permanecem; novo perfil, cursor de onboarding e runtime são adicionados. Temporizadores usam timestamps persistidos, sem depender da frequência de setInterval.
Acesso temporariamente aberto por ACCESS_GATE_ENABLED=false. Quando habilitado, o bloqueio local de demonstração valida por hash no cliente e usa sessionStorage; **não é autenticação de servidor, pode ser contornado e não protege dados sensíveis**. Não usar como segurança real.
## Assets
Quatro fichas ilustradas fornecidas para o projeto. Arquivos WebP codificados em base64 no Git, restaurados pelo build.sh para a pasta assets. As imagens são mostradas em janelas de recorte CSS, sem gerar novas instruções de exercício. 
## Próxima etapa
Supabase Auth, tabelas de usuário, planos/sessões/séries/pesagens/metas, RLS por usuário, migração do backup local e lembretes por servidor. Registro técnico TFBuilder: referência tf-crm (arquitetura original), experiência V2 própria.

## Revisão visual V3
Acesso por nome somente e plano pré-configurado. Sistema visual grafite/plum, superfícies claras, ícones de traço consistente, navegação inferior responsiva, progresso semanal compacto, cards ilustrados e cache busting de CSS/JS. Mantidas as quatro fichas, séries, cronômetros e dados locais. Validação de sintaxe e fluxo inicial por execução do JS; renderização local indisponível por ausência do binário Chromium.

## V4 — usabilidade e fluxo
Paleta rosa suave das fichas, com azul claro e azul escuro para estados interativos. Home com calendário compacto, cartão do dia com CTA único e prévia de exercícios sempre visível. Quatro abas com histórico em Evolução. Plano com fichas expansíveis e edição de agenda recolhida. Execução com série atual, campos numéricos com incrementos, lista de séries, sequência de exercícios e descanso no rodapé fixo. Chave de armazenamento e fichas preservadas. Validação de sintaxe e fluxo por simulação JS (nome, início, série, descanso, histórico).

### Revisão da paleta V4.1
Acentos azuis substituídos por rosa intenso (#a43d63) e rosa suave (#f8e1e8), com contraste branco nos botões. Calendário, estados ativos, temporizadores, progresso, seleção de séries e controles usam a mesma família de cores; verde de conclusão preservado. Fluxo, JavaScript e registros intactos.
