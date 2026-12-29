# Inteligência de produção TF
Registro público mínimo de decisões técnicas efetivamente utilizadas.
- Um JSON por projeto concluído ou publicado, com ID opaco não relacionado ao cliente (p-xxxxxxxx).
- Use registro.schema.json e templates/registro.json. O exemplo é fictício e não entra nas estatísticas.
- Uma referência/padrão conta uma vez por projeto. Refação atualiza o mesmo arquivo; acrescente uma revisão de tipo padronizado. Só marque publicado se confirmado.
- Use identificadores técnicos em kebab-case (hero-multicamadas, cta-pill, parallax-suave, tipografia-editorial, mobile-first), sem nomes de clientes.
- Aprovação explícita exige manifestação do usuário; caso contrário, nao-confirmada. Não conte sugestões ou elementos rejeitados.
- Não inclua copy, marcas, nomes, URLs privadas, dados pessoais, credenciais, webhooks, imagens ou informações comerciais. O histórico Git é público; na dúvida, omita.
- Registre IDs reais do catálogo e commit quando conhecido; não deduza uso pela mera existência de um site no acervo.
- Execute node inteligencia/scripts/relatorio.cjs (opcional: data YYYY-MM-DD) para resumo de frequência, recência e aprovações.
- Use o resumo como sinal de preferência, não obrigação nem prova de conversão.

## Estado inicial
Nenhum projeto histórico foi retroativamente contabilizado: o catálogo não prova reutilização. Novos registros serão feitos no encerramento das entregas conforme a skill. O repositório não executa sozinho a IA nem registra automaticamente uma publicação sem agente/pipeline autorizado.

## Estudos técnicos reutilizáveis
- [Avatar a partir de uma imagem frontal](engenharia-reversa/stitch-particulas.md) — preparação do recorte, profundidade 2.5D, ligação entre frente e verso, pescoço e módulos do TFBuilder.
- [Avatar em partículas — engenharia reversa e pipeline](../secoes/hero/avatar-particulas/ENGENHARIA-REVERSA.md): shaders, iluminação, tracking, contrato binário, reconstrução de assets e morph por scroll. Estudo de referência, não registro estatístico de projeto concluído.

- [Character 3D & Motion Hub](estudos/character-3d-motion-hub.md): histórico ZIKI, gates anatômicos e pipeline Colab; infraestrutura implementada, inferência GPU pendente. Não contabilizar como nova entrega de site.

- [Animações de logo por anatomia SVG](estudos/animacoes-logo-svg.md): modelagem por peças, eixos, contornos, partículas, Light Trace e morph; referência técnica obrigatória para aberturas. Estudo de biblioteca, não registro de aprovação de projeto.

- [Rose — caracteres em superfícies 3D](../efeitos/efeitos-3d/rose-particulas/README.md): port da geometria procedural MIT, atlas de caracteres, instâncias GPU e florescimento interativo; estudo em validação visual.

- [ROSE — landing page imersiva](engenharia-reversa/rose-immersive.md): sincronização de lettering por silhueta e escultura 3D persistente por scroll.

- [Love in code — carta em partículas ASCII](engenharia-reversa/love-letter-ascii.md): abertura articulada, texto digitado, montagem por face e rosa paramétrica.

- [Girassol em ASCII](engenharia-reversa/love-letter-sunflower.md): filotaxia, pétalas radiais e atlas multicolor.

- [Hero vetorial editorial responsiva](estudos/hero-vetorial-editorial-responsiva.md): SVG local autoral, composição responsiva, comparador 2D e limites de uso como demonstração.

- [TFBuilder Animation — direção cinematográfica e sprints](estudos/tf-builder-animation.md): roteiro, ganchos, storyboard, anatomia e acting, materiais, reflexos, luz, atmosfera, pós-produção, áudio e exportação determinística. [Skill de execução](../skills/tf-builder-animation/SKILL.md). Estudo cumulativo; aprovação depende da validação de cada produção.

## Evolução entre agentes
O [Protocolo de evolução compartilhada](PROTOCOLO-EVOLUCAO.md) define consulta por versão, registro de uso, manutenção de engenharia reversa, novos estudos e promoção de regras. O [guia OpenCode](../integracoes/opencode/README.md) instala a skill de acesso global sem duplicar essa inteligência. A base GitHub permanece a fonte canônica de qualquer agente com acesso autorizado.
