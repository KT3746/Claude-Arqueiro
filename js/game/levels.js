/**
 * Tabela declarativa dos níveis. Tudo o que muda de um nível para o outro
 * mora aqui — `level.js` só interpreta estes dados.
 *
 * Campos:
 *   distance   distância do alvo (m)
 *   height     altura do centro do alvo (m)
 *   radius     raio do alvo (m); 0.61 = alvo WA de 122 cm
 *   arrows     flechas disponíveis
 *   target     pontuação necessária para 1 estrela
 *   wind       {base, gust} vento constante (m/s, positivo = de cauda) e amplitude da rajada
 *   motion     movimento do alvo: {type:'vertical'|'pendulum', amplitude, speed, sway}
 *   balloons   alvos bônus [{x, y, bonus, color}]
 *   obstacles  obstáculos sólidos [{x, y, width, height}]
 *   guide      mostra a trajetória prevista ao mirar
 */

export const LEVELS = [
  {
    id: 'l1',
    name: 'Primeiro tiro',
    hint: 'Arraste para trás em qualquer ponto da tela e solte. A linha pontilhada mostra o caminho da flecha.',
    distance: 18,
    height: 1.3,
    arrows: 6,
    target: 42,
    wind: { base: 0, gust: 0 },
    guide: true,
  },
  {
    id: 'l2',
    name: 'Mais longe',
    hint: 'Quanto mais longe, mais força e mais ângulo. A gravidade cobra o preço.',
    distance: 30,
    height: 1.3,
    arrows: 6,
    target: 46,
    wind: { base: 0, gust: 0 },
    guide: true,
  },
  {
    id: 'l3',
    name: 'Brisa leve',
    hint: 'O vento empurra a flecha. Repare na bandeira antes de soltar.',
    distance: 30,
    height: 1.3,
    arrows: 6,
    target: 52,
    wind: { base: 3.5, gust: 0.8 },
    guide: true,
    balloons: [{ x: 22, y: 4.2, bonus: 8, color: '#7ee081' }],
  },
  {
    id: 'l4',
    name: 'Alvo alto',
    hint: 'O alvo subiu. Suba junto o ângulo, não só a força.',
    distance: 34,
    height: 4.2,
    arrows: 6,
    target: 50,
    wind: { base: -2.5, gust: 1 },
    guide: true,
  },
  {
    id: 'l5',
    name: 'Sobe e desce',
    hint: 'O alvo se move. Mire onde ele vai estar, não onde ele está.',
    distance: 32,
    height: 3,
    arrows: 6,
    target: 50,
    wind: { base: 0, gust: 1.5 },
    motion: { type: 'vertical', amplitude: 1.4, speed: 1.1 },
  },
  {
    id: 'l6',
    name: 'Muro no caminho',
    hint: 'Passe por cima. Um arco alto perde velocidade — compense com força.',
    distance: 38,
    height: 1.4,
    arrows: 6,
    target: 54,
    wind: { base: 2, gust: 1 },
    obstacles: [{ x: 20, y: 0, width: 0.6, height: 4.5 }],
    balloons: [{ x: 29, y: 6, bonus: 10, color: '#f5d23b' }],
  },
  {
    id: 'l7',
    name: 'Vento de frente',
    hint: 'Vento contra encurta o tiro. Puxe mais.',
    distance: 45,
    height: 1.6,
    arrows: 6,
    target: 48,
    wind: { base: -6, gust: 2 },
  },
  {
    id: 'l8',
    name: 'Alvo pequeno',
    hint: 'Metade do tamanho, o dobro da atenção.',
    distance: 40,
    height: 2.2,
    radius: 0.34,
    arrows: 7,
    target: 62,
    wind: { base: 3, gust: 1.5 },
    balloons: [
      { x: 24, y: 5.5, bonus: 8, color: '#7ee081' },
      { x: 33, y: 7, bonus: 12, color: '#e879f9' },
    ],
  },
  {
    id: 'l9',
    name: 'Pêndulo',
    hint: 'O alvo balança e ainda muda de distância. Tenha paciência.',
    distance: 42,
    height: 3.6,
    arrows: 7,
    target: 58,
    wind: { base: -3, gust: 2 },
    motion: { type: 'pendulum', amplitude: 1.8, speed: 1.2, sway: 1.5 },
  },
  {
    id: 'l10',
    name: 'Corredor estreito',
    hint: 'Dois muros e uma janela. Só uma trajetória passa.',
    distance: 48,
    height: 2,
    radius: 0.45,
    arrows: 7,
    target: 58,
    wind: { base: 2.5, gust: 1.5 },
    obstacles: [
      { x: 18, y: 0, width: 0.6, height: 3.5 },
      { x: 32, y: 6.5, width: 0.6, height: 8 },
    ],
  },
  {
    id: 'l11',
    name: 'Rajadas',
    hint: 'O vento muda a cada instante. Solte no momento certo.',
    distance: 55,
    height: 2.4,
    radius: 0.45,
    arrows: 8,
    target: 72,
    wind: { base: 0, gust: 6.5 },
    balloons: [
      { x: 30, y: 8, bonus: 12, color: '#f5d23b' },
      { x: 44, y: 5.5, bonus: 15, color: '#e879f9' },
    ],
  },
  {
    id: 'l12',
    name: 'Mestre do arco',
    hint: 'Alvo pequeno, longe, em movimento, com vento e obstáculo. Boa sorte.',
    distance: 65,
    height: 4,
    radius: 0.3,
    arrows: 8,
    target: 68,
    wind: { base: -4.5, gust: 4 },
    motion: { type: 'vertical', amplitude: 1.6, speed: 1.4 },
    obstacles: [{ x: 34, y: 0, width: 0.6, height: 5 }],
    balloons: [{ x: 50, y: 9, bonus: 18, color: '#e879f9' }],
  },
  {
    id: 'l13',
    name: 'Tempestade',
    hint: 'Vento forte de cauda empurra a flecha: mire mais baixo do que parece.',
    distance: 52,
    height: 2.8,
    radius: 0.42,
    arrows: 8,
    target: 64,
    wind: { base: 5.5, gust: 3.5 },
    balloons: [
      { x: 26, y: 7, bonus: 12, color: '#f5d23b' },
      { x: 40, y: 9.5, bonus: 15, color: '#e879f9' },
    ],
  },
  {
    id: 'l14',
    name: 'Janela no alto',
    hint: 'Passe por cima do primeiro muro e por baixo do segundo.',
    distance: 56,
    height: 3,
    radius: 0.42,
    arrows: 8,
    target: 60,
    wind: { base: -2, gust: 1.5 },
    obstacles: [
      { x: 20, y: 0, width: 0.6, height: 5 },
      { x: 38, y: 8.5, width: 0.6, height: 9 },
    ],
  },
  {
    id: 'l15',
    name: 'Lenda',
    hint: 'O teste final: 70 metros, vento contra, muro e um alvo que balança.',
    distance: 70,
    height: 4.5,
    radius: 0.32,
    arrows: 9,
    target: 70,
    wind: { base: -5, gust: 4 },
    motion: { type: 'pendulum', amplitude: 1.5, speed: 1.3, sway: 1.2 },
    obstacles: [{ x: 30, y: 0, width: 0.6, height: 6 }],
    balloons: [{ x: 55, y: 11, bonus: 20, color: '#e879f9' }],
  },
  {
    id: 'l16',
    name: 'Escadaria',
    hint: 'Três muros, cada um mais alto. A flecha precisa subir cedo.',
    distance: 50,
    height: 4.5,
    radius: 0.45,
    arrows: 8,
    target: 60,
    wind: { base: 1.5, gust: 1.5 },
    obstacles: [
      { x: 14, y: 0, width: 0.6, height: 3 },
      { x: 26, y: 0, width: 0.6, height: 5.5 },
      { x: 38, y: 0, width: 0.6, height: 7.5 },
    ],
  },
  {
    id: 'l17',
    name: 'Balões ao vento',
    hint: 'Muitos balões no caminho. Estoure o que puder e ainda acerte o alvo.',
    distance: 46,
    height: 2.4,
    radius: 0.42,
    arrows: 8,
    target: 66,
    wind: { base: -3, gust: 3 },
    balloons: [
      { x: 16, y: 4.5, bonus: 8, color: '#7ee081' },
      { x: 22, y: 6.5, bonus: 10, color: '#f5d23b' },
      { x: 30, y: 7.5, bonus: 12, color: '#e879f9' },
      { x: 38, y: 6, bonus: 14, color: '#7ee081' },
    ],
  },
  {
    id: 'l18',
    name: 'Alvo fujão',
    hint: 'O alvo sobe e desce rápido, longe, com vento de cauda. Antecipe.',
    distance: 62,
    height: 3.5,
    radius: 0.36,
    arrows: 9,
    target: 64,
    wind: { base: 4, gust: 2.5 },
    motion: { type: 'vertical', amplitude: 2.2, speed: 2 },
    obstacles: [{ x: 24, y: 0, width: 0.6, height: 4.5 }],
  },
];

