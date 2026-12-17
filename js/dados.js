// Catálogo do Ateliê Espaço Bebê.
// Coleção Renascer: preços e itens do catálogo oficial no Canva (link do Linktree da loja).
// Personalizados: peças fotografadas por clientes; valor só por orçamento.
export const WHATS = '5581997420935';

export const PRODUTOS = [
  {
    id: 'kit-berco', nome: 'Kit Berço Renascer', linha: 'renascer', preco: 1650,
    resumo: 'O enxoval do berço inteiro, com o sol e o cacto de crochê e o caminho bordado à mão.',
    itens: ['Edredom', 'Saia', 'Cabeceira', '2 rolos laterais', 'Rolo peseira', 'Fronha'],
    nota: 'Todas as peças têm zíper para tirar e lavar. Medidas para berço americano; também fazemos sob medida.',
    fotos: ['kit-berco', 'berco-cabeceira'],
  },
  {
    id: 'ninho', nome: 'Ninho Renascer', linha: 'renascer', preco: 450,
    resumo: 'Ninho acolchoado com laço de pesponto terracota e almofada bordada.',
    itens: ['Ninho', 'Colchão extra', 'Almofada'],
    fotos: ['ninho', 'ninho-laco'],
  },
  {
    id: 'almofada', nome: 'Almofada de amamentação', linha: 'renascer', preco: 260,
    resumo: 'Paisagem do Agreste bordada, cacto de crochê e cordão trançado para ajustar.',
    fotos: ['almofada', 'almofada-cacto', 'almofada-cordao'],
  },
  {
    id: 'vestido', nome: 'Vestido Julinha', linha: 'renascer', preco: 245,
    resumo: 'Vestido creme com faixa rosé, bordado de cacto e acabamento de crochê na cava.',
    tamanhos: ['1 ano', '2/3 anos', '3/4 anos'],
    fotos: ['vestido', 'vestido-bordado', 'vestido-borda'],
  },
  {
    id: 'camisa', nome: 'Camisa Apolo', linha: 'renascer', preco: 145,
    resumo: 'Camisa de botão com sol e cacto bordados à mão no peito.',
    tamanhos: ['Único bebê', '1/2', '3/4'],
    fotos: ['camisa', 'camisa-detalhe'],
  },
  {
    id: 'enxoval-nome', nome: 'Enxoval bordado com o nome', linha: 'sob-medida', preco: null,
    resumo: 'Ninho, manta, almofada e moisés no tema e nas cores que a família escolhe, com o nome do bebê bordado.',
    fotos: ['antonella-enxoval', 'antonella-manta', 'antonella-ninho'],
  },
  {
    id: 'amamentacao-nome', nome: 'Almofada de amamentação com nome', linha: 'sob-medida', preco: null,
    resumo: 'Babado de renda, laço de veludo e o nome bordado com borboletas.',
    fotos: ['antonella-amamentacao', 'antonella-almofada'],
  },
  {
    id: 'letras', nome: 'Letra e borboleta decorativas', linha: 'sob-medida', preco: null,
    resumo: 'Almofadas em veludo para o quarto: a inicial do bebê e uma borboleta.',
    fotos: ['letra-borboleta'],
  },
  {
    id: 'lembrancinhas', nome: 'Lembrancinhas de maternidade', linha: 'sob-medida', preco: null,
    resumo: 'Chaveiros de coração bordados com o nome, entregues numa caixa redonda forrada.',
    fotos: ['lembrancinhas', 'chaveiro-coracao'],
  },
];

export const LINHAS = {
  renascer: { nome: 'Coleção Renascer', mao: 'entre cactos, caminhos e afetos' },
  'sob-medida': { nome: 'Sob medida', mao: 'no tema e nas cores da família' },
};

export const reais = v => v == null ? 'sob orçamento' : v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 });
