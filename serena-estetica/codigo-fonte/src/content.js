// Dados fictícios para demonstração. Substitua pelos dados autorizados da sua marca.
export const business = {
  name: 'Serena Estética',
  descriptor: 'Estética & bem-estar',
  professional: 'Clara Monteiro',
};

export const serviceGroups = [
  {
    id: 'facial', number: '01', eyebrow: 'Pele e cuidado facial', title: 'Seu rosto, seu tempo.',
    description: 'Um momento de atenção à pele, com uma rotina pensada a partir das suas preferências.',
    highlights: ['Limpeza de pele', 'Hidratação facial', 'Ritual de luminosidade'],
    services: [
      { name: 'Limpeza de pele essencial', price: 190 },
      { name: 'Hidratação facial', price: 150 },
      { name: 'Ritual de luminosidade', price: 210 },
      { name: 'Massagem facial', price: 130 },
    ],
  },
  {
    id: 'bemestar', number: '02', eyebrow: 'Pausa e bem-estar', title: 'Leveza na sua rotina.',
    description: 'Rituais que convidam você a desacelerar e reservar um tempo para si.',
    highlights: ['Ritual relaxante', 'Spa dos pés', 'Cuidado das mãos'],
    services: [
      { name: 'Ritual relaxante', detail: '60 minutos', price: 220 },
      { name: 'Spa dos pés', price: 95 },
      { name: 'Cuidado das mãos', price: 85 },
      { name: 'Pausa express', detail: '30 minutos', price: 120 },
    ],
  },
  {
    id: 'corporal', number: '03', eyebrow: 'Corpo e autocuidado', title: 'Um intervalo só seu.',
    description: 'Uma seleção de cuidados para transformar uma pausa em um momento especial.',
    highlights: ['Massagem relaxante', 'Esfoliação corporal', 'Hidratação corporal'],
    services: [
      { name: 'Massagem relaxante', price: 180 },
      { name: 'Esfoliação corporal', price: 145 },
      { name: 'Hidratação corporal', price: 160 },
      { name: 'Ritual corpo inteiro', detail: '90 minutos', price: 290 },
    ],
  },
];

export const featuredPackage = {
  name: 'Ritual Serena', price: 490,
  includes: ['1 cuidado facial hidratante', '1 massagem relaxante', '1 spa dos pés', 'Um momento reservado para você'],
};

// Todos os relatos e nomes abaixo são fictícios. Retratos gerados por IA.
export const testimonials = [
  { id: 'marina', name: 'Marina A.', service: 'Cuidado facial', quote: 'Gostei de ter tempo para conversar sobre a minha rotina. O cuidado começou na escuta e continuou em cada detalhe.' },
  { id: 'beatriz', name: 'Beatriz C.', service: 'Ritual relaxante', quote: 'Um ambiente acolhedor e uma pausa que eu estava precisando. Saí com vontade de reservar mais momentos assim para mim.' },
  { id: 'luiza', name: 'Luiza R.', service: 'Ritual Serena', quote: 'O que mais me marcou foi a atenção. Tudo foi explicado com calma, e eu me senti à vontade do começo ao fim.' },
].map(item => ({ ...item, src: `/images/serena/${item.id}.webp`, alt: `Retrato gerado por IA de ${item.name}, personagem fictícia` }));

export const faqs = [
  { question: 'Como funciona a avaliação?', answer: 'A proposta é começar com uma conversa sobre expectativas, preferências e rotina, antes de escolher os cuidados.' },
  { question: 'Preciso escolher um cuidado antes de conversar?', answer: 'Não. Você pode explorar as opções e preparar uma mensagem com o que gostaria de conhecer.' },
  { question: 'Os valores e depoimentos são reais?', answer: 'Não. Esta página é um template demonstrativo: marca, profissional, relatos e preços são fictícios. Os retratos foram gerados por inteligência artificial.' },
  { question: 'Posso agendar por esta página?', answer: 'Você pode experimentar o formulário e preparar uma mensagem. Nenhum dado é enviado e nenhum horário é reservado nesta demonstração.' },
];

export const formatPrice = amount => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(amount);
