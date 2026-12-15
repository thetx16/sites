# Deslize para confirmar — CTA interativo

Implementação independente do padrão funcional de arrastar para confirmar, em HTML, CSS e JS nativos, sem bibliotecas externas. O arquivo de referência enviado, de autoria da Upward Creative Academy, possui restrição de redistribuição; nenhum código ou asset daquele arquivo é publicado aqui. Esta demonstração utiliza código novo e apresentação própria.

## Uso
- Arraste o controle até pelo menos 90% do percurso e solte; antes disso, o controle retorna ao início.
- Mouse e toque via Pointer Events. Enter/Espaço ativam o botão nativo; seta direita também confirma. Escape cancela o arraste. Há feedback de sucesso via região de status.
- A confirmação emite o evento `tf:confirm`. Vincule o evento à ação autorizada do projeto (por exemplo, navegação ou abertura de modal); a prévia não envia leads nem tem destino externo.
- Personalize as cores com `--accent`, `--accent-end` e `--success` no CSS. Ajuste a largura de acordo com o contêiner. O brilho e as transições respeitam a preferência de movimento reduzido.
- A demonstração reinicia após 2,3 segundos. Para ações reais, adapte esse comportamento e evite submissões duplicadas.

## Arquivos
- index.html: markup, interação e demonstração.
- button.css: estilos, estados, responsividade e movimento.

## Validação
Revisão estática de fluxo e integração do build; teste de navegador e confirmação do deploy devem ser verificados separadamente.
