---
name: tfbuilder
description: Metodologia TFBuilder para criar, revisar, reconstruir, animar, otimizar e publicar sites, LPs, componentes e experiências web. Consulta a biblioteca thetx16/sites e devolve aprendizados técnicos verificados à inteligência compartilhada.
---
<!-- TFBUILDER:MANAGED-ADAPTER -->
# TFBuilder — entrada universal para OpenCode

Este é um adaptador de descoberta, não uma segunda cópia da metodologia. A fonte oficial é https://github.com/thetx16/sites (branch principal main).

## 1. Localizar e sincronizar a fonte

- Se houver `location.json` junto deste SKILL.md, leia seu campo `root` (instalação global). Senão, dentro do repositório, a raiz fica três níveis acima do diretório desta skill; confirme com Git.
- Confirme que é o checkout de `thetx16/sites`, que existem os arquivos fundamentais e anote o SHA consultado. Não imprima credenciais nem remotes que as contenham.
- Antes de cada nova tarefa web, tente consultar a versão atual de main. Com Git, use fetch e avance por fast-forward somente se o checkout de conhecimento estiver limpo, na main e sem commits locais divergentes. Não faça reset, stash automático, checkout forçado ou pull sobre alterações do usuário. Se o checkout estiver ocupado, leia a referência remota em modo somente leitura ou use o conector GitHub, e registre a versão consultada.
- Se faltar rede, use a última cópia validada e declare que a atualização não foi confirmada; se não houver cópia nem acesso autorizado, informe o bloqueio. Nunca trate a prévia Vercel como fonte de código.
- Se houver acesso a uma revisão remota mais recente mas o projeto local não estiver pronto para ser sincronizado, use a versão atual como orientação e mantenha as alterações do projeto isoladas.

## 2. Consultar por demanda

Leia na raiz oficial, nesta ordem:
1. `AGENTS.md`
2. `skills/tf-web-builder/SKILL.md`
3. `catalogo.json` (localize IDs, evite abrir todos os assets)
4. `inteligencia/README.md` e `inteligencia/PROTOCOLO-EVOLUCAO.md`

Se for LP, consulte `inteligencia/engenharia-reversa/README.md` e o guia apontado pelo catálogo. Para efeitos especializados, consulte o estudo e a skill indicados na metodologia; leia o código real e as dependências pertinentes. Se disponível, execute o relatório da inteligência. Não carregue toda a biblioteca indiscriminadamente.

## 3. Executar e devolver conhecimento

Aplique briefing, direção, correspondência de estrutura/copy, diagnóstico técnico, assets, implementação, responsividade, performance, validação e publicação conforme a metodologia. Mantenha os projetos de destino separados do acervo; preserve as referências originais e os conteúdos aprovados. Respeite licença e escopo; avalie quais ferramentas e permissões estão realmente disponíveis.

Após a entrega, aplique o protocolo de evolução: registre uso técnico real, atualize guias afetados e documente técnicas verificadas; promova a regra permanente somente conforme os critérios do protocolo. Com escrita autorizada, faça commit/push normal apenas dos caminhos necessários no repositório correto; sem permissão ou em conflito, preserve as alterações, entregue patch ou registro e declare pendência. Nunca invente commit, deploy, teste ou aprovação.

Na entrega informe o SHA da metodologia consultada, referências, validação, status de publicação do projeto e status da inteligência (atualizada, sem novidade ou pendente). Não altere projetos não relacionados.
