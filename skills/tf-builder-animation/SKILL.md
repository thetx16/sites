---
name: tf-builder-animation
description: Direção cinematográfica e produção incremental de animações autorais por código, de roteiro e storyboard até render determinístico, áudio e controle de qualidade. Ativar com @TFBuilder Animation, @TFAnimation ou pedido de vídeo narrativo TFBuilder.
---
# TFBuilder Animation

## 0. Orquestração
Leia AGENTS.md e [o estudo de produção](../../inteligencia/estudos/tf-builder-animation.md). Para personagem humano ou mascote, consulte também a skill tf-character-3d-motion-hub, especialmente anatomia, rig e expressões. Para integração em site, siga tf-web-builder quanto a compatibilidade web. Não reconstrua obra, game, música ou assets protegidos; referências ensinam técnicas, não autorizam cópias. Use originais e assets autorizados e registre sua origem/licença. Produza em Three.js + FFmpeg por padrão para vídeo procedural; C++/OpenGL ou Blender são alternativas quando o projeto e o ambiente justificarem. Verifique ferramentas, versões, GPU/CPU, espaço e tempo antes de prometer qualidade.

## 1. Desenvolvimento narrativo — antes de renderizar
- Transforme a ideia em premissa de uma frase, protagonista, desejo, obstáculo, aposta emocional, mudança irreversível e pergunta que abre o próximo capítulo.
- Para vídeo curto, proponha gancho visual e sonoro nos primeiros 1–3 s: anomalia concreta, contraste, ação intrigante ou antecipação do clímax. Mostre uma pergunta antes de explicar. Evite suspense sem consequência, frases genéricas de motivação e narração que apenas descreve a imagem.
- Escreva roteiro, duração e storyboard cronometrado. Cada plano: intenção emocional, ação visível, escala/enquadramento, lente aproximada/FOV, posição, movimento e motivação da câmera, luz, cor, áudio, transição, elemento de continuidade e critério de aceitação. Controle eixo de ação, direção de olhar, screen direction e escala do personagem.
- Dê tempo para intenção, reação e revelação. Corte pela ação, não por cronômetro arbitrário; use planos de detalhe, plano de contexto, reação e pausa quando necessários. Em 20–30 s, evite comprimir cada ação em fração de segundo.
- Proponha narração em português brasileiro, se pertinente, com pausas e subtexto. Estime tempo de leitura pela locução real. Não ultrapasse a duração, nem acelere a fala para encaixar a qualquer custo.
- Aguarde aprovação do roteiro quando o usuário solicitar essa etapa; se autorizou produção direta, siga. Trave os elementos aprovados, versionando revisões.

## 2. Pré-produção e bloqueios
- Defina target (estilizado, semi-realista, realista), resolução, FPS, duração, lente, paleta de cada mundo, clima, tipo de personagem e composição mobile. Default de Reels: 9:16, 1080x1920, 30 fps, duração solicitada.
- Faça smoke test: importar dependências, renderizar quadro e sequência curta, medir tempo/memória, verificar exportação MP4/áudio. Não presumir GPU.
- Faça blockout cinza com primitivas APENAS para validar ação, escala, câmera, interseções e ritmo. Teste início/meio/fim de todos os planos. Aprove a continuidade antes dos efeitos.
- Crie animatic de baixa resolução antes de render final. Trave timeline, seed e eixos. Não use tempo real, deltaTime de requestAnimationFrame ou Math.random sem seed na renderização. Use t = frame/fps; simulações devem ser analíticas, pré-calculadas ou reiniciáveis/reproduzíveis; acessar frames fora de ordem deve preservar resultado.

