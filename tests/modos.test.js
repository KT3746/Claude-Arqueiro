import test from 'node:test';
import assert from 'node:assert/strict';
import { LEVELS, INFINITO, rodadaInfinita, dailyLevel } from '../js/game/levels.js';
import { TEMAS } from '../js/game/temas.js';
import { FLECHAS, flechaEscolhida } from '../js/game/flechas.js';
import { createLevel } from '../js/game/level.js';
import { launch, simulate, GRAVITY, DRAG } from '../js/game/physics.js';

const camera = {
  x: 0, y: 0, scale: 20, width: 390, height: 700, smoothing: 5, lookAt() {}, snap() {}, addShake() {}, update() {},
};
const particles = { burst() {}, update() {}, draw() {}, clear() {} };

test('todo nível e todo desafio do dia têm um ambiente que existe', () => {
  for (const level of LEVELS) assert.ok(TEMAS[level.tema], level.id);
  for (let i = 0; i < 40; i += 1) assert.ok(TEMAS[dailyLevel(new Date(2026, 0, 1 + i, 12)).tema]);
});

test('no infinito, todo alvo pode ser alcançado e só fica mais longe', () => {
  assert.ok(rodadaInfinita(30).distance > rodadaInfinita(1).distance + 20);
  for (let n = 1; n <= 60; n += 1) {
    const r = rodadaInfinita(n);
    assert.ok(TEMAS[r.tema]);
    const alcanca = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7].some((angulo) => {
      const { points } = simulate(launch(0, 1.6, angulo, 46), { gravity: GRAVITY, drag: DRAG, wind: r.wind.base - r.wind.gust }, {
        dt: 1 / 60, maxTime: 8, maxX: r.distance,
      });
      return points.at(-1).x >= r.distance - 1 && points.at(-1).y >= r.height - 0.5;
    });
    assert.ok(alcanca, `rodada ${n} fora do alcance`);
  }
});

test('no infinito, acerto no 9+ devolve a flecha, erro gasta, e a tabela não muda', () => {
  const distancia = INFINITO.distance;
  const level = createLevel(INFINITO, { camera, particles });
  level.shots.push({ ring: 10 });
  level.nextArrow();
  assert.equal(level.arrowsLeft, 5);
  assert.equal(level.rodada, 2);
  level.shots.push({ ring: 0 });
  level.nextArrow();
  assert.equal(level.arrowsLeft, 4);
  assert.equal(level.rodada, 2);
  assert.equal(INFINITO.distance, distancia);
});

test('flecha trancada não pode ser usada', () => {
  assert.equal(flechaEscolhida('lendaria', 10).id, 'classica');
  assert.equal(flechaEscolhida('lendaria', 54).id, 'lendaria');
  assert.equal(flechaEscolhida('nao-existe', 54).id, 'classica');
  assert.ok(FLECHAS.every((f) => f.estrelas <= LEVELS.length * 3));
});
