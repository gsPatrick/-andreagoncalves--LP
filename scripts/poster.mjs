// Gera public/relevo-olho.svg: linhas do olho fechado na seção escura.
const src = fs.readFileSync(new URL("../lib/relief.js", import.meta.url), "utf8");
const { reliefPath } = await import("data:text/javascript," + encodeURIComponent(src));
// Detalhe em negativo para a seção escura: o olho fechado, linhas de luz.
const n = reliefPath({ cols: 90, lines: 60, scale: 1500, cx: 60, cy: 560, k: 200, tex: 2.2, negative: true });
fs.writeFileSync(
  new URL("../public/relevo-olho.svg", import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1080" preserveAspectRatio="xMidYMid slice"><path fill="#e7cfdb" d="${n}"/></svg>`
);
