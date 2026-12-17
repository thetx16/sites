# TF CRM — V02

Aplicação demonstrativa de prospecção. Origem: deploy V02 validado pelo usuário (`dpl_CSsW6dX4L6zD9xLGPRHG8di2xYyW`). Código recuperado por HTTP 200 do domínio publicado; dados iniciais fictícios. HTML/CSS/JS próprios, fontes Inter e Oswald via Google Fonts. Não inclui banco, credenciais ou leads reais.

## Uso
Abra index.html por servidor HTTP. O Kanban permite arrastar leads entre etapas ou dentro da mesma coluna e reordenar colunas pelos puxadores. Inclui filtros, lista, dashboard, atividades, cadastro, edição, importação e exportação. O armazenamento é localStorage por origem; os dados do domínio anterior não migram automaticamente. Use exportação/importação para transferir dados, apenas no ambiente privado apropriado.

## Implementação
- `index.html`: interface, CSS, modal e layout responsivo.
- `app.js`: modelo de leads, renderização, persistência, filtros, histórico e drag por Pointer Events.
- `layoutMove`: placeholder real e animação FLIP dos elementos deslocados; `tick`: ghost, auto-scroll e cálculo da posição; `finish`: commit ou cancelamento do gesto. Respeita `prefers-reduced-motion`.
- Identidade derivada de `biblioteca/biblioteca.css` e padrões `efeitos/hover/cards-holofote` e `efeitos/fundos/grade-holofote`.
- Não há assets de imagem necessários. Fontes remotas têm fallback. Não há integração Apps Script na V02.

Validação: sintaxe JavaScript verificada; usuário aprovou a versão em produção no domínio original. A nova rota da biblioteca requer validação de publicação.
