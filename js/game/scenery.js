/**
 * Cenário: céu, montanhas, árvores, grama e a bandeira do vento.
 * Tudo procedural e determinístico — o mesmo nível desenha sempre igual.
 */

import { temaPorId } from './temas.js';

/** Gerador pseudoaleatório com semente, para o cenário não "piscar" entre quadros. */
function seeded(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function createScenery(level, seed = 1234) {
  const random = seeded(seed);
  const span = level.distance + 40;

  const hills = Array.from({ length: 14 }, (_, i) => ({
    x: -20 + (i / 13) * (span + 30),
    height: 8 + random() * 16,
    width: 18 + random() * 22,
  }));

  const trees = Array.from({ length: 18 }, () => ({
    x: -12 + random() * (span + 20),
    height: 2.5 + random() * 3.5,
    depth: 0.35 + random() * 0.4, // parallax: 0 = longe, 1 = perto
  })).filter((t) => Math.abs(t.x - level.distance) > 3 && t.x > 3);

  const grass = Array.from({ length: 160 }, () => ({
    x: -15 + random() * (span + 25),
    height: 0.18 + random() * 0.25,
    lean: random() * 0.6 - 0.3,
  }));

  return { hills, trees, grass, span, tema: temaPorId(level.tema) };
}

export function drawSky(ctx, width, height, tema, time = 0) {
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  [0, 0.4, 0.68, 0.82].forEach((p, i) => gradient.addColorStop(p, tema.ceu[i]));
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  if (tema.clima === 'estrelas') {
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 80; i += 1) {
      ctx.globalAlpha = 0.25 + 0.5 * Math.abs(Math.sin(time * 0.7 + i * 1.7));
      const r = i % 9 ? 1.3 : 2.2;
      ctx.fillRect((i * 137.5) % width, (((i * 61.8) % 100) / 100) * height * 0.65, r, r);
    }
    ctx.globalAlpha = 1;
  }

  // Sol ou lua: disco nítido dentro de um halo largo.
  const { cor, x, y } = tema.astro;
  const sx = width * x;
  const sy = height * y;
  const halo = ctx.createRadialGradient(sx, sy, 4, sx, sy, height * 0.4);
  halo.addColorStop(0, `rgba(${cor}, 0.7)`);
  halo.addColorStop(1, `rgba(${cor}, 0)`);
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, width, height);
  if (tema.clima !== 'chuva') {
    ctx.fillStyle = `rgba(${cor}, 0.95)`;
    ctx.beginPath();
    ctx.arc(sx, sy, Math.min(width, height) * 0.055, 0, Math.PI * 2);
    ctx.fill();
  }

  // Nuvens passando devagar.
  const alfa = tema.clima === 'chuva' ? 0.22 : tema.clima === 'estrelas' ? 0.06 : 0.3;
  ctx.fillStyle = `rgba(255, 255, 255, ${alfa})`;
  for (let i = 0; i < 5; i += 1) {
    const s = 26 + (i % 3) * 14;
    const total = width + s * 8;
    const cx = ((i * 311 + time * (4 + i * 1.5)) % total) - s * 4;
    const cy = height * (0.14 + ((i * 37) % 30) / 100);
    ctx.beginPath();
    ctx.ellipse(cx, cy, s * 1.9, s * 0.42, 0, 0, Math.PI * 2);
    ctx.ellipse(cx - s * 0.5, cy - s * 0.3, s * 0.8, s * 0.5, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + s * 0.5, cy - s * 0.4, s * 0.9, s * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawScenery(ctx, camera, scenery, time, windSpeed) {
  const { tema } = scenery;
  const horizon = camera.toScreen(0, 0).y;

  // Duas serras ao fundo, com parallax (movem-se menos que o mundo).
  scenery.hills.forEach((hill, i) => {
    const perto = i % 2;
    const parallax = perto ? 0.35 : 0.22;
    const x = camera.toScreen(camera.x + (hill.x - camera.x) * parallax, 0).x;
    const altura = hill.height * camera.scale * (perto ? 0.35 : 0.5);
    const half = hill.width * camera.scale * (perto ? 0.35 : 0.42) * 0.7;
    ctx.fillStyle = tema.serra[perto];
    ctx.beginPath();
    ctx.moveTo(x - half, horizon);
    if (tema.mesa) {
      ctx.lineTo(x - half * 0.62, horizon - altura * 0.6);
      ctx.lineTo(x + half * 0.58, horizon - altura * 0.6);
    } else {
      ctx.lineTo(x - half * 0.45, horizon - altura * 0.62);
      ctx.lineTo(x, horizon - altura);
      ctx.lineTo(x + half * 0.4, horizon - altura * 0.55);
    }
    ctx.lineTo(x + half, horizon);
    ctx.closePath();
    ctx.fill();
    if (tema.neveNoPico && !perto) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.beginPath();
      ctx.moveTo(x, horizon - altura);
      ctx.lineTo(x - half * 0.17, horizon - altura * 0.855);
      ctx.lineTo(x - half * 0.04, horizon - altura * 0.89);
      ctx.lineTo(x + half * 0.05, horizon - altura * 0.84);
      ctx.lineTo(x + half * 0.13, horizon - altura * 0.853);
      ctx.closePath();
      ctx.fill();
    }
  });

  // Chão, escurecendo para perto de quem olha.
  const chao = ctx.createLinearGradient(0, horizon, 0, Math.max(horizon + 1, camera.height));
  chao.addColorStop(0, tema.chao[0]);
  chao.addColorStop(1, tema.chao[1]);
  ctx.fillStyle = chao;
  ctx.fillRect(0, horizon, camera.width, camera.height - horizon);

  // Árvores, com parallax leve e balanço no vento.
  for (const tree of scenery.trees) {
    const parallax = 0.6 + tree.depth * 0.4;
    const base = camera.toScreen(camera.x + (tree.x - camera.x) * parallax, 0);
    const h = tree.height * camera.scale * parallax;
    if (base.x < -60 || base.x > camera.width + 60) continue;
    drawTree(ctx, tema, tree, base, h, Math.sin(time * 1.4 + tree.x) * windSpeed * 0.006 * h);
  }

  // Marcas de distância no chão, a cada 10 m: ajudam a calibrar a força.
  ctx.font = '600 11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let m = 10; m < scenery.span - 40; m += 10) {
    const p = camera.toScreen(m, 0);
    if (p.x < 10 || p.x > camera.width - 10) continue;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.fillRect(p.x - 1, p.y, 2, 7);
    ctx.fillText(String(m), p.x, p.y + 15);
  }

  // Grama em primeiro plano.
  ctx.strokeStyle = tema.grama;
  ctx.lineWidth = Math.max(0.8, 0.02 * camera.scale);
  ctx.beginPath();
  for (const blade of scenery.grass) {
    const base = camera.toScreen(blade.x, 0);
    if (base.x < -20 || base.x > camera.width + 20) continue;
    const h = blade.height * camera.scale;
    const lean = blade.lean + Math.sin(time * 2.2 + blade.x * 1.7) * windSpeed * 0.02;
    ctx.moveTo(base.x, base.y);
    ctx.lineTo(base.x + lean * h, base.y - h);
  }
  ctx.stroke();
}