/** Nível de prática: sem vento, flechas infinitas, trajetória sempre visível. */
export const PRACTICE = {
  id: 'practice',
  name: 'Prática',
  hint: 'Flechas infinitas, sem vento. Use para calibrar a mira.',
  distance: 30,
  height: 1.3,
  arrows: Infinity,
  target: 0,
  wind: { base: 0, gust: 0 },
  guide: true,
};

/** Ambiente de cada nível, na ordem da campanha. */
const AMBIENTES = [
  'manha', 'manha', 'outono', 'outono', 'entardecer', 'deserto', 'deserto', 'neve', 'neve',
  'noite', 'outono', 'entardecer', 'chuva', 'deserto', 'noite', 'neve', 'manha', 'noite',
];
LEVELS.forEach((level, i) => { level.tema = AMBIENTES[i]; });

export function levelByIndex(index) {
  return LEVELS[Math.max(0, Math.min(LEVELS.length - 1, index))];
}

/**
 * Modo infinito: cinco flechas e um alvo que recua a cada acerto. Acertar 9 ou
 * 10 devolve a flecha gasta; errar gasta e deixa o alvo onde está.
 */
export const INFINITO = {
  id: 'infinito',
  name: 'Modo infinito',
  hint: 'Cada acerto afasta o alvo. No 9, no 10 ou no X a flecha volta para você.',
  arrows: 5,
  target: 0,
  infinito: true,
  ...rodadaInfinita(1),
};

