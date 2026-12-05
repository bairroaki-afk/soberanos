// Vitrine de afiliado: links gerados no painel Shopee Afiliados do Flávio em 05/12/2026.
// Não guardar preço aqui: preço e estoque mudam todo dia. O botão manda para a Shopee.
// Para tirar um produto do ar, apague a linha. Para trocar, gere um link novo em
// affiliate.shopee.com.br > Oferta de produto > Obter link.

export type Categoria = 'camisas' | 'agasalhos' | 'bones' | 'canecas';

export interface Produto {
  nome: string;
  categoria: Categoria;
  img: string;
  url: string;
  // Frase curta para quem é (sem preço, sem prometer nada que o anúncio não diga)
  nota?: string;
}

export const CATEGORIAS: Record<Categoria, string> = {
  camisas: 'Camisas',
  agasalhos: 'Jaquetas e agasalhos',
  bones: 'Bonés',
  canecas: 'Canecas',
};

const IMG = 'https://down-bs-br.img.susercontent.com/';

export const PRODUTOS: Record<string, Produto> = {
  'camisa-stencil-branca': { nome: 'Camisa São Paulo Stencil branca', categoria: 'camisas', img: IMG + 'sg-11134201-7rdxt-m0j4uawjrais08.webp', url: 'https://s.shopee.com.br/2gDG2h4q6I', nota: 'Uma das mais vendidas da busca, modelo branco do dia a dia.' },
  'camisa-stencil-braziline': { nome: 'Camisa São Paulo Stencil branca (Braziline)', categoria: 'camisas', img: IMG + 'br-11134207-820mf-mlclzcyurwn889.webp', url: 'https://s.shopee.com.br/3VmN2FevfB', nota: 'Versão masculina da Braziline, que fabrica peças licenciadas.' },
  'camisa-change-preta': { nome: 'Camisa São Paulo Change preta', categoria: 'camisas', img: IMG + 'sg-11134201-7rdy8-m0j4x2gu24n24f.webp', url: 'https://s.shopee.com.br/20xZFUXRMf', nota: 'Para quem prefere preto no lugar do branco.' },
  'camisa-tela-branca': { nome: 'Camisa São Paulo Tela branca', categoria: 'camisas', img: IMG + 'sg-11134201-7rd4q-m7th1obmelyf4d.webp', url: 'https://s.shopee.com.br/30q6RKpZ0B' },
  'camisa-classmate': { nome: 'Camisa São Paulo Classmate', categoria: 'camisas', img: IMG + 'sg-11134201-820nd-mncy345ho2khe6.webp', url: 'https://s.shopee.com.br/80EmOWjNsz', nota: 'O anúncio informa que é licenciada.' },
  'camisa-feminina-rosa': { nome: 'Camisa São Paulo feminina rosa', categoria: 'camisas', img: IMG + 'sg-11134201-81zue-mn05p6raulttd4.webp', url: 'https://s.shopee.com.br/8AYCaoeko4', nota: 'Modelagem feminina.' },
  'camisa-stencil-juvenil': { nome: 'Camisa São Paulo Stencil juvenil', categoria: 'camisas', img: IMG + 'sg-11134201-7rdxb-lzmiw9k382if0e.webp', url: 'https://s.shopee.com.br/50bAoze1Rz', nota: 'Tamanhos para adolescentes.' },
  'camisa-stencil-infantil': { nome: 'Camisa São Paulo Stencil infantil', categoria: 'camisas', img: IMG + 'sg-11134201-8258m-mqm6crvfgvtb95.webp', url: 'https://s.shopee.com.br/9pgQZshcbB', nota: 'Para crianças; confira a tabela de idade no anúncio.' },
  'camisa-retro-1976': { nome: 'Camisa retrô São Paulo 1976', categoria: 'camisas', img: IMG + 'br-11134207-7r98o-m1odfc93upl42e.webp', url: 'https://s.shopee.com.br/7VIVnb3hdI', nota: 'Modelo retrô, bom para presente.' },
  'camisa-retro-tokyo-1993': { nome: 'Camisa retrô São Paulo Tóquio 1993', categoria: 'camisas', img: IMG + 'sg-11134201-7rcdw-m65m2ldzp4n48e.webp', url: 'https://s.shopee.com.br/8fUTBkuSRI', nota: 'Lembra o bicampeonato mundial de 1992 e 1993.' },
  'camisa-retro-1991-away': { nome: 'Camisa retrô São Paulo 1991 listrada', categoria: 'camisas', img: IMG + 'sg-11134201-824if-mfbib2vt02yy2c.webp', url: 'https://s.shopee.com.br/1gKiqtTpzA', nota: 'Versão listrada vermelha, branca e preta.' },
  'jaqueta-corta-vento-preta': { nome: 'Jaqueta corta-vento São Paulo preta com capuz', categoria: 'agasalhos', img: IMG + 'br-11134207-820lp-mwau5o40j8xv74.webp', url: 'https://s.shopee.com.br/8AYCasZ5CC', nota: 'Opção mais em conta para dia de jogo com chuva.' },
  'jaqueta-estrutura-cinza': { nome: 'Jaqueta São Paulo Estrutura cinza', categoria: 'agasalhos', img: IMG + 'sg-11134201-8260t-mkntrtpb3imf17.webp', url: 'https://s.shopee.com.br/50bAp3yKvu' },
  'jaqueta-trc-preta': { nome: 'Jaqueta corta-vento São Paulo TRC preta', categoria: 'agasalhos', img: IMG + 'sg-11134201-8259p-mqhn7n6z9te4e2.webp', url: 'https://s.shopee.com.br/AAJGyYn7ik' },
  'bone-oficial': { nome: 'Boné São Paulo Futebol Clube', categoria: 'bones', img: IMG + 'sg-11134201-8258o-ms34ak48c7bb20.webp', url: 'https://s.shopee.com.br/AAJGyZDri1', nota: 'O anúncio informa que é oficial.' },
  'bone-supercap-bordado': { nome: 'Boné São Paulo Supercap bordado', categoria: 'bones', img: IMG + 'sg-11134201-825b7-muat9ir2qscn76.webp', url: 'https://s.shopee.com.br/BVv4C2n2X', nota: 'O anúncio informa que é licenciado.' },
  'bone-supercap': { nome: 'Boné São Paulo Supercap', categoria: 'bones', img: IMG + 'sg-11134201-81zw6-mmq7mnx4hgxs9e.webp', url: 'https://s.shopee.com.br/9V3aBLpbKS' },
  'bone-new-era-9fifty': { nome: 'Boné New Era São Paulo 9Fifty aba reta', categoria: 'bones', img: IMG + 'sg-11134201-82608-mmghnkb4n37z4d.webp', url: 'https://s.shopee.com.br/2VtpqU37R0', nota: 'Aba reta, preto.' },
  'caneca-tricolor': { nome: 'Caneca São Paulo tricolor', categoria: 'canecas', img: IMG + 'br-11134207-820l9-mrj840hjwj5x26.webp', url: 'https://s.shopee.com.br/60Ti0vTOMy' },
  'caneca-ceramica-prime': { nome: 'Caneca São Paulo cerâmica 350 ml', categoria: 'canecas', img: IMG + 'br-11134207-7r98o-m0j22f7voqjh6a.webp', url: 'https://s.shopee.com.br/AAJGyaQezh' },
  'caneca-infantil': { nome: 'Caneca infantil de plástico São Paulo', categoria: 'canecas', img: IMG + 'br-11134207-81z1k-mf2mw69n4sg53f.webp', url: 'https://s.shopee.com.br/3VmN2Kyycr', nota: 'Plástico, para criança pequena.' },
};

export const produtosDa = (c: Categoria) => Object.entries(PRODUTOS).filter(([, p]) => p.categoria === c);
