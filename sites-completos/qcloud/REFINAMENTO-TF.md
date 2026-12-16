# Refinamento TFBuilder — 16/12/2026

Escopo: Home prioritária, harmonização das internas via CSS compartilhado. Copy, formulários e destinos existentes preservados. Não constitui auditoria integral do DOCX.

Referências reutilizadas do catálogo: grade-holofote (grade e radial com posição do cursor), cards-holofote (gradiente localizado e máscara de borda), stel-energia-pill (CTA arredondado com seta circular). Adaptação para a paleta QCloud. Efeitos apenas na Home, sem bibliotecas adicionais, com fallback touch e reduced-motion. Hero usa SVG esquemático original, sem alegar arquitetura real; Portal usa captura real de templates já incluída nos assets. Não foi gerada captura de dashboard. As referências originais foram preservadas.

Validação estática: igualdade do texto visível e dos hrefs da Home antes/depois; sete ícones decorativos, 11 blocos. Validação visual e desempenho em produção ainda pendentes.

## Padrões permanentes de consistência — 16/12/2026
- Replicar correções de componentes compartilhados para todas as rotas equivalentes; conferir a Home e as internas antes de encerrar.
- Botões: manter estados de contraste normal/hover/foco/active; CTA sem destino confirmado deve ser sinalizado, não inventar destino.
- FAQ: título e eventual CTA juntos, sticky no desktop, fluxo normal em mobile; respostas expandem independentemente. Aplicado às 12 FAQs internas sem criar CTAs ausentes na copy.
- Formulários: título e texto da seção acima, formulário centralizado, uma pergunta por etapa, progressão com validação, Voltar/Continuar, indicador de transição e handoff de e-mail. Campos, opções, obrigatoriedade e texto do CTA final permanecem no HTML original; sem integração de CRM nem confirmação falsa de envio. Referência reutilizada: triwailer/js/experience-flow.js (progressão, validação e transições), adaptada a número variável de campos. Fallback sem aprimoramento do formulário se JS falhar.
- Não alterar copy ou integrações em refinamentos visuais. Teste de sintaxe JS realizado; teste visual e de interação em navegador pendente.

## Componentes de benefícios e iconografia
- Hero: diferenciais compactos com ícones semânticos; ambiente, Portal e atendimento: filas visuais com símbolos específicos e variantes cromáticas; previsibilidade: cards de benefício com hierarquia reforçada; datacenters: ícone de infraestrutura e cidade em chip, sem afirmar novas informações.
- Padrão compartilhado de listas e cards internos; ícones SVG decorativos, sem fontes externas; notas pendentes separadas do texto principal. Nenhum texto ou destino alterado; sem interação de clique fictícia em conteúdo estático.
- Reveal individual por IntersectionObserver/Web Animations, após entrada na viewport; mantém conteúdo inicial legível e respeita reduced-motion. Sintaxe JS verificada, inspeção visual no navegador pendente.
