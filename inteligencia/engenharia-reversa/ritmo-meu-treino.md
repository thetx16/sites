# Ritmo V2 — treino guiado

## Perfil e fonte
Aplicação estrutural responsiva com transições leves e fluxo progressivo. HTML/CSS/JS sem framework. Código em `sites-completos/ritmo-meu-treino/`. Evolução da V1 com referência técnica tf-crm (arquitetura de dashboard original).

## Mapa de interação e layout
1. Acesso aberto temporariamente. A tela de senha demonstrativa está desativada por flag; a autenticação real segue pendente.
2. Onboarding em três telas: nome, meta de peso opcional e agenda semanal. Indicador de etapa e persistência do avanço. Usuário já cadastrado inicia em Hoje.
3. Hoje: calendário compacto, treino selecionado, início/retomada, lista de exercícios sob demanda.
4. Treino: um exercício ilustrado por vez, séries selecionáveis, carga/repetições/segundos reais, barra de progresso, cronômetro de sessão, exercício e série temporizada, descanso após séries, pausa e retomada. Navegação inferior fixa com ação principal.
5. Conclusão: resumo por exercício, cargas e tempo. Evolução: períodos dia/semana/mês, cálculo da meta, pesagens e progressão de cargas. Plano, histórico, ajustes, backup JSON/CSV e agenda ICS são telas separadas.
6. Desktop: shell centralizado, cards e navegação inferior. Mobile: uma coluna, controles de toque, ilustrações limitadas em altura, barra de ações acima da área segura.

## Mapa de assets V2
- Fonte: quatro WebP autorizados de 864×1536 px, 69–86 kB cada. `assets/day1.webp.b64` a `day4.webp.b64` preservam os bytes; build descodifica para WebP. As janelas CSS de cada exercício mostram recortes das fichas e mantêm proporção em desktop e mobile. Nos exercícios combinados, reutilização da mesma ilustração dupla. Não foram geradas imagens novas.
- Header: marca textual e ícones SVG inline, setas canônicas TFBuilder.
- Hero: gradiente CSS vinho/rosa e imagem recortada do primeiro exercício.
- Treino: imagem CSS com enquadramento por exercício, caracteres e controles acessíveis.
- Gráficos: barras CSS e SVG, baseados nos registros. Fonte system-ui; nenhuma dependência externa.

## Persistência e limites
LocalStorage versionado e compatível com a V1 (mesma chave), estado ativo e timestamps de cronômetros persistentes. Bloqueio inicial demonstrativo temporariamente desativado; não há controle de acesso real. Não enviar dados a servidor nesta versão. Supabase Auth, RLS e sincronização pendentes; horários de lembretes em página aberta e ICS.

## Validação
Sintaxe JS verificada; no navegador desktop local, senha incorreta e correta, onboarding nome/meta/agenda, recuperação de registros V1, cronômetros, carga, série, descanso, recarga e atualização de progresso e meta verificados. CSS responsivo e reduced motion implementados; dispositivo móvel físico, alertas em segundo plano e integração de servidor não validados.

Revisão: acesso sem senha validado por execução do JavaScript com estados novo e existente; onboarding e registros preservados.