## 3. Gates do personagem
- Canonize proporções e identidade: frente, perfis, costas, 3/4 e close de rosto. Para anatomia humana convincente use modelo humano autorizado rigado ou malha esculturada/retopologizada. Geometria paramétrica é alternativa estilizada quando aceita; não chamar de humano realista sem avaliação.
- Cabeça com crânio, mandíbula, queixo, maçãs, órbitas, nariz, narinas, boca/lábios, pálpebras, íris/pupilas, sobrancelhas, orelhas e cabelo com silhueta/textura. Olhos posicionados no volume, não colados sobre uma esfera. Teste luz neutra e contraluz.
- Corpo com pescoço, ombros, cintura/quadril, volumes musculares simplificados, cotovelos/joelhos, mãos/dedos e pés proporcionais; evitar aparência de boneco segmentado, juntas esféricas visíveis, mangas separadas, interpenetração, roupas flutuantes e simetria rígida.
- Rig: peso, contato dos pés, IK/FK quando cabível, centro de massa, corrida com suspensão/aterrissagem, braço oposto à perna, transferência de peso e articulações. Valide intermediários, não só poses-chave.
- Atuação: antecipação, olhos primeiro, cabeça depois, tronco e membros em sequência, aceleração/desaceleração, arco, follow-through e recuperação. Piscadas, respiração, expressões coordenadas e assimetria leve, com intenção de cada plano. Sincronizar boca se houver diálogo visível; narração off não exige lip sync.
- Gate: verificar personagem isolado (frente, perfil, costas, 3/4, close neutro e expressão) e em movimento. Se aparência humana for requisito, não aprovar esfera/cápsulas sem detalhe; parar e resolver asset/rig quando necessário. Não esconder defeitos com névoa, corte ou blur.

## 4. Sprints cumulativos de qualidade
Leia o estudo para critérios. Implemente um sprint por vez, capture comparativos no mesmo enquadramento e preserve o que foi aprovado. Toggle para debug quando útil. Nenhum efeito deve ser ativado só para preencher checklist; quando não aplicável, justifique. Diferencie efeito físico, aproximação e não executado.
1. Geometria e instancing: silhueta, escala, variedade, composição, objetos de cena e densidade.
2. Materiais/texturas PBR ou procedurais: albedo, roughness, normal/bump, metalness conforme material, microdesgaste, imperfeições e UV.
3. Reflexos: material molhado, poças e espelho/lago com reflexão planar real quando exigida; Fresnel, ondulação, roughness e distinção entre água e solo.
4. Iluminação: HDRI autorizado ou ambiente procedural, luz-chave, fill/rim, emissivos, sombras suaves e contato/oclusão ambiente.
5. Atmosfera: fog de profundidade, luz volumétrica/god rays, chuva/poeira/partículas vinculadas à ação, respingos e interação com o ambiente; dispersão subsuperficial em materiais pertinentes.
6. Pós: color grading com intenção por cena, exposição, bloom contido, motion blur por amostragem temporal/vetores, DOF motivado, vinheta e ruído/grão de filme sutil, sem encobrir rosto. Sem flicker ou clipping indevido.

## 5. Áudio e montagem
- Voz masculina encorpada e grave moderada, dramática e com suspense quando a direção pedir; respeite idioma e personalidade definidos. Narração clara à frente de efeitos e trilha, use automação/ducking e compressão/EQ moderadas. Evite clipping e voz artificial exagerada.
- Trabalhe com voz, ambiente, foley e música em pistas separadas. Música original/autorizações verificadas; não use gravações protegidas sem material autorizado. Use ferramentas de geração de áudio disponíveis conforme a política aplicável.
- Master de referência para redes: cerca de -16 a -14 LUFS integrados, true peak até -1 dBTP; ajuste ao destino e à dinâmica. Verifique inteligibilidade mesmo em alto-falante de celular, compare voz com chuva e trilha; se a voz já aprovada existir, preserve-a e ajuste a mixagem sem regravar desnecessariamente.

## 6. Exportação, entrega e aprendizado
- Render quadro a quadro numerado, com seed, frame rate e resolução internas documentadas. Preferir FPS nativo. Se usar interpolação/frame blending ou upscale, declarar claramente e conferir artefatos, principalmente mãos, pés e cortes. Não misture quadros de planos distintos.
- FFmpeg H.264/AAC, yuv420p, faststart, proporção 9:16 onde aplicável. Conferir ffprobe (dimensões, fps, duração, frames, áudio), decodificação completa, continuidade visual e níveis. Guarde projeto editável, timeline, scripts, manifesto de assets, configurações e mix.
- Entregue MP4 visualizável diretamente no chat para validação; ZIP somente se solicitado ou necessário ao fluxo. Não enviar ao Drive/OneDrive nem publicar o vídeo antes de validação final e autorização de destino. Não sobrescrever versões aprovadas.
- Registre aprendizados no estudo/diário técnico e, quando cabível, no registro de inteligência conforme schema; não conte sprints propostos, testes não executados ou versão ainda não aprovada como resultados aprovados. Para reusar, leia os registros, faça diagnóstico e aplique apenas padrões pertinentes.
