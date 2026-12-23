# Landing page — Direito de Família (V1)

Prévia independente, sem substituir a LP antiga e sem contas de rastreamento.
Referência TFBuilder: triwailer, engenharia reversa 1e9653715b0d319273153d640c90071808aad3d7; hero editorial, narrativa por etapas, transição de seções, manifesto visual, FAQ e CTA final. Reimplementação em HTML/CSS/JS, sem importar ativos ou integrações da referência. Mantém seta SVG canônica.
Copy adaptada da LP de família: guarda, pensão, revisão, execução, divórcio, cinco etapas, apresentação e oito dúvidas. Uso informativo e discreto (sem gratuidade, casos de sucesso ou promessa de resultado). OAB/SC e telefone disponíveis na LP anterior; telefone coincide com o perfil atual. Endereço removido da prévia por divergência entre fontes. Figma indisponível por acesso. Revisar titularidade de marca, retrato editorial gerado, credenciais e endereço antes de campanha. WhatsApp abre conversa; nenhum lead enviado automaticamente.

## V2 — TFBuilder / Tri Wailer

Consultados o guia de engenharia reversa e os módulos reais de hero 3D, motion editorial, jornada e cards da Tri Wailer. Reimplementados: planos ópticos com movimento diferencial; frames internos com pin e scrub GSAP na hero e no manifesto; cenário temático contínuo com camadas paper/ivory; scroll suave desktop; jornada fixa com imagem predecodificada, cruzamento de opacidade e navegação por etapas; carrossel com arraste, controles, tilt e spotlight; CTAs magnéticos e resposta de clique; títulos segmentados e reversíveis; lente de ampliação no manifesto. Preservadas a copy, a identidade e a rota da V1. Em touch: rolagem nativa, escala vinculada ao scroll, fotos nas etapas e gestos horizontais; movimento reduzido mantém conteúdo e funcionalidade sem pin/scrub.

## V3 — ajustes mobile e scrollytelling
- Hero mobile: o master vertical original passa a ocupar uma superfície própria de 690:941, independente da altura da copy. Logo editorial sobre a região do busto, rosto livre; navegação compacta após a hero.
- Áreas: controles manuais retirados; rolagem vertical percorre toda a faixa de cards antes da liberação. Sticky nativo no touch e pin de ScrollTrigger no desktop.
- Jornada: bloco visual sticky no mobile, introdução e cinco etapas em fluxo; crossfade por linha focal, sem imagens repetidas no corpo das etapas.
- Manifesto: sequência expandir → digitar → pausa → retrair em ambos os layouts, com transição cromática no encerramento.
- Revelação tipográfica por caractere, sem fantasmas de opacidade; semântica preservada e controles funcionais legíveis, rolagem nativa no touch e fallback de movimento reduzido.


## V4 — navegação livre e WhatsApp
- As áreas de atuação voltaram ao carrossel manual em todos os tamanhos: swipe natural, arraste com mouse, teclado, duas setas e indicador de posição. Nenhum pin, scrub ou altura artificial de rolagem nessa seção.
- Botão flutuante de WhatsApp fora do wrapper de ScrollSmoother, com o mesmo telefone e mensagem inicial dos CTAs já existentes. Ícone acessível; abre conversa sem enviar automaticamente.
- Demais efeitos, conteúdo e identidade preservados.


## V5 — conclusão da jornada
- Referência complementar: renascenca-wifi (engenharia reversa no acervo, fonte ae67e47805ee6c5a848a5f62afd22bd88b7761fa), sequência de preenchimento do checklist e palavra final. Reimplementada com os marcadores e a tipografia da advocacia.
- Linha vertical de cobre acompanha a posição real dos marcadores (incluindo dispositivos estreitos); as barras da foto e da navegação também avançam continuamente, sem saltos. Etapas percorridas recebem um estado concluído.
- Após a linha chegar ao ponto final, “Cuidado.” entra progressivamente, seguida pelo traço editorial; o efeito se desfaz ao rolar para cima. Aproveita a folga que já existia no final da seção. Conserva a foto fixa, sem novo bloqueio de rolagem, e permanece legível sem JS ou com movimento reduzido.


