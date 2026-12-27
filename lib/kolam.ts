/**
 * Draws a pulli kolam: one line that loops around every dot in a grid and meets
 * itself again. The line stays unbroken when cols and rows share no common factor.
 */
export function kolam(cols: number, rows: number) {
  const w = cols * 2, h = rows * 2, bend = 0.5523;
  let x = 1, y = 0, dx = 1, dy = 1;
  const tangent = () => (x === 0 || x === w ? [0, dy] : y === 0 || y === h ? [dx, 0] : [dx * 0.75, dy * 0.75]);
  let from = tangent(), d = `M${x} ${y}`;
  do {
    const x0 = x, y0 = y;
    x += dx; y += dy;
    const to = tangent();
    d += `C${[x0 + from[0] * bend, y0 + from[1] * bend, x - to[0] * bend, y - to[1] * bend].map((n) => n.toFixed(3)).join(" ")} ${x} ${y}`;
    if (x === 0 || x === w) dx = -dx;
    if (y === 0 || y === h) dy = -dy;
    from = to;
  } while (x !== 1 || y !== 0);
  const dots = Array.from({ length: cols * rows }, (_, i) => [(i % cols) * 2 + 1, Math.floor(i / cols) * 2 + 1]);
  return { d, dots, viewBox: `-0.2 -0.2 ${w + 0.4} ${h + 0.4}` };
}