function drawTree(ctx, tema, tree, base, h, sway) {
  ctx.lineCap = 'round';
  ctx.strokeStyle = tema.tronco;
  const folha = tema.folhas[tree.depth > 0.55 ? 1 : 0];

  if (tema.cacto) {
    const c = h * 0.6;
    ctx.lineWidth = Math.max(2, c * 0.16);
    ctx.beginPath();
    ctx.moveTo(base.x, base.y);
    ctx.lineTo(base.x, base.y - c);
    ctx.stroke();
    ctx.lineWidth *= 0.7;
    ctx.beginPath();
    ctx.moveTo(base.x, base.y - c * 0.4);
    ctx.lineTo(base.x - c * 0.26, base.y - c * 0.45);
    ctx.lineTo(base.x - c * 0.26, base.y - c * 0.75);
    ctx.moveTo(base.x, base.y - c * 0.55);
    ctx.lineTo(base.x + c * 0.24, base.y - c * 0.6);
    ctx.lineTo(base.x + c * 0.24, base.y - c * 0.85);
    ctx.stroke();
    return;
  }

  ctx.lineWidth = Math.max(1, h * 0.07);
  ctx.beginPath();
  ctx.moveTo(base.x, base.y);
  ctx.lineTo(base.x + sway * 0.4, base.y - h * 0.45);
  ctx.stroke();

  if (tema.pinheiro) {
    for (let i = 0; i < 3; i += 1) {
      const y = base.y - h * (0.18 + i * 0.24);
      const half = h * (0.27 - i * 0.065);
      const s = sway * (0.3 + i * 0.3);
      ctx.fillStyle = folha;
      ctx.beginPath();
      ctx.moveTo(base.x - half + s, y);
      ctx.lineTo(base.x + s * 1.3, y - h * 0.36);
      ctx.lineTo(base.x + half + s, y);
      ctx.closePath();
      ctx.fill();
      if (tema.clima === 'neve') {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
        ctx.beginPath();
        ctx.moveTo(base.x - half * 0.4 + s, y - h * 0.216);
        ctx.lineTo(base.x + s * 1.3, y - h * 0.36);
        ctx.lineTo(base.x + half * 0.4 + s, y - h * 0.216);
        ctx.closePath();
        ctx.fill();
      }
    }
    return;
  }

  // Copa em três tufos, com um mais claro do lado da luz.
  ctx.fillStyle = folha;
  ctx.beginPath();
  ctx.ellipse(base.x + sway - h * 0.15, base.y - h * 0.6, h * 0.22, h * 0.2, 0, 0, Math.PI * 2);
  ctx.ellipse(base.x + sway + h * 0.15, base.y - h * 0.62, h * 0.22, h * 0.2, 0, 0, Math.PI * 2);
  ctx.ellipse(base.x + sway, base.y - h * 0.78, h * 0.24, h * 0.22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.beginPath();
  ctx.ellipse(base.x + sway + h * 0.05, base.y - h * 0.84, h * 0.14, h * 0.1, 0, 0, Math.PI * 2);
  ctx.fill();
}

/** Neve, chuva ou folhas por cima da cena, empurradas pelo vento de verdade. */
export function drawClima(ctx, camera, tema, time, windSpeed) {
  const { clima } = tema;
  if (clima !== 'neve' && clima !== 'chuva' && clima !== 'folhas') return;
  const w = camera.width + 40;
  const h = camera.height + 20;
  const n = clima === 'folhas' ? 16 : 70;
  const queda = { neve: 45, chuva: 620, folhas: 38 }[clima];
  const deriva = { neve: 14, chuva: 26, folhas: 22 }[clima];
  ctx.save();
  ctx.strokeStyle = 'rgba(200, 220, 235, 0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i < n; i += 1) {
    const bruto = i * 97.3 + time * windSpeed * deriva + (clima === 'chuva' ? 0 : Math.sin(time + i) * 14);
    const x = ((bruto % w) + w) % w - 20;
    const y = (i * 53.7 + time * queda * (0.8 + (i % 5) * 0.12)) % h - 10;
    if (clima === 'chuva') {
      ctx.moveTo(x, y);
      ctx.lineTo(x - windSpeed * 0.7, y - 14);
    } else if (clima === 'neve') {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.fillRect(x, y, 1.5 + (i % 3), 1.5 + (i % 3));
    } else {
      ctx.fillStyle = tema.folhas[i % 2];
      ctx.beginPath();
      ctx.ellipse(x, y, 4, 2, time * 2 + i, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  if (clima === 'chuva') ctx.stroke();
  ctx.restore();
}

/**
 * Bandeira do vento ao lado do alvo: o jogador lê a força e a direção
 * antes de soltar a flecha.
 */
export function drawWindFlag(ctx, camera, x, wind, time) {
  const base = camera.toScreen(x, 0);
  const top = camera.toScreen(x, 3.2);
  const scale = camera.scale;

  ctx.strokeStyle = '#cfd6de';
  ctx.lineWidth = Math.max(1.5, 0.04 * scale);
  ctx.beginPath();
  ctx.moveTo(base.x, base.y);
  ctx.lineTo(top.x, top.y);
  ctx.stroke();

  const strength = Math.min(1, Math.abs(wind) / 8);
  const direction = Math.sign(wind) || 1;
  const length = (0.4 + strength * 1.3) * scale;
  const droop = (1 - strength) * 0.8 * scale;
  const flutter = Math.sin(time * (4 + strength * 6)) * strength * 0.12 * scale;

  ctx.fillStyle = wind >= 0 ? 'rgba(126, 224, 129, 0.9)' : 'rgba(226, 69, 60, 0.9)';
  ctx.beginPath();
  ctx.moveTo(top.x, top.y);
  ctx.quadraticCurveTo(
    top.x + direction * length * 0.5,
    top.y + droop * 0.4 + flutter,
    top.x + direction * length,
    top.y + droop + flutter,
  );
  ctx.lineTo(top.x + direction * length * 0.85, top.y + droop * 0.5 + flutter);
  ctx.quadraticCurveTo(
    top.x + direction * length * 0.4,
    top.y + droop * 0.2,
    top.x,
    top.y + 0.35 * scale,
  );
  ctx.closePath();
  ctx.fill();
}