## V6 — acabamento de leitura, rolagem e FAQ
- Rodapé: revelação tipográfica por tempo após entrada na viewport, com detecção adicional do limite da página e término independente da distância de scroll. Não volta a ocultar caracteres já apresentados.
- ScrollSmoother desktop refinado; âncoras no touch têm interpolação com easing, cancelável por gesto/teclado. Gestos verticais continuam nativos para preservar sticky e acessibilidade.
- FAQ: transições reais de altura, opacidade e deslocamento, tanto ao abrir quanto ao fechar; animação do ícone e clique/teclado via summary nativo. Uma resposta por vez; mudanças rápidas são tratadas e o layout do ScrollTrigger é atualizado no fim. Movimento reduzido mantém abertura direta.


## V7 — monograma e cena de áreas de atuação
- Hero: iniciais TF em tipografia editorial e tom cobre da identidade, inseridas entre o plano do cenário e o retrato recortado, com movimento diferencial suave. No mobile/sem as camadas, marca lateral mascarada para proteger o rosto e a copy. Os masters fotográficos, posição do retrato, logo e cores originais foram preservados.
- Áreas de atuação no mobile: a composição completa (introdução, descrição, cards e controles) ocupa uma janela sticky de altura medida; a rolagem vertical traduz a faixa horizontal proporcionalmente até o último card. As setas também navegam pelo avanço da cena; ela libera naturalmente ao fim, sem esconder nenhuma seção adjacente. Desktop permanece manual. Telas muito baixas ou movimento reduzido usam a navegação manual para garantir que nada seja cortado.


## V8 — grafismo caligráfico customizado
- Substitui as letras TF retas da V7 por uma composição única “Dra. Thais”, em curvas vetoriais, com capitais swash, hierarquia entre título e nome, inclinação editorial e arremate curvo. Não é uma assinatura pessoal/autógrafo. A composição usa a família aberta Mea Culpa, convertida em contornos, sem nova dependência de fonte no navegador.
- Tons cobre e dourado suave já existentes. No desktop a arte fica entre o cenário e o recorte e conserva o tracking diferencial. No mobile, máscara alfa inversa derivada do recorte existente e alinhada ao master vertical de 690×941; protege o rosto, cabelo, corpo e preserva os pixels originais da foto. Sem alterar o enquadramento, cores, copy ou outras seções.
- Composições ópticas revisadas localmente em desktop e mobile, incluindo o contorno do rosto. Validação visual do layout completo no navegador segue pendente.

## V9 — remoção do grafismo
- Removidas somente as letras caligráficas no plano intermediário e no fallback mobile. Preservados os planos fotográficos, o tracking do cenário, a logo, o enquadramento, a copy e todas as demais seções/efeitos.

## V10 — vídeo do manifesto ligado ao scroll
- Substituído o fundo estático “família” pelo vídeo de mãos fornecido pelo usuário. A fonte vertical é recortada responsivamente, sem deformação; a sobreposição escura protege a leitura.
- O vídeo (10 s) é sincronizado à mesma timeline GSAP da expansão, da digitação e da retração: gesto inicial na expansão, ação principal durante a entrada dos caracteres e último quadro ao término. Voltar o scroll reverte os quadros. Sem autoplay, áudio ou loop.
- H.264 com quadros-chave a cada 0,25 s, faststart e poster WebP; carregamento sob demanda ao se aproximar da seção. Se o vídeo falhar ou o movimento reduzido estiver ativo, o poster mantém a composição. Removida a lente que exibia a foto antiga por cima do fundo.

