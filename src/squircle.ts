/**
 * Generates an SVG path string for a superellipse (squircle) rounded rectangle.
 *
 * Apple's "continuous curvature" corners use a superellipse instead of circular arcs.
 * The formula: |x/a|^n + |y/b|^n = 1
 * CSS border-radius uses n=2 (circle). Apple uses n≈5, which creates a curve
 * where curvature increases gradually rather than jumping from 0 to 1/r.
 */

function superellipsePoint(angle: number, n: number): [number, number] {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [
    Math.sign(c) * Math.pow(Math.abs(c), 2 / n),
    Math.sign(s) * Math.pow(Math.abs(s), 2 / n),
  ];
}

export function generateSquirclePath(
  width: number,
  height: number,
  radius: number,
  n: number = 5,
  pointsPerCorner: number = 64
): string {
  const r = Math.min(radius, width / 2, height / 2);

  if (r <= 0) {
    return `M0,0H${width}V${height}H0Z`;
  }

  // Corner centers and their angular ranges (clockwise from top-right)
  const corners: Array<{
    cx: number;
    cy: number;
    start: number;
    end: number;
  }> = [
    { cx: width - r, cy: r, start: -Math.PI / 2, end: 0 },
    { cx: width - r, cy: height - r, start: 0, end: Math.PI / 2 },
    { cx: r, cy: height - r, start: Math.PI / 2, end: Math.PI },
    { cx: r, cy: r, start: Math.PI, end: (3 * Math.PI) / 2 },
  ];

  const segments: string[] = [];

  // Start at beginning of top edge (end of top-left corner)
  segments.push(`M${r},0`);

  // Top edge
  if (width - 2 * r > 0.01) {
    segments.push(`L${width - r},0`);
  }

  // Generate each corner
  for (let ci = 0; ci < corners.length; ci++) {
    const { cx, cy, start, end } = corners[ci];

    for (let i = 0; i <= pointsPerCorner; i++) {
      const t = start + (end - start) * (i / pointsPerCorner);
      const [nx, ny] = superellipsePoint(t, n);
      const x = cx + r * nx;
      const y = cy + r * ny;
      segments.push(`L${x.toFixed(2)},${y.toFixed(2)}`);
    }

    // Straight edge after this corner (if there's room)
    if (ci === 0 && height - 2 * r > 0.01) {
      segments.push(`L${width},${height - r}`);
    } else if (ci === 1 && width - 2 * r > 0.01) {
      segments.push(`L${r},${height}`);
    } else if (ci === 2 && height - 2 * r > 0.01) {
      segments.push(`L0,${r}`);
    }
  }

  segments.push("Z");
  return segments.join(" ");
}
