# Love in code — carta em partículas ASCII
Experiência independente, criada para TFBuilder: envelope procedural formado por caracteres, selo de coração, carta animada e rosa 3D. Não é uma cópia do vídeo de referência.
## Execução
Sirva a pasta por HTTP. Fluxo: envelope → abertura da aba → leitura digitada → surpresa → florescimento → repetir. A mensagem é demonstrativa, editável em `index.html` no elemento #message-accessible e no fallback noscript.
## Runtime
Canvas 2D com projeção perspective para envelope, atlas de caracteres e densidade responsiva. Rosa paramétrica reaproveitada de rose-immersive, render Three.js r170/WebGL quando disponível, Canvas com projeção 3D quando indisponível. Poster local, render por aproximação temporal, movimento do ponteiro, fases com requestAnimationFrame, pausa por visibilidade, preferência por movimento reduzido. Sem áudio, formulário, rastreamento ou backend.
## Licenças
Rose model derivado de FORM//FLUX por Sxnjiq (https://github.com/Sxnjiq/formflux), MIT; mantenha LICENSE e LICENSE-THREE. Envelope, composição e texto são novos. Código das outras páginas não é alterado.
## Validação
Sintaxe dos módulos checada com node --check. Validação de publicação e interação documentada separadamente; WebGL real e dispositivos físicos exigem teste específico.
