# Biblioteca de referências web

Repositório central para modelar novos sites a partir de referências de código real.

- `sites-completos/`: onze projetos existentes.
- `secoes/`: blocos de páginas.
- `componentes/`: botões, cards, FAQ, depoimentos, formulários e outros.
- `efeitos/`: animações e interações.
- `layouts/`: organização visual e responsividade.

Comece pelo [catálogo](catalogo.json) e pelas [instruções para IA](AGENTS.md).

## Como pedir à IA
"Use a biblioteca thetx16/sites. Modele a hero de triwailer e a transição de renascenca-wifi. Adapte ao novo projeto."

## Como adicionar uma referência
Crie uma pasta com identificador único dentro da categoria. Inclua README.md com descrição, dependências e licença, código e assets necessários. Atualize catalogo.json. Categorias vazias contêm somente documentação; não são componentes prontos.

## Publicação
O Vercel executa build.sh, que publica os sites em dois endereços simultâneos: `/sites-completos/<id>/` (preferencial para novos compartilhamentos) e `/<id>/` (legado, preservado para portfólios já enviados). Ambos são gerados a partir do mesmo código-fonte e incluem os assets e subpáginas publicados. Para novos sites completos, inclua o projeto no build; a URL organizada será gerada automaticamente para cada saída com index.html. Não remova rotas legadas existentes. Novas referências isoladas precisam de uma estratégia de preview apropriada à stack; o cadastro no catálogo não implica publicação automática. O repositório é público: não envie dados confidenciais, chaves ou arquivos sem direitos de uso.

## Construção guiada e inteligência de uso
Use a [skill TF Web Builder](skills/tf-web-builder/SKILL.md) para interpretar copy, selecionar referências, orientar assets, construir e validar. O [registro de inteligência](inteligencia/README.md) mantém metadados públicos mínimos, um arquivo por projeto. Consulte `node inteligencia/scripts/relatorio.cjs` para frequência, recência e aprovações.

## Engenharia reversa das LPs
Consulte [o índice de guias](inteligencia/engenharia-reversa/README.md) antes de analisar novamente uma referência completa. O campo reverseEngineering de cada entrada aponta para o Markdown e a árvore de código analisada. Guias são documentação; o código original continua sendo a fonte de verdade.
