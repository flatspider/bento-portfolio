/**
 * iOS-style continuous (smooth) corners using cubic bezier curves.
 *
 * Standard CSS border-radius uses circular arcs — curvature jumps instantly
 * from 0 (straight edge) to 1/r (arc). Apple's "continuous corners" ease into
 * the curve: curvature rises from 0 gradually, peaks at the apex, then eases
 * back to 0. No visible "break" where the straight meets the curve.
 *
 * Implementation: one cubic bezier per corner. The `smoothing` parameter
 * extends the curve beyond the standard tangent point and lengthens the
 * bezier handles, creating the gradual curvature ramp.
 *
 *   smoothing = 0   → circular arc (same as border-radius)
 *   smoothing = 0.6 → iOS / macOS appearance
 *   smoothing = 1   → maximum squircle
 */

export function generateSquirclePath(
  w: number,
  h: number,
  cornerRadius: number,
  cornerSmoothing: number = 0.6,
): string {
  const r = Math.min(cornerRadius, w / 2, h / 2);
  if (r <= 0) return `M0,0H${w}V${h}H0Z`;

  // How far the curve extends from the corner along each edge.
  // Standard border-radius: p = r. With smoothing, p > r.
  const maxP = Math.min(w, h) / 2;
  const p = Math.min(r * (1 + cornerSmoothing), maxP);

  // Bezier handle length. At smoothing=0 this equals the standard
  // circular-arc magic number (κ ≈ 0.5523). As smoothing increases
  // the handles grow proportionally, flattening the curve near the
  // straight edges and concentrating curvature at the apex.
  const kappa = 0.5523 + cornerSmoothing * 0.17;
  const h1 = p * kappa;

  // Round to 2 decimals for a compact path string
  const f = (n: number) => Math.round(n * 100) / 100;

  return [
    `M${f(p)},0`,
    // Top edge
    `L${f(w - p)},0`,
    // Top-right corner
    `C${f(w - p + h1)},0 ${f(w)},${f(p - h1)} ${f(w)},${f(p)}`,
    // Right edge
    `L${f(w)},${f(h - p)}`,
    // Bottom-right corner
    `C${f(w)},${f(h - p + h1)} ${f(w - p + h1)},${f(h)} ${f(w - p)},${f(h)}`,
    // Bottom edge
    `L${f(p)},${f(h)}`,
    // Bottom-left corner
    `C${f(p - h1)},${f(h)} 0,${f(h - p + h1)} 0,${f(h - p)}`,
    // Left edge
    `L0,${f(p)}`,
    // Top-left corner
    `C0,${f(p - h1)} ${f(p - h1)},0 ${f(p)},0`,
    "Z",
  ].join(" ");
}