/** O alvo da rodada `n` (a primeira é 1). `random` só para o teste ser estável. */
export function rodadaInfinita(n, random = Math.random) {
  const d = Math.min(1, (n - 1) / 20); // dificuldade: chega ao teto na rodada 21
  const sorteio = (a, b) => a + (b - a) * random();
  const spec = {
    distance: Math.round(18 + d * 40 + (n > 1 ? sorteio(-3, 3) : 0)),
    height: n > 2 ? 1.4 + sorteio(0, 1 + d * 2.4) : 1.3,
    radius: 0.61 - d * 0.23,
    wind: { base: n > 3 ? sorteio(-5, 5) * Math.max(0.3, d) : 0, gust: n > 5 ? d * 3 : 0 },
    tema: ['manha', 'outono', 'entardecer', 'noite', 'neve', 'deserto', 'chuva'][Math.floor((n - 1) / 4) % 7],
    guide: n <= 3,
  };
  if (n >= 8 && random() < 0.45) {
    spec.motion = { type: 'vertical', amplitude: 0.6 + d, speed: 0.8 + d * 0.7 };
    spec.height += 0.8;
  }
  return spec;
}

/**
 * Desafio do dia: um nível sorteado a partir da data. Todo mundo que jogar no
 * mesmo dia recebe o mesmo nível. Sem obstáculos e até 58 m, então sempre há
 * tiro possível (os níveis fixos chegam a 70 m com muro).
 */
export function dailyLevel(date = new Date()) {
  const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  let seed = 2166136261;
  for (const ch of key) seed = Math.imul(seed ^ ch.charCodeAt(0), 16777619);
  const rand = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const between = (a, b) => a + (b - a) * rand();
  const round = (v, d = 1) => Math.round(v * 10 ** d) / 10 ** d;
  const distance = Math.round(between(26, 58));
  const spec = {
    id: `daily-${key}`,
    name: `Desafio de ${key.slice(8, 10)}/${key.slice(5, 7)}`,
    hint: 'O mesmo desafio para todo mundo hoje. Amanhã tem outro.',
    distance,
    height: round(between(1.4, 4.2)),
    radius: round(between(0.42, 0.61), 2),
    arrows: 6,
    target: Math.round(54 - (distance - 26) * 0.375), // mais longe = meta menor
    wind: { base: round(between(-4, 4)), gust: round(between(0, 3)) },
    balloons: [],
  };
  const temas = ['manha', 'outono', 'entardecer', 'noite', 'neve', 'deserto', 'chuva'];
  spec.tema = temas[Math.floor(date.getTime() / 864e5) % temas.length];
  if (rand() < 0.35) spec.motion = { type: 'vertical', amplitude: round(between(0.6, 1.4)), speed: round(between(0.8, 1.4)) };
  const colors = ['#f5d23b', '#e879f9', '#7ee081'];
  const nBalloons = 1 + Math.floor(rand() * 2);
  for (let i = 0; i < nBalloons; i += 1) {
    spec.balloons.push({ x: Math.round(distance * between(0.4, 0.8)), y: round(between(4, 9)), bonus: 10 + 4 * i, color: colors[i] });
  }
  return spec;
}
