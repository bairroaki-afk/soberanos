// Configuração central do site.
export const SITE = {
  name: 'Soberanos',
  url: 'https://soberanos.com.br',
  description:
    'Site de torcedor do São Paulo: como escolher a camisa, presentes para são-paulino, guia do Morumbis, história do Soberano e vitrine com links da Shopee.',
  locale: 'pt_BR',
  lang: 'pt-BR',
  email: 'contato@soberanos.com.br',
  // Mesma conta do AdSense do Brasil Viagem. O site precisa ser adicionado e aprovado no painel do AdSense.
  adsenseClient: 'ca-pub-3241057099489363',
  adsenseSlots: { topo: '', meio: '', fim: '' } as Record<'topo' | 'meio' | 'fim', string>,
  googleVerificacao: '',
  bingVerificacao: '3EF541E06178D3B46109DD1BE8CEF34D',
  gaId: 'GTM-PZNTFLZS', // Tag do Google (GA4) criada em 05/12/2026
};

export const AUTOR = {
  nome: 'Flávio Cerqueira',
};

// Temas do site (1º nível da URL)
export const TEMAS: Record<string, { nome: string; icone: string; resumo: string }> = {
  camisas: { nome: 'Camisas e roupas', icone: '👕', resumo: 'Modelos, tamanhos, original x réplica e como não cair em golpe.' },
  presentes: { nome: 'Presentes', icone: '🎁', resumo: 'Ideias de presente para são-paulino por faixa de preço e idade.' },
  estadio: { nome: 'Ir ao estádio', icone: '🏟️', resumo: 'Como chegar ao Morumbis, ingressos, setores e o que levar.' },
  noticias: { nome: 'Notícias', icone: '📰', resumo: 'Jogos que decidem a temporada, mercado da bola e movimentações do elenco.' },
  historia: { nome: 'História e títulos', icone: '🏆', resumo: 'Títulos, ídolos, apelidos e momentos que marcaram o tricolor.' },
};

export const MENU = [
  { nome: 'Notícias', href: '/noticias/' },
  { nome: 'Loja', href: '/loja/' },
  { nome: 'Camisas', href: '/camisas/' },
  { nome: 'Presentes', href: '/presentes/' },
  { nome: 'História', href: '/historia/' },
  { nome: 'Todos os guias', href: '/guias/' },
];