## V11 — enquadramento próprio para desktop
- A tela a partir de 900 px usa o novo vídeo horizontal de origem, com poster correspondente, preservando o vídeo vertical em telas menores. Uma única mídia é carregada na aproximação da seção; mudanças de breakpoint selecionam o quadro equivalente do novo arquivo. A mesma timeline GSAP, a digitação, os gestos e a transição da V10 são preservados.

## V12 — marca integrada à hero desktop
- Retirado o menu flutuante no layout desktop (a partir de 721 px); a mesma logo original fica dentro da composição, imediatamente acima da identificação “Direito de Família • Chapecó/SC”, alinhada com a copy. Ajustado apenas o respiro vertical da hero para aproveitar a área do antigo menu. Mobile, vídeos e efeitos existentes preservados.

## V13 — FAQ editorial
- Perguntas apresentadas em cartões marfim com borda quente, cantos suaves e ícone circular de expansão. O item aberto recebe destaque cobre, contraste reforçado e resposta separada por um traço sutil. Espaçamento e tipografia ajustados para desktop e mobile.
- Os rótulos interativos das perguntas permanecem legíveis por inteiro, sem digitação vinculada à rolagem (evita palavras incompletas). Mantidas as respostas originais, animações de altura e opacidade, fechamento de uma resposta ao abrir outra, teclado nativo e fallback de movimento reduzido.

## V14 — introdução do FAQ acompanha a rolagem no desktop
- Título, identificação e descrição do FAQ acompanham a viewport a partir de uma margem superior confortável enquanto os cartões de perguntas passam. A translação usa a posição já renderizada pelo ScrollSmoother e se limita à altura real do grid, liberando naturalmente o bloco ao terminar a seção. A altura é recalculada ao abrir/fechar perguntas, inclusive durante a transição, sem espaçadores, sem bloquear o scroll e sem modificar a composição mobile.
- Em visores baixos demais para acomodar a introdução, o bloco permanece no fluxo para permitir a leitura completa.

## V15 — carrossel de atuação com seção fixa no desktop
- A composição completa de áreas de atuação permanece na viewport enquanto a rolagem vertical percorre os cinco cartões horizontalmente. A distância vertical é igual à distância horizontal efetiva; ao atingir o último cartão, o bloco segue no fluxo normal para a próxima seção. Scroll reversível, controles e navegação por teclado continuam disponíveis, vinculados à posição vertical.
- A translação desktop usa a posição renderizada pelo ScrollSmoother, sem alterar nem ocultar seções adjacentes. A implementação sticky mobile existente foi preservada. Se toda a composição não couber na altura da viewport, permanecem os controles manuais; no modo de scroll vinculado, o arraste manual do mouse deixa de disputar com o scroll vertical.

## V16 — cards editoriais com iconografia
- Cinco ícones vetoriais originais em traço cobre representam guarda e convivência (família), pensão alimentícia (apoio financeiro), revisão de pensão (revisão documental), execução de alimentos (balança jurídica) e divórcio (alianças separadas). São decorativos e não alteram o nome acessível dos cards.
- Cards refinados com superfícies marfim, bordas quentes, cantos suaves, ícones com fundo champanhe e ação circular no padrão da página. Organizados no topo no desktop e junto ao título em telas compactas, para preservar a altura do carrossel fixado. Conteúdo, navegação, spotlight/tilt e lógica do scroll permanecem intactos.

## V17 — transição de fundo sem faixa
- Removida a faixa de tópicos entre a hero e a seção de atuação. As áreas continuam detalhadas nos cards.
- A composição fixa de atuação deixa de impor um fundo marfim próprio: utiliza o mesmo canvas cromático contínuo do restante da página, inclusive no mobile. O contraste acompanha a paleta global, mantendo as superfícies individuais dos cards.
- O intervalo da transição foi ampliado e limitado à distância real entre cenas adjacentes, evitando sobreposição entre blends em seções curtas. A rolagem, fixação e demais efeitos foram preservados.
