/**
 * Ambientes: só cores e clima, nenhuma regra. Cada nível cai num deles pela
 * ordem na tabela, então a campanha muda de cara a cada poucos tiros.
 */

export const TEMAS = {
  manha: {
    ceu: ['#2f6ea3', '#6fb0d2', '#bfe0e2', '#f3e6bd'], astro: { cor: '255, 236, 180', x: 0.78, y: 0.3 },
    serra: ['rgba(92, 134, 158, 0.6)', 'rgba(58, 98, 110, 0.75)'], neveNoPico: true,
    chao: ['#4f8445', '#2c4d2c'], grama: '#6ba355', tronco: '#4a3722', folhas: ['#2f6a35', '#3f8143'], pinheiro: false,
  },
  entardecer: {
    ceu: ['#3a2a5c', '#a14d6b', '#ee8f5c', '#ffd58a'], astro: { cor: '255, 190, 110', x: 0.66, y: 0.52 },
    serra: ['rgba(120, 66, 96, 0.6)', 'rgba(74, 44, 74, 0.8)'],
    chao: ['#5f6a38', '#33331f'], grama: '#8b8a45', tronco: '#3a2720', folhas: ['#5a4a2c', '#74602f'], pinheiro: false,
  },
  outono: {
    ceu: ['#4d7391', '#94b3bd', '#dcd6bd', '#f2d7a2'], astro: { cor: '255, 240, 205', x: 0.3, y: 0.28 },
    serra: ['rgba(140, 116, 100, 0.55)', 'rgba(110, 78, 62, 0.75)'],
    chao: ['#7d7a3c', '#45401f'], grama: '#a8954a', tronco: '#4a3322', folhas: ['#b5562a', '#d58a2e'], pinheiro: false, clima: 'folhas',
  },
  neve: {
    ceu: ['#5a7894', '#93aec4', '#cbd9e3', '#eef3f5'], astro: { cor: '255, 255, 255', x: 0.7, y: 0.26 },
    serra: ['rgba(150, 172, 192, 0.7)', 'rgba(108, 134, 158, 0.8)'], neveNoPico: true,
    chao: ['#e3ebf1', '#a3b6c6'], grama: '#b9c8d4', tronco: '#4b3f3a', folhas: ['#3d5f5b', '#52776f'], pinheiro: true, clima: 'neve',
  },
  deserto: {
    ceu: ['#3f7fa6', '#86b9c4', '#efd9a8', '#f7c98a'], astro: { cor: '255, 246, 200', x: 0.5, y: 0.18 },
    serra: ['rgba(204, 140, 92, 0.6)', 'rgba(172, 104, 66, 0.8)'], mesa: true,
    chao: ['#d9a865', '#96683a'], grama: '#b58d4c', tronco: '#4f7a45', folhas: ['#4f7a45', '#5f8f52'], cacto: true,
  },
  noite: {
    ceu: ['#070d24', '#162350', '#33427a', '#5d5f92'], astro: { cor: '226, 232, 255', x: 0.8, y: 0.24 },
    serra: ['rgba(34, 44, 88, 0.8)', 'rgba(20, 28, 62, 0.9)'],
    chao: ['#28483f', '#101f26'], grama: '#3c6656', tronco: '#1e1a26', folhas: ['#1b3a38', '#234a44'], pinheiro: true, clima: 'estrelas',
  },
  chuva: {
    ceu: ['#2b3543', '#4a5866', '#76848c', '#9ba6a4'], astro: { cor: '200, 210, 220', x: 0.5, y: 0.2 },
    serra: ['rgba(70, 86, 98, 0.7)', 'rgba(48, 62, 72, 0.85)'],
    chao: ['#3f5f3c', '#223424'], grama: '#567a4c', tronco: '#33291f', folhas: ['#27482d', '#335a38'], pinheiro: true, clima: 'chuva',
  },
};

/** O tema do nível; id desconhecido cai na manhã. */
export const temaPorId = (id) => TEMAS[id] ?? TEMAS.manha;
