# ASSETS — planejamento de produção do projeto
Preencher após selecionar referências e seções, antes de gerar assets. Não salvar dados privados no acervo público.
| ID | Seção/slot | Referência | Prioridade (bloqueante/opcional) | Qtd masters | Desktop px/proporção | Mobile px/proporção | Formato/alpha | Enquadramento/área segura | Ação | Status | Dependência/fallback |
|---|---|---|---|---|---|---|---|---|---|---|---|
| hero-fundo | hero/plano 1 | referência selecionada | bloqueante | 1 | a definir pelo slot | a definir pelo slot | WebP opaco | preservar área de título | solicitar/gerar | pendente | poster |
| hero-objeto | hero/plano 2 | referência selecionada | bloqueante se camadas | 1 | mesmo sistema de coordenadas | mesmo recorte do fundo | PNG/WebP alpha | preservar objeto | solicitar/gerar | pendente | composição estática |
Ações: reutilizar asset autorizado já enviado, solicitar real, gerar ilustrativo autorizado, derivar do master, implementar em CSS/SVG/JS, dispensar. Status: disponível verificado, pendente, produzido, aprovado, integrado, validado. Identificar arquivo real e tamanho medido, não confundir com especificação proposta.
## Briefing de geração (um por master)
Função visual, assunto, identidade, estilo, luz, perspectiva, posição, composição, área livre; formato, resolução, transparência e elementos a preservar; referências autorizadas; negativo (sem texto/logos indevidos, sem deformação); variantes derivadas, não gerações desconexas. Para vídeo: duração, enquadramento, movimento/câmera, loop, poster, compressão. Para 3D: dimensões, geometria, materiais, câmera e fallback.
## Validação
- Existência, resolução real, proporção, transparência e bordas.
- Correspondência entre pares e planos, safe area desktop/mobile.
- Licença/autenticidade, compressão, srcset/picture, LCP, lazy e fallback.
- Marcar apenas arquivos realmente gerados/aprovados/integrados. Sem duplicar masters.
