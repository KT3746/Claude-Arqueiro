/**
 * Flechas para colecionar. São só aparência — nenhuma voa melhor que a outra —
 * e destravam com as estrelas da campanha.
 */

export const FLECHAS = [
  { id: 'classica', nome: 'Clássica', estrelas: 0, haste: '#e6c458', pena: '#e2453c', rastro: '255, 255, 255' },
  { id: 'celeste', nome: 'Celeste', estrelas: 6, haste: '#d9e6ee', pena: '#4a9fe0', rastro: '130, 200, 255' },
  { id: 'esmeralda', nome: 'Esmeralda', estrelas: 14, haste: '#c9b37a', pena: '#35b56a', rastro: '130, 240, 160' },
  { id: 'fogo', nome: 'Fogo', estrelas: 24, haste: '#5a2e1c', pena: '#ff8a2a', rastro: '255, 140, 50', faiscas: ['#ff8a2a', '#ffd24a'] },
  { id: 'estelar', nome: 'Estelar', estrelas: 36, haste: '#cfc4ff', pena: '#a06bff', rastro: '190, 150, 255', faiscas: ['#cfc4ff', '#ffffff'] },
  { id: 'lendaria', nome: 'Lendária', estrelas: 48, haste: '#ffd700', pena: '#fff3b0', rastro: '255, 215, 70', faiscas: ['#ffd700', '#fff8d0'] },
];

/** A flecha escolhida, se as estrelas alcançarem; senão, a clássica. */
export function flechaEscolhida(id, estrelas) {
  const f = FLECHAS.find((x) => x.id === id);
  return f && estrelas >= f.estrelas ? f : FLECHAS[0];
}
