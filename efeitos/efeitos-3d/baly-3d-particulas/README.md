# BALY 3D Partículas — V1

Protótipo conceitual de lata gerado a partir de quatro fotografias (frente, verso, topo e base). Geometria procedural de revolução, altura relativa 2,415 e diâmetro 1,07; sem medidas físicas confirmadas. Laterais interpoladas das fotos, rótulo retificado aproximadamente; topo, anel, abertura e base simplificados. Não é escaneamento 3D nem reprodução comercial exata. Demonstração independente, não oficial da marca.

- index.html: demonstração autônoma WebGL; abra no Chrome/Edge com aceleração gráfica. Tracking, luz, giro, montagem, dispersão, densidade e tamanho de ponto. Sem dependências externas.
- baly-prototipo.glb: malha texturizada, unidades relativas.
- points.bin: 66.000 pontos, 12 bytes por ponto: int16 little endian XYZ / 20000, int8 normal XYZ / 127, uint8 RGB. Formato próprio, diferente do BIN original Sintonia.
- rotulo-aproximado.webp: textura reconstruída das fotos.
- preview-*.webp: vistas estáticas renderizadas da nuvem de pontos.

## Referência e validação
Estudo técnico: [avatar-particulas](../../../secoes/hero/avatar-particulas/ENGENHARIA-REVERSA.md). O piloto foi construído com geometria procedural e WebGL nativo, sem reutilizar o bundle Sintonia. Geração do modelo e dados concluída, visualização estática conferida, sintaxe JS checada. WebGL não disponibilizado pelo navegador de teste do ambiente, portanto interatividade e FPS não confirmados em hardware real. Sem morph de outro produto. Aguardando validação do usuário, com tag Em construção.

O HTML autônomo é publicado pelo build da biblioteca; os demais assets mestres permanecem no GitHub. As fotos originais, com fundo pessoal, não são publicadas. O produto e logotipo são utilizados apenas neste estudo conceitual, sem alegação de parceria ou autorização comercial da marca.

## Integridade
- points.bin: cf848d2f05537601e5543472ba6d6785a7c780b6
- preview-verso.webp: a522f481012ce8b244e48942830066dedcf2d8d7
- baly-prototipo.glb: 7a30f7210f1745cb2df8fc6cfe27a07733a3dc15
- preview-frente.webp: 2801e600d6b16cf7607e11f0d1b0b692354ddda4
- preview-lateral.webp: 689de582f5726ebd29e0fa320ba2f165b0641c92
- index.html: 2099702df004f262d28ce5a65223fd738035669b
- rotulo-aproximado.webp: b8168417c2168fc464405494791d771202d93ca1
