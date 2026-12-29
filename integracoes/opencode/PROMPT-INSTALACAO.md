# Prompt de instalação do TFBuilder no OpenCode

Execute esta configuração no meu computador, usando o terminal do OpenCode, para instalar globalmente o TFBuilder com base no repositório https://github.com/thetx16/sites.

1. Verifique o ambiente, diretório global efetivo do OpenCode, Git e Node.js; não exponha credenciais.
2. Localize um checkout já existente de thetx16/sites. Se houver um checkout apropriado, preserve-o e sincronize apenas por fast-forward quando limpo. Se não houver, clone em uma pasta dedicada chamada TFBuilder-sites dentro da minha pasta de usuário. Não clone dentro de outro projeto nem altere trabalhos em andamento.
3. Leia AGENTS.md e integracoes/opencode/README.md do repositório. Inspecione integracoes/opencode/install.cjs antes de executar.
4. Na raiz do checkout, execute node integracoes/opencode/install.cjs (use --config-dir apenas se o diretório efetivo for diferente). Depois execute node integracoes/opencode/install.cjs --check com o mesmo caminho. Se houver conflito com regras antigas, resolva preservando minhas instruções; nunca sobrescreva silenciosamente arquivos não gerenciados, modelos ou provedores.
5. Confira se o bloco de regras globais está presente e se a skill global tfbuilder aponta para o checkout correto. Ajuste as permissões somente se necessário e autorizado; peça minha intervenção para login GitHub quando realmente necessário. Não solicite tokens no chat.
6. Oriente-me a reiniciar o OpenCode e testar a skill nativa @tfbuilder. Confirme o estado real da instalação: caminho do checkout, commit, arquivos globais, descoberta da skill e bloqueios. Não publique sites, não crie projetos de teste, não faça push nesta instalação.

A partir de agora, para toda criação, refação, correção, animação, otimização ou publicação de site, siga obrigatoriamente a skill tfbuilder, a metodologia canônica do GitHub, o catálogo e a inteligência compartilhada. No encerramento de cada trabalho, registre os padrões efetivamente aplicados, atualize engenharia reversa quando a referência mudar e devolva novos aprendizados validados conforme inteligencia/PROTOCOLO-EVOLUCAO.md. Preserve as referências originais, mantenha o histórico, não exponha dados privados e não apresente uma proposta como regra aprovada.

Quando estiver no OpenCode, eu poderei iniciar apenas com @tfbuilder ou pedir um site normalmente. Consulte a fonte atual antes de agir; se offline ou sem permissão, declare a limitação. Não invente resultados, commits ou deploys.
