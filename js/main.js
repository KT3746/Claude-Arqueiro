/**
 * Ponto de entrada: liga canvas, entrada, loop, níveis e telas.
 */

import { createLoop } from './engine/loop.js';
import { createInput } from './engine/input.js';
import { createCamera } from './engine/camera.js';
import { createParticles } from './engine/particles.js';
import { save } from './engine/storage.js';
import { sfx } from './engine/audio.js';

import { createLevel } from './game/level.js';
import { FLECHAS, flechaEscolhida } from './game/flechas.js';
import { TEMAS } from './game/temas.js';
import { createScenery, drawSky, drawScenery } from './game/scenery.js';
import { LEVELS, PRACTICE, INFINITO, dailyLevel } from './game/levels.js';
import { PHYSICS_DT } from './game/physics.js';

import { drawHud, drawHint, drawScope, drawOffscreenTarget } from './ui/hud.js';
import { createScreens } from './ui/screens.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d', { alpha: false });
const ui = document.getElementById('ui');
const pauseButton = document.getElementById('pause-button');
const aimPad = document.getElementById('aim-pad');

const camera = createCamera();
const particles = createParticles();
const input = createInput(canvas);

const state = {
  mode: 'menu', // 'menu' | 'playing' | 'paused' | 'result'
  level: null,
  levelIndex: 0,
  practice: false,
  daily: false,
  infinite: false,
  motion: true,
};

save.load();
sfx.setEnabled(save.settings.sound);
state.motion = save.settings.motion !== false;
camera.shakeEnabled = state.motion;

// Quem prefere menos movimento não leva tremida de câmera nem câmera lenta.
const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
if (reducedMotion?.matches) setMotion(false);

const screens = createScreens(ui, {
  playNext: () => startLevel(nextPlayableIndex()),
  playLevel: (index) => startLevel(index),
  practice: () => startPractice(),
  infinite: () => startInfinite(),
  daily: () => startDaily(),
  restart: () => restart(),
  resume: () => resume(),
  toMenu: () => toMenu(),
  setMotion,
});

/** Botões que só fazem sentido com um nível em andamento. */
function showPlayChrome(visible) {
  pauseButton.hidden = !visible;
  aimPad.hidden = !visible;
}

function setMotion(enabled) {
  state.motion = enabled;
  camera.shakeEnabled = enabled;
  if (state.level) state.level.motionEnabled = enabled;
}

// ------------------------------------------------------------------ tamanho

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  camera.resize(width, height);
}

window.addEventListener('resize', resize);
resize();

// ------------------------------------------------------------ fluxo de jogo

/** Primeiro nível ainda não concluído (ou o último, se todos já foram). */
function nextPlayableIndex() {
  for (let i = 0; i < LEVELS.length; i += 1) {
    if (!save.isUnlocked(i, LEVELS)) return Math.max(0, i - 1);
    if (save.levelResult(LEVELS[i].id).stars === 0) return i;
  }
  return LEVELS.length - 1;
}

/** Começa qualquer modo: só um dos três sinais fica ligado por vez. */
function begin(spec, { practice = false, daily = false, infinite = false } = {}) {
  Object.assign(state, { practice, daily, infinite });
  state.level = createLevel(spec, {
    camera,
    particles,
    motionEnabled: state.motion,
    flecha: flechaEscolhida(save.settings.flecha, save.totalStars()),
  });
  particles.clear();
  state.mode = 'playing';
  screens.hide();
  showPlayChrome(true);
}

function startLevel(index) {
  state.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
  begin(LEVELS[state.levelIndex]);
}

const startPractice = () => begin(PRACTICE, { practice: true });
const startDaily = () => begin(dailyLevel(), { daily: true });
const startInfinite = () => begin(INFINITO, { infinite: true });

function restart() {
  if (state.daily) startDaily();
  else if (state.practice) startPractice();
  else if (state.infinite) startInfinite();
  else startLevel(state.levelIndex);
}

