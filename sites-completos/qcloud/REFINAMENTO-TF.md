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

## Cloud 3D em partículas — V1
Referências técnicas consultadas: Neural Form V4 (renderer.js, app.js; matriz de rotação, normais, luz, ligações, pausa por visibilidade, ajuste adaptativo), BALY (montagem e densidade adaptativa). Implementação própria WebGL nativo, sem copiar a malha do cérebro ou adicionar dependências. União suave de cinco elipsoides, malha radial triangulada, amostragem de superfície por área, 40% de pontos internos; 100.000 pontos desktop, 36.000 mobile, 278 ligações, 152 nós. Montagem de 2,15 s, luz e rotação pelo mouse, pulsos nas ligações, modal com giro/zoom e recuperação de pose. Ilustração conceitual, não é a topologia real da QCloud. Fallback SVG anterior e copy/links preservados. Testes estáticos: JS compilado; geometria finita, espessura e contagens verificadas; renderização WebGL e FPS em navegador real ainda não verificados. Arquivo em assets/ copiado pelo build existente.

## Cloud 3D híbrido — V2
Direção C escolhida pelo usuário: nuvem volumétrica em partículas acima de infraestrutura sólida procedural. Três racks com chassis, unidades, LEDs e ventilação; plataforma multicamada chanfrada, processador central, circuitos e trilhas com pacotes luminosos animados em 3D. Mesmo renderizador WebGL local, iluminação, montagem, modal e fallback da V1. Geometria sólida de 2940 triângulos, 110 segmentos e 1248 amostras de fluxo; dados finitos e sintaxe JS validados. A composição é conceitual, não representa uma topologia verificada. Copy, links e demais páginas preservados. Renderização e desempenho em navegador real ainda não validados.

## Cloud híbrido — V3
Removido botão/modal de exploração. Canvas transparente com overscan de 50% horizontal e 70% vertical no desktop (adaptado à viewport mobile), dimensionamento da projeção pela área original, proteção de enquadramento por limites 3D projetados e chips acima do canvas. Mouse tracking e arraste mantidos; copy e demais seções preservadas. Sintaxe e enquadramento matemático verificados em 1440 orientações/formatos; inspeção visual no navegador pendente.

## Revisão de feedback visual — 16/12/2026
Correção dos CTAs internos: contraste e quebra de linha, cards sem overflow e rótulos de categorias realocados para os cards corretos. Guia de migração da Home convertido em timeline vertical com introdução sticky no desktop; listas de etapas internas adotam o mesmo padrão com linha contínua e destaque conforme scroll. Sem novos textos promocionais. Hero híbrida V4: canvas enquadrado dentro da área disponível, projeção centralizada e margem de segurança calculada por pose, sem overscan lateral; chips permanecem em camada superior. Sintaxe JS e 3276 combinações de enquadramento validadas matematicamente; renderização visual no navegador ainda não conferida.

## Correção estrutural global de cards
Reparados 7 cards em Backup, Migração e Cloud Privada: rótulos corretamente associados, sem articles aninhados ou fechamento inválido. Ícones têm dimensões mínimas e flex-basis fixos; títulos, listas e CTA permanecem no fluxo. Seletor de iconografia prioriza título real. Inspeção estrutural das 15 rotas identificou os três HTMLs com tags inválidas; revalidados após correção, texto preservado e sintaxe JS verificada. CSS compartilhado corrigido em todas as rotas. Validação visual no navegador pendente.

## Curadoria visual — imagens conceituais
Mapeadas 14 imagens distintas em 13 páginas. Mantidos o 3D da Home, a foto original do QNOC na Home, a captura real do Portal na seção de demonstração do produto e os logotipos existentes. Substituições previstas: imagens repetidas nas heroes, três grafismos circulares e os visuais de ambiente e Portal da Home. Ilustrações geradas por IA identificadas como conceituais, sem títulos embutidos. Imagens otimizadas em WebP. Rotina de build condicional: não modifica o resultado atual até que os 14 arquivos estejam presentes em assets/img/curadoria. Mapeamento e preservação dos links testados sobre o HTML real das rotas afetadas. Upload binário e inspeção visual pendentes.

## Design system independente — 17/12/2026
Rota /design-system/ criada para validação antes do redesign. Benchmark dos três ZIPs, tokens QCloud, variações light/híbrido/dark, bento, abas, timeline, menu, FAQ, formulário local e motion CSS/SVG/WAAPI. Nenhuma alteração à Home ou internas. Detalhes em design-system/BENCHMARK.md. Sintaxe e IDs verificados; conferência visual pendente.

## Abertura tecnológica QCloud
SVG vertical aprovado (arquivo Potrace original, duas cores, viewBox 2048×1901) reutilizado sem alterar caminhos. V1 Home: desenho dos contornos e preenchimento; V2 Home: partículas Canvas amostradas da própria geometria SVG, convergência e fusão com logo sólida. Ambas: zoom, reflexo e transição para site; aproximadamente 2,4–2,6s mais fade. Parâmetros ?intro=draw, ?intro=particles e ?intro=off; sem abertura nas internas, em âncoras ou histórico de retorno por padrão. Escape, botão de pular, prefers-reduced-motion, fallback e watchdog. Sem GIF, sem dependência externa, sem alterações na copy ou layout. Sintaxe verificada; teste visual em navegador pendente.

## Refinamento da abertura — zoom cinematográfico
V1 desenho e V2 partículas preservados. Removidos piso, linha horizontal de luz, sweep e retorno de escala. A abertura usa SVG mask com janela no interior da nuvem: o site real atrás do overlay aparece pela janela e cresce até ocupar toda a viewport. Movimento monotônico com escala logarítmica e easing, duração 1,25s para a revelação; total ~3,0–3,2s. Logo vetorial original intacta; janela interna é uma geometria auxiliar. Luz ambiente difusa, sem flash. Mantidos Escape, pular, movimento reduzido e watchdog. Sintaxe validada; renderização visual não testada nesta etapa.

## Aberturas alternativas 03 e 04
Light Trace (?intro=trace): feixes percorrem contornos reais, trilha luminosa e preenchimento. Fluid Morph (?intro=morph): deformação dos pontos dos três contornos originais do símbolo em fitas fluidas, convergência e substituição pelo SVG exato; lettering surge separadamente. Ambas usam a revelação cinematográfica já existente. Rotas /abertura-03/ e /abertura-04/ redirecionam para a Home Light com o modo de teste. Aberturas padrão V1 e V2 permanecem iguais. Implementação SVG/WAAPI/RAF nativa sem dependências extras; sintaxe validada, revisão visual pendente.

## Aberturas — ampliação e seleção final
Light Trace e partículas selecionadas. Logo inicial ampliada de max 310px/33vh para 480px/51vh no desktop e até 360px/45vh no mobile, mantendo proporções originais. Light Trace: trilha e núcleo luminosos reforçados. Partículas: amostragem 440×408, até 7000 desktop/3300 mobile, distribuição mais ampla. Zoom cinematográfico mantido. V1 padrão Light Trace; V2 padrão partículas. URL antiga ?intro=draw e ?intro=morph direcionam ao Light Trace; rota de validação Fluid Morph removida. Desenho simples mantido somente como fallback técnico sem Canvas. Sintaxe validada; inspeção visual em navegador pendente.

## Abertura padrão aprovada — 17/12/2026
Light Trace escolhido explicitamente pelo usuário como abertura principal da Home Light. Ambas as Homes usam trace por padrão; partículas permanecem disponíveis por ?intro=particles. Sem mudanças na geometria, tamanho, duração, portal cinematográfico ou conteúdo da Home.
