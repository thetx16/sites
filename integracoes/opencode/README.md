# TFBuilder + OpenCode

Integração oficial para usar a metodologia do repositório `thetx16/sites` com qualquer provedor compatível do OpenCode. Não é necessário treinar ou trocar a IA. A skill é um ponto de entrada; as regras, referências, estudos e registros continuam versionados em seus caminhos originais.

## Instalação — uma vez por computador

Pré-requisitos: Git, Node.js 18+ e OpenCode (desktop ou terminal). Verifique `git --version` e `node --version`. A pasta precisa ser gravável pelo usuário. Não execute scripts de URLs sem conferir o conteúdo.

### Windows (PowerShell)

Se já tiver um checkout de `thetx16/sites`, use-o e sincronize com segurança; não faça um clone dentro de outro repositório. Se não tiver, os comandos abaixo criam um checkout dedicado:

```powershell
$tf = Join-Path $HOME "TFBuilder-sites"
git clone --filter=blob:none https://github.com/thetx16/sites.git $tf
Set-Location $tf
node integracoes/opencode/install.cjs
node integracoes/opencode/install.cjs --check
```

### Windows, macOS ou Linux (checkout existente)

Na raiz do checkout Git correto, primeiro confirme o remoto e se a árvore está limpa. Se main estiver limpa e alinhada, atualize-a com `git pull --ff-only`. Nunca descarte alterações locais.

```sh
node integracoes/opencode/install.cjs
node integracoes/opencode/install.cjs --check
```

### macOS/Linux (checkout novo)

```sh
git clone --filter=blob:none https://github.com/thetx16/sites.git "$HOME/TFBuilder-sites"
cd "$HOME/TFBuilder-sites"
node integracoes/opencode/install.cjs
node integracoes/opencode/install.cjs --check
```

O instalador usa o diretório global documentado pelo OpenCode (`~/.config/opencode`, ou o subdiretório `opencode` de XDG_CONFIG_HOME quando definido). Se o OpenCode estiver usando outro diretório global, informe o caminho efetivo com `--config-dir "CAMINHO_ABSOLUTO"` também no --check. O instalador:
- preserva as instruções globais anteriores em `AGENTS.md` e acrescenta um bloco identificado;
- instala `skills/tfbuilder/SKILL.md` e um `location.json` local apontando para o checkout;
- não troca modelo, provedor, token, permissões nem o `opencode.json(c)`;
- não substitui uma skill preexistente não gerenciada ou um bloco marcado inconsistente; nesses casos, resolve-se manualmente;
- não executa Git push, deploy nem alteração de site. O registro da instalação fica no computador, não no GitHub.

Reabra o OpenCode após instalar. Dentro do próprio repositório, a skill de projeto `.opencode/skills/tfbuilder/SKILL.md` também é descoberta sem instalação global. Em outros workspaces a regra global direciona à skill instalada.

## Instalar por conversa, sem copiar comandos

Cole o texto de [PROMPT-INSTALACAO.md](PROMPT-INSTALACAO.md) no OpenCode. Use um agente que possa ler arquivos e executar terminal. O prompt manda conferir o checkout, preservar regras anteriores e verificar a instalação. Não forneça tokens no chat.

## Teste de ativação

Em um novo chat do OpenCode, inclusive em outro projeto:
```text
@tfbuilder Diagnostique a integração. Sem criar arquivos ou publicar sites, leia a metodologia atual, mostre o commit consultado, as referências de Triwailer e Stel Energia e explique como registraria um novo padrão técnico validado.
```

Resultado esperado: carregamento real da skill, caminho ou URL GitHub, SHA consultado, IDs reais do catálogo e plano de registro. Se algum acesso estiver bloqueado, o resultado deve dizer isso. Esse teste não requer gastar créditos com criação ou deploy.

## Uso diário

A regra global chama TFBuilder automaticamente para tarefas web, mesmo sem mencionar a skill. Para garantir seleção explícita, use o ID nativo `@tfbuilder`. A detecção e a execução dependem do agente, descrição, ferramentas e permissões, e não tornam todos os modelos igualmente capazes.

```text
@tfbuilder Crie uma landing page imersiva para meu briefing. Consulte as referências reais, preserve a copy, use os padrões do acervo, valide desktop/mobile e publique no destino autorizado. Registre a evolução técnica ao finalizar.
```

```text
@tfbuilder Atualize esta landing page sem alterar outras páginas. Revise o guia de engenharia reversa somente se a referência for alterada e registre as técnicas efetivamente utilizadas.
```

```text
@tfbuilder Registre este efeito validado como novo padrão técnico reutilizável. Explique quando aplicar, quando não aplicar, dependências, fallback, testes e evidência de origem. Se for uma nova regra obrigatória, apresente a mudança para minha confirmação.
```

## Sincronização e evolução

No começo de cada tarefa, a skill consulta a versão atual da branch principal via Git ou acesso autorizado ao GitHub, sem forçar atualizações em árvore suja. Se offline, identifica a versão em cache. Não é necessário reinstalar quando regras, estudos e catálogo mudarem: o adaptador sempre carrega os documentos oficiais. Reexecute o instalador se o próprio adaptador mudar, o caminho do checkout mudar ou a integração precisar de reparo.

A escrita de volta segue [PROTOCOLO-EVOLUCAO.md](../../inteligencia/PROTOCOLO-EVOLUCAO.md). O acervo é público: nunca publique dados de clientes, chaves, webhooks, cópia comercial ou código sem direitos. GitHub Copilot ou OAuth de modelo não garantem autorização Git; configure credenciais por fluxo próprio, sem compartilhá-las no prompt.

O projeto de destino e o repositório de inteligência podem ser diferentes. Faça commits restritos a cada repositório. Se push não for autorizado/disponível, entregue os arquivos técnicos ou patch com estado pendente; não alegue sincronização.

## Diagnóstico e remoção

- Execute `node integracoes/opencode/install.cjs --check` no checkout.
- Se a skill não aparecer, reinicie o OpenCode, confirme o diretório global efetivo e as permissões de skill/terminal. Procure também conflito de uma skill local de mesmo ID.
- Para remover, retire apenas o trecho entre os marcadores TFBUILDER:BEGIN e TFBUILDER:END do AGENTS.md global e a pasta global `skills/tfbuilder` gerenciada. Preserve os demais arquivos. Isso não altera o checkout.
- Testes do instalador: `node --test integracoes/opencode/install.test.cjs`.

Documentação oficial do OpenCode: [Skills](https://opencode.ai/docs/skills/), [Instructions](https://opencode.ai/docs/instructions/).