function pause() {
  if (state.mode !== 'playing') return;
  state.mode = 'paused';
  showPlayChrome(false);
  screens.pause();
}

function resume() {
  if (state.mode !== 'paused') return;
  state.mode = 'playing';
  showPlayChrome(true);
  screens.hide();
}

function toMenu() {
  state.mode = 'menu';
  state.level = null;
  particles.clear();
  showPlayChrome(false);
  screens.menu();
}

function finishLevel() {
  const level = state.level;
  state.mode = 'result';
  showPlayChrome(false);

  if (state.practice) {
    toMenu();
    return;
  }

  if (state.daily) {
    const spec = level.spec;
    const record = save.recordLevel(spec.id, { stars: level.stars, score: level.score });
    screens.result({
      levelName: spec.name, score: level.score, stars: level.stars, shots: level.shots, bestCombo: level.bestCombo,
      targetScore: spec.target, isLast: false, daily: true, best: record.score, record: record.improved && level.score > 0,
    });
    return;
  }

  if (state.infinite) {
    const record = save.recordLevel(INFINITO.id, { stars: 0, score: level.score });
    screens.result({
      levelName: `Modo infinito · chegou ao alvo ${level.rodada}`, score: level.score, stars: 0, shots: level.shots,
      bestCombo: level.bestCombo, infinite: true, best: record.score, record: record.improved && level.score > 0,
    });
    return;
  }

  const spec = LEVELS[state.levelIndex];
  const antes = save.totalStars();
  const record = save.recordLevel(spec.id, { stars: level.stars, score: level.score });
  const depois = save.totalStars();

  screens.result({
    levelName: spec.name,
    score: level.score,
    stars: level.stars,
    shots: level.shots,
    bestCombo: level.bestCombo,
    targetScore: spec.target,
    isLast: state.levelIndex === LEVELS.length - 1,
    record: record.improved && level.stars > 0,
    novaFlecha: FLECHAS.find((f) => f.estrelas > antes && f.estrelas <= depois)?.nome,
  });
}

pauseButton.addEventListener('click', () => {
  sfx.click();
  pause();
});

/**
 * Ajuste fino da mira, para o celular.
 *
 * O puxão dá a mira grossa; um alvo a 30 m tem janela de acerto de cerca de
 * dois graus, e nenhum dedo é firme o bastante para isso num arrasto. Meio
 * grau por toque é o passo que cabe dentro dessa janela.
 *
 * Escuta `click` (e não `touchstart`) de propósito: os botões são elementos
 * do DOM, e o `click` sintético do navegador é justamente o que a guarda do
 * `input.js` preserva no toque.
 */
const AIM_STEP = (0.5 * Math.PI) / 180;
const POWER_STEP = 0.02;

aimPad.addEventListener('click', (event) => {
  const acao = event.target.closest('button')?.dataset.aim;
  if (!acao || state.mode !== 'playing' || !state.level) return;
  const bow = state.level.bow;
  if (acao === 'angle-up') bow.adjust({ angle: AIM_STEP });
  if (acao === 'angle-down') bow.adjust({ angle: -AIM_STEP });
  if (acao === 'power-up') bow.adjust({ power: POWER_STEP });
  if (acao === 'power-down') bow.adjust({ power: -POWER_STEP });
  sfx.click();
});

// --------------------------------------------------------------- entrada

/** Traduz ponteiro e teclado nos comandos do arco. */
function applyAim(bow, dt) {
  const speed = input.isDown('ShiftLeft') || input.isDown('ShiftRight') ? 0.25 : 1;

  if (input.isDown('ArrowLeft') || input.isDown('KeyA')) bow.adjust({ angle: 0.9 * dt * speed });
  if (input.isDown('ArrowRight') || input.isDown('KeyD')) bow.adjust({ angle: -0.9 * dt * speed });
  if (input.isDown('ArrowUp') || input.isDown('KeyW')) bow.adjust({ power: 0.55 * dt * speed });
  if (input.isDown('ArrowDown') || input.isDown('KeyS')) bow.adjust({ power: -0.55 * dt * speed });

  if (bow.dragging) bow.updateDrag(input.pointer, camera);
}

