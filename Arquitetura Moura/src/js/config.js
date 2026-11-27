// =============================================================================
// Dados de contato (EXEMPLO: troque pelos reais antes de publicar para valer).
// Qualquer <a data-wa="<contexto>"> da página vira link de WhatsApp com a
// mensagem do contexto (ver main.js). Contexto sem mensagem usa 'padrao'.
// O formulário de briefing (dobra contato) monta a mensagem com
// `mensagemBriefing(dados)` e abre `linkWhatsAppTexto(texto)`.
// =============================================================================
export const WHATSAPP = '5511900000000'; // exemplo, número inválido de propósito
export const EMAIL = 'estudio@mouraarquitetura.com.br'; // exemplo
export const INSTAGRAM = '@moura.arq'; // exemplo

export const MENSAGENS = {
  padrao: 'Olá, vim pelo site da Moura Arquitetura e gostaria de conversar sobre um projeto.',
  topo: 'Olá, vim pelo site da Moura Arquitetura e gostaria de começar um projeto.',
  nav: 'Olá, vim pelo site da Moura Arquitetura e gostaria de conversar sobre um projeto.',
  manifesto: 'Olá, vim pelo site e gostaria de conhecer melhor o estúdio.',
  projetos: 'Olá, vim pelo site e gostaria de receber o portfólio completo do estúdio.',
  croqui: 'Olá, vim pelo site e gostaria de entender como funciona o estudo preliminar.',
  materiais: 'Olá, vim pelo site e gostaria de conversar sobre os materiais do meu projeto.',
  processo: 'Olá, vim pelo site e gostaria de agendar a primeira conversa (etapa de escuta).',
  estudio: 'Olá, vim pelo site e gostaria de conversar com a arquiteta Cecília Moura.',
  duvidas: 'Olá, vim pelo site e tenho uma dúvida sobre como o estúdio trabalha.',
  contato: 'Olá, vim pelo site da Moura Arquitetura e gostaria de conversar sobre um projeto.',
  flutuante: 'Olá, vim pelo site da Moura Arquitetura e gostaria de conversar sobre um projeto.',
};

/** Link de WhatsApp com um texto qualquer. */
export function linkWhatsAppTexto(texto) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

/** Link de WhatsApp com a mensagem de um contexto (data-wa). */
export function linkWhatsApp(contexto = 'padrao') {
  return linkWhatsAppTexto(MENSAGENS[contexto] || MENSAGENS.padrao);
}

/**
 * Mensagem do briefing (formulário da dobra contato). Campos vazios somem.
 * @param {{nome?: string, tipo?: string, local?: string, area?: string,
 *          prazo?: string, mensagem?: string}} d
 */
export function mensagemBriefing(d = {}) {
  const linhas = ['Olá, vim pelo site da Moura Arquitetura. Segue meu briefing:'];
  const campo = (rotulo, valor) => {
    const v = (valor || '').trim();
    if (v) linhas.push(`• ${rotulo}: ${v}`);
  };
  campo('Nome', d.nome);
  campo('Projeto', d.tipo);
  campo('Local', d.local);
  campo('Área aproximada', d.area);
  campo('Momento', d.prazo);
  campo('Sobre o projeto', d.mensagem);
  return linhas.join('\n');
}
