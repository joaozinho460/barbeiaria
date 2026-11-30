// TUDO o que é editável está aqui. Valores marcados "demo" são demonstrativos.
export const site = {
  name: 'ALMEIDA', tag: 'Barbearia',
  phone: '+351 000 000 000', whatsapp: '351000000000', // só dígitos, com indicativo
  address: 'Rua Exemplo, 00, 1000-000 Lisboa',
  instagram: 'https://instagram.com/',
  hours: [['Segunda a sexta', '09:00 – 19:30'], ['Sábado', '09:00 – 18:00'], ['Domingo', 'Encerrado']],
}
// Coloque as fotografias em /public/img e indique o caminho (ex.: '/img/hero.jpg').
export const img: Record<string, string | undefined> = {
  hero: undefined, about: undefined, about2: undefined,
  g1: undefined, g2: undefined, g3: undefined, g4: undefined, g5: undefined, g6: undefined,
  t1: undefined, t2: undefined, t3: undefined,
}
export const services = [
  { id: 'corte', name: 'Corte masculino', desc: 'Corte à tesoura e máquina, acabamento com navalha e toalha quente.', price: 15, min: 30 },
  { id: 'fade', name: 'Degradê / Fade', desc: 'Transição limpa e precisa, do rente ao comprimento que escolher.', price: 17, min: 40 },
  { id: 'corte-barba', name: 'Corte + barba', desc: 'O corte e a barba na mesma cadeira, numa só marcação.', price: 25, min: 60 },
  { id: 'barba', name: 'Barba tradicional', desc: 'Toalha quente, navalha e óleo para um contorno nítido.', price: 12, min: 30 },
  { id: 'infantil', name: 'Corte infantil', desc: 'Para clientes até aos 12 anos, com calma e paciência.', price: 12, min: 30 },
  { id: 'capilar', name: 'Tratamento capilar', desc: 'Lavagem, massagem e tratamento adequado ao seu tipo de cabelo.', price: 20, min: 30 },
] // preços demo
export const team = [
  { id: 'b1', name: 'Nome do barbeiro', role: 'Cortes clássicos', bio: 'Descrição breve da experiência e do estilo deste profissional.', photo: 't1' },
  { id: 'b2', name: 'Nome do barbeiro', role: 'Degradês e fades', bio: 'Descrição breve da experiência e do estilo deste profissional.', photo: 't2' },
  { id: 'b3', name: 'Nome do barbeiro', role: 'Barba e navalha', bio: 'Descrição breve da experiência e do estilo deste profissional.', photo: 't3' },
]
export const gallery = [
  { k: 'g1', label: 'Fade médio', cls: 'md:col-span-2 md:row-span-2 aspect-[4/5] md:aspect-auto' },
  { k: 'g2', label: 'Corte clássico', cls: 'aspect-square' },
  { k: 'g3', label: 'Barba aparada', cls: 'aspect-[3/4]' },
  { k: 'g4', label: 'Detalhe de navalha', cls: 'aspect-[3/4]' },
  { k: 'g5', label: 'Textura e volume', cls: 'aspect-square' },
  { k: 'g6', label: 'Acabamento', cls: 'md:col-span-2 aspect-[16/9]' },
]
export const reviews = [ // conteúdo demo, substituir por avaliações reais
  { name: 'Cliente (exemplo)', stars: 5, text: 'Texto de exemplo. Substitua por uma avaliação real do seu Google ou Instagram.' },
  { name: 'Cliente (exemplo)', stars: 5, text: 'Texto de exemplo. Substitua por uma avaliação real do seu Google ou Instagram.' },
  { name: 'Cliente (exemplo)', stars: 4, text: 'Texto de exemplo. Substitua por uma avaliação real do seu Google ou Instagram.' },
]
