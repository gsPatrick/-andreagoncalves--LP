/* Relevo do rosto: um campo de altura matemático lido por linhas horizontais,
   como uma gravura. Não é foto nem retrato de ninguém.
   x: -1..1 (esquerda→direita) · y: -1.2..1.2 (cima→baixo) */
const g = (x, y, cx, cy, sx, sy) =>
  Math.exp(-(((x - cx) / sx) ** 2) - ((y - cy) / sy) ** 2);
const step = (a, b, t) => {
  const k = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

function halfWidth(y) {
  // maçãs largas, maxilar presente, queixo arredondado
  return 0.7 - 0.05 * step(-0.1, -0.9, y) - 0.1 * step(0.12, 0.55, y) - 0.06 * step(0.5, 0.95, y);
}

export function height(x, y) {
  const w = halfWidth(y);
  const r = Math.abs(x / w) ** 2.15 + Math.abs(y < 0 ? y / 1.12 : y / 0.97) ** 2.3;
  let z = r < 1 ? 0.6 * Math.sqrt(1 - r) : 0;
  const neck = 0.26 * Math.sqrt(Math.max(0, 1 - (x / 0.37) ** 2)) * step(0.5, 0.85, y);
  z = Math.max(z, neck);
  const m = r < 1.02 ? step(1.02, 0.8, r) : 0;
  if (m > 0) {
    const a = Math.abs(x);
    let d = 0;
    // nariz
    const t = step(-0.3, 0.17, y) * (1 - step(0.17, 0.265, y));
    d += t * 0.22 * Math.exp(-((x / (0.065 + 0.04 * t)) ** 2));
    d += 0.075 * g(a, y, 0.105, 0.195, 0.055, 0.045);
    d -= 0.05 * g(a, y, 0.06, 0.255, 0.034, 0.018);
    // olhos fechados, com a pálpebra cheia e a linha dos cílios curva
    d -= 0.1 * g(a, y, 0.28, -0.13, 0.17, 0.1);
    d += 0.1 * g(a, y, 0.285, -0.125, 0.125, 0.06);
    d -= 0.06 * g(a, y, 0.285, -0.062 - 1.3 * (a - 0.285) ** 2, 0.13, 0.013);
    // sobrancelha em arco
    d += 0.045 * g(a, y, 0.3, -0.3 + 0.55 * (a - 0.34) ** 2, 0.19, 0.045);
    // maçã e covinha da bochecha
    d += 0.07 * g(a, y, 0.42, 0.09, 0.17, 0.13);
    d -= 0.035 * g(a, y, 0.37, 0.4, 0.14, 0.2);
    // boca: arco do cupido, lábio de baixo cheio
    d -= 0.03 * g(x, y, 0, 0.335, 0.03, 0.045);
    d += 0.085 * g(a, y, 0.065, 0.41 + 0.25 * a * a, 0.115, 0.034);
    d += 0.12 * g(x, y, 0, 0.505 - 0.5 * x * x, 0.15, 0.044);
    d -= 0.08 * g(x, y, 0, 0.453 + 0.35 * x * x - 0.012 * Math.cos(x * 26), 0.19, 0.012);
    d -= 0.045 * g(x, y, 0, 0.61, 0.15, 0.045);
    d += 0.08 * g(x, y, 0, 0.755, 0.15, 0.1);
    z += d * m;
  }
  return z;
}

/* Textura fina: é ela que o cursor suaviza. Nunca chega a zero. */
export function texture(x, y) {
  return (
    0.5 * Math.sin(x * 31 + Math.sin(y * 17) * 2.2) +
    0.3 * Math.sin(x * 57 - y * 41) +
    0.2 * Math.sin(x * 97 + y * 23)
  );
}

export function shade(x, y) {
  const e = 0.012;
  const nx = -(height(x + e, y) - height(x - e, y)) / (2 * e);
  const ny = -(height(x, y + e) - height(x, y - e)) / (2 * e);
  const l = Math.hypot(nx, ny, 1);
  // luz de cima, à esquerda
  return Math.max(0, (nx * -0.46 + ny * -0.42 + 0.78) / l);
}

/* Uma linha vira fita: borda de cima e borda de baixo, espessura = sombra. */
export function buildRelief({ W = 900, H = 1080, lines = 104, cols = 150, scale = 560, cx = 490, cy = 500, k = 120, tex = 2.6, soft = null, negative = false } = {}) {
  const out = [];
  const gap = H / lines;
  for (let i = 0; i < lines; i++) {
    const py = (i + 0.5) * gap;
    const y = (py - cy) / scale;
    const top = [], bot = [];
    for (let j = 0; j <= cols; j++) {
      const px = (j / cols) * W;
      const x = (px - cx) / scale;
      const z = height(x, y);
      const s = shade(x, y);
      const on = step(0.0, 0.12, z);
      const q = soft ? soft(px, py) : 0;
      const t = texture(x, y) * tex * on * (1 - 0.75 * q);
      const yy = py - z * k * 0.16 + t;
      const ink = negative ? on * Math.pow(s, 2.4) : on * (1 - s);
      const th = gap * (0.05 + 0.86 * Math.pow(ink, 1.2)) * (1 - 0.22 * q);
      top.push([px, yy - th / 2]); bot.push([px, yy + th / 2]);
    }
    out.push([top, bot]);
  }
  return out;
}

export function reliefPath(opts) {
  const f = (n) => Math.round(n * 10) / 10;
  return buildRelief(opts)
    .map(([t, b]) => "M" + t.map(([x, y]) => `${f(x)} ${f(y)}`).join("L") + "L" + b.reverse().map(([x, y]) => `${f(x)} ${f(y)}`).join("L") + "Z")
    .join("");
}