function handleDiscreteInput() {
  if (state.mode === 'playing' && input.wasPressed('KeyP')) {
    pause();
    return;
  }
  if (state.mode === 'paused' && input.wasPressed('KeyP')) {
    resume();
    return;
  }
  if (state.mode !== 'playing' || !state.level) return;

  const level = state.level;

  if (input.wasPressed('KeyR')) {
    restart();
    return;
  }

  if (level.canAim) {
    // `pointer.down` (não só `justPressed`) porque o botão pode já estar
    // pressionado de antes: por exemplo, se o jogador segura o clique
    // enquanto a flecha anterior ainda está em voo/assentando, o "clique"
    // já aconteceu e nunca dispararia `justPressed` de novo — sem isso, o
    // arco simplesmente não responde até soltar e clicar outra vez.
    if (!level.bow.dragging && input.pointer.down) {
      level.bow.beginDrag(input.pointer.start, camera);
      level.bow.updateDrag(input.pointer, camera);
      sfx.draw(level.bow.power);
    }
    if (input.pointer.justReleased && level.bow.dragging) {
      // Soltar sem ter puxado (um toque solto na tela, ou o dedo de volta ao
      // ponto de partida) não gasta flecha: é o jeito de desistir do tiro.
      const armado = level.bow.pulled;
      level.bow.endDrag();
      if (armado) level.fire();
    }
    if (input.wasPressed('Space')) level.fire();
  } else if (input.pointer.justReleased) {
    level.bow.endDrag();
  }
}

// ------------------------------------------------------------------- loop

const loop = createLoop({
  dt: PHYSICS_DT,

  beginFrame() {
    handleDiscreteInput();
  },

  step(dt) {
    if (state.mode !== 'playing' || !state.level) {
      camera.update(dt);
      return;
    }

    const level = state.level;
    level.update(dt, { aimInput: (bow) => applyAim(bow, dt) });
    loop.setTimeScale(level.slowmo);

    if (level.finished) finishLevel();
  },

  render() {
    if (state.level) {
      state.level.draw(ctx);
      // A luneta atrapalharia durante o close-up em câmera lenta.
      if (state.level.slowmo === 1) {
        drawScope(ctx, state.level, camera);
        drawOffscreenTarget(ctx, state.level, camera);
      }
      drawHud(ctx, state.level, camera);
      if (state.mode === 'playing') drawHint(ctx, state.level, camera);
    } else {
      drawMenuBackdrop();
    }
  },

  endFrame() {
    input.endFrame();
  },
});

/** Fundo do menu: um cenário do jogo passeando devagar. */
let backdropTime = 0;
const temasDoMenu = Object.keys(TEMAS);
const menuScenery = createScenery({ distance: 60, tema: temasDoMenu[Math.floor(Date.now() / 36e5) % temasDoMenu.length] }, 77);
function drawMenuBackdrop() {
  backdropTime += 1 / 60;
  const scale = 26;
  const passeio = state.motion ? Math.sin(backdropTime * 0.05) * 12 : 0;
  camera.snap(30 + passeio, (0.3 * camera.height) / scale, scale);
  drawSky(ctx, camera.width, camera.height, menuScenery.tema, backdropTime);
  drawScenery(ctx, camera, menuScenery, backdropTime, 3);
}

// Gancho de depuração: permite dirigir o jogo pelo console (e pelos testes
// de navegador) sem tocar no resto da arquitetura.
window.__game = { state, startLevel, startPractice, startDaily, startInfinite, toMenu, pause, resume, camera, input };

loop.start();
toMenu();

// A aba oculta não precisa gastar bateria; ao voltar, o loop reinicia limpo.
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    loop.stop();
    if (state.mode === 'playing') pause();
  } else {
    loop.start();
  }
});
