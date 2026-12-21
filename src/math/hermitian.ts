import {
  c,
  cAbs,
  cAbsSq,
  cAdd,
  cConj,
  cDiv,
  cMul,
  cNeg,
  cScale,
  cSub,
  cp1FromComplex,
  cp1ToComplex,
  EPS,
  formatNum,
  formatComplexTex,
  mobiusDet,
  mobiusInv,
  type Complex,
  type CP1,
  type MobiusMatrix,
} from './complex';

/**
 * Hermitian 2x2 matrix representing a generalized circle (cline) on CP^1:
 *   H = [[a, conj(b)],
 *        [b,    c   ]]
 * Equation: a*|z|^2 + b*z + conj(b)*conj(z) + c = 0.
 *   - a = 0 => Euclidean line through infinity
 *   - a != 0, det(H) = a*c - |b|^2 < 0 => Euclidean circle with
 *       center = -conj(b)/a,  radius = sqrt(|b|^2 - a*c)/|a|
 *   - det(H) = 0 => point circle (limiting point)
 *   - det(H) > 0 => imaginary circle (no real locus)
 */
export interface HermitianCline {
  a: number;
  b: Complex;
  c: number;
}

export type ClineGeometry =
  | {
      kind: 'circle';
      center: Complex;
      radius: number;
      orientation: 1 | -1;
    }
  | {
      kind: 'line';
      point: Complex;
      dir: Complex; // unit direction vector along oriented line
      normal: Complex; // unit normal vector pointing into positive half-plane
    }
  | {
      kind: 'point';
      point: Complex | null;
    }
  | {
      kind: 'imaginary';
    };

export function clineNormalize(H: HermitianCline): HermitianCline {
  const norm = Math.sqrt(H.a * H.a + 2 * cAbsSq(H.b) + H.c * H.c);
  if (norm < EPS) return { a: 0, b: c(0, 0), c: 0 };
  return {
    a: H.a / norm,
    b: cScale(H.b, 1 / norm),
    c: H.c / norm,
  };
}

export function clineFromCircle(
  center: Complex,
  radius: number,
  orientation: 1 | -1 = 1,
): HermitianCline {
  const r = Math.max(0, radius);
  const s = orientation;
  return {
    a: s,
    b: cScale(cConj(center), -s),
    c: s * (cAbsSq(center) - r * r),
  };
}

/**
 * Oriented line passing through p1 -> p2.
 */
export function clineFromLine(p1: Complex, p2: Complex): HermitianCline {
  const d = cSub(p2, p1);
  const len = cAbs(d);
  if (len < EPS) return { a: 0, b: c(0, 0), c: 0 };
  const dir = cScale(d, 1 / len);
  // Left-hand unit normal: n = i * dir = (-dir.im, dir.re)
  const normal = c(-dir.im, dir.re);
  // Re(conj(normal) * (z - p1)) = 0 => conj(normal)*z + normal*conj(z) - 2*Re(conj(normal)*p1) = 0
  const b = cConj(normal);
  const offset = -2 * (normal.re * p1.re + normal.im * p1.im);
  return { a: 0, b, c: offset };
}

/**
 * Constructs the unique cline through three distinct points on C_hat.
 * Returns null if two points coincide.
 */
export function clineThroughThreePoints(
  p1: Complex | null,
  p2: Complex | null,
  p3: Complex | null,
): HermitianCline | null {
  const finite = [p1, p2, p3].filter((p): p is Complex => p !== null);
  if (finite.length < 2) return null;
  if (finite.length === 2) {
    return clineFromLine(finite[0], finite[1]);
  }
  const [z1, z2, z3] = finite;
  const det =
    (z2.re - z1.re) * (z3.im - z1.im) - (z2.im - z1.im) * (z3.re - z1.re);
  if (Math.abs(det) < 1e-4) {
    return clineFromLine(z1, Math.hypot(z2.re - z1.re, z2.im - z1.im) > 1e-4 ? z2 : z3);
  }
  const m1 = cAbsSq(z1);
  const m2 = cAbsSq(z2);
  const m3 = cAbsSq(z3);
  const cx =
    ((m1 - m3) * (z2.im - z3.im) - (m2 - m3) * (z1.im - z3.im)) /
    (2 * ((z1.re - z3.re) * (z2.im - z3.im) - (z2.re - z3.re) * (z1.im - z3.im)));
  const cy =
    ((z1.re - z3.re) * (m2 - m3) - (z2.re - z3.re) * (m1 - m3)) /
    (2 * ((z1.re - z3.re) * (z2.im - z3.im) - (z2.re - z3.re) * (z1.im - z3.im)));
  const center = c(cx, cy);
  const radius = Math.hypot(z1.re - cx, z1.im - cy);
  const orient: 1 | -1 = det > 0 ? 1 : -1;
  return clineFromCircle(center, radius, orient);
}

export function hermitianDet(H: HermitianCline): number {
  return H.a * H.c - cAbsSq(H.b);
}

export function hermitianInner(H1: HermitianCline, H2: HermitianCline): number {
  // (a1*c2 + a2*c1 - b1*conj(b2) - conj(b1)*b2) / 2
  const reB = H1.b.re * H2.b.re + H1.b.im * H2.b.im;
  return 0.5 * (H1.a * H2.c + H2.a * H1.c) - reB;
}

export function hermitianSignature(H: HermitianCline): string {
  const det = hermitianDet(H);
  const tr = H.a + H.c;
  if (Math.abs(det) < 1e-6) {
    if (Math.abs(tr) < 1e-6) return '(0, 0)';
    return tr > 0 ? '(+, 0)' : '(-, 0)';
  }
  if (det < 0) return '(+, -)';
  return tr > 0 ? '(+, +)' : '(-, -)';
}

export function clineEvaluate(H: HermitianCline, z: Complex): number {
  return H.a * cAbsSq(z) + 2 * (H.b.re * z.re - H.b.im * z.im) + H.c;
}

export function clineToGeometry(H: HermitianCline, lineTol = 1e-5): ClineGeometry {
  const scale = Math.sqrt(H.a * H.a + 2 * cAbsSq(H.b) + H.c * H.c);
  if (scale < EPS) return { kind: 'imaginary' };
  const det = hermitianDet(H);
  const detScaled = det / (scale * scale);

  if (Math.abs(H.a) <= lineTol * scale) {
    const bLen = cAbs(H.b);
    if (bLen < EPS) return { kind: 'point', point: null };
    const normal = cScale(cConj(H.b), 1 / bLen);
    // Point on line closest to origin: normal * (-c / (2 * |b|))
    const point = cScale(normal, -H.c / (2 * bLen));
    const dir = c(normal.im, -normal.re);
    return { kind: 'line', point, dir, normal };
  }

  const center = cScale(cConj(H.b), -1 / H.a);
  if (Math.abs(detScaled) < 1e-7) {
    return { kind: 'point', point: center };
  }
  if (detScaled > 0) {
    return { kind: 'imaginary' };
  }
  const radius = Math.sqrt(-det) / Math.abs(H.a);
  return {
    kind: 'circle',
    center,
    radius,
    orientation: H.a > 0 ? 1 : -1,
  };
}

export function clineIntersectionAngle(
  H1: HermitianCline,
  H2: HermitianCline,
): { cosTheta: number; radians: number; degrees: number; status: 'intersect' | 'tangent' | 'disjoint' | 'degenerate' } {
  const d1 = hermitianDet(H1);
  const d2 = hermitianDet(H2);
  if (d1 >= -EPS || d2 >= -EPS) {
    return { cosTheta: Number.NaN, radians: Number.NaN, degrees: Number.NaN, status: 'degenerate' };
  }
  const rawCos = -hermitianInner(H1, H2) / Math.sqrt(d1 * d2);
  if (Math.abs(rawCos) > 1 + 1e-4) {
    return { cosTheta: rawCos, radians: Number.NaN, degrees: Number.NaN, status: 'disjoint' };
  }
  const clamped = Math.max(-1, Math.min(1, rawCos));
  const radians = Math.acos(clamped);
  const degrees = (radians * 180) / Math.PI;
  const status = Math.abs(Math.abs(clamped) - 1) < 1e-3 ? 'tangent' : 'intersect';
  return { cosTheta: clamped, radians, degrees, status };
}

/**
 * Congruence action of a holomorphic Mobius map M on a cline H:
 *   H' = (M^{-1})^dagger * H * M^{-1}.
 */
export function applyMobiusToCline(M: MobiusMatrix, H: HermitianCline): HermitianCline {
  if (cAbs(mobiusDet(M)) < EPS) return H;
  const inv = mobiusInv(M);
  // Compute inv^dagger * H * inv explicitly
  const p = inv.a;
  const q = inv.b;
  const r = inv.c;
  const s = inv.d;
  const h00 = c(H.a, 0);
  const h01 = cConj(H.b);
  const h10 = H.b;
  const h11 = c(H.c, 0);

  // T = H * inv
  const t00 = cAdd(cMul(h00, p), cMul(h01, r));
  const t01 = cAdd(cMul(h00, q), cMul(h01, s));
  const t10 = cAdd(cMul(h10, p), cMul(h11, r));
  const t11 = cAdd(cMul(h10, q), cMul(h11, s));

  // H' = inv^dagger * T
  const aOut = cAdd(cMul(cConj(p), t00), cMul(cConj(r), t10)).re;
  const bOut = cAdd(cMul(cConj(q), t00), cMul(cConj(s), t10));
  const cOut = cAdd(cMul(cConj(q), t01), cMul(cConj(s), t11)).re;
  return clineNormalize({ a: aOut, b: bOut, c: cOut });
}

/**
 * Anti-holomorphic reflection z -> conj(z) maps b -> conj(b).
 */
export function applyConjugationToCline(H: HermitianCline): HermitianCline {
  return { a: H.a, b: cConj(H.b), c: H.c };
}

/**
 * Unified reflection/inversion of any point z in CP^1 across any cline H (circle or line).
 * Uses Hermitian polarity: u = H*z, w = [-conj(u1) : conj(u0)].
 */
export function invertCP1AcrossCline(p: CP1, H: HermitianCline): CP1 {
  const u0 = cAdd(cScale(p.z0, H.a), cMul(cConj(H.b), p.z1));
  const u1 = cAdd(cMul(H.b, p.z0), cScale(p.z1, H.c));
  return {
    z0: cNeg(cConj(u1)),
    z1: cConj(u0),
  };
}

export function invertPointAcrossCline(
  z: Complex | null,
  H: HermitianCline,
): Complex | null {
  return cp1ToComplex(invertCP1AcrossCline(cp1FromComplex(z), H));
}

/**
 * Reflection/inversion of a target cline across a reference cline ref.
 * Uses the exact algebraic reflection formula on Hermitian space (up to orientation flip).
 */
export function invertClineAcrossCline(
  target: HermitianCline,
  ref: HermitianCline,
): HermitianCline {
  const refDet = hermitianDet(ref);
  if (Math.abs(refDet) < EPS) return target;
  const k = (2 * hermitianInner(target, ref)) / refDet;
  return clineNormalize({
    a: target.a - k * ref.a,
    b: cSub(target.b, cScale(ref.b, k)),
    c: target.c - k * ref.c,
  });
}

/**
 * Computes intersection points of two distinct non-degenerate clines.
 */
export function intersectClines(
  H1: HermitianCline,
  H2: HermitianCline,
): Complex[] {
  const g1 = clineToGeometry(H1);
  const g2 = clineToGeometry(H2);
  if (g1.kind === 'imaginary' || g2.kind === 'imaginary') return [];
  if (g1.kind === 'point' || g2.kind === 'point') return [];

  if (g1.kind === 'line' && g2.kind === 'line') {
    const det = g1.dir.re * g2.dir.im - g1.dir.im * g2.dir.re;
    if (Math.abs(det) < 1e-6) return [];
    const dp = cSub(g2.point, g1.point);
    const t = (dp.re * g2.dir.im - dp.im * g2.dir.re) / det;
    return [cAdd(g1.point, cScale(g1.dir, t))];
  }

  if (g1.kind === 'line' && g2.kind === 'circle') {
    return intersectLineCircle(g1.point, g1.dir, g2.center, g2.radius);
  }
  if (g1.kind === 'circle' && g2.kind === 'line') {
    return intersectLineCircle(g2.point, g2.dir, g1.center, g1.radius);
  }

  if (g1.kind === 'circle' && g2.kind === 'circle') {
    const dVec = cSub(g2.center, g1.center);
    const d = cAbs(dVec);
    if (d < 1e-6) return [];
    if (d > g1.radius + g2.radius + 1e-3 || d < Math.abs(g1.radius - g2.radius) - 1e-3) {
      return [];
    }
    const a = (g1.radius * g1.radius - g2.radius * g2.radius + d * d) / (2 * d);
    const hSq = g1.radius * g1.radius - a * a;
    const u = cScale(dVec, 1 / d);
    const mid = cAdd(g1.center, cScale(u, a));
    if (hSq <= 1e-4) return [mid];
    const h = Math.sqrt(Math.max(0, hSq));
    const perp = c(-u.im, u.re);
    return [cAdd(mid, cScale(perp, h)), cSub(mid, cScale(perp, h))];
  }

  return [];
}

function intersectLineCircle(
  p: Complex,
  dir: Complex,
  center: Complex,
  radius: number,
): Complex[] {
  const m = cSub(p, center);
  const b = m.re * dir.re + m.im * dir.im;
  const cc = cAbsSq(m) - radius * radius;
  const disc = b * b - cc;
  if (disc < -1e-3) return [];
  if (disc <= 1e-4) return [cAdd(p, cScale(dir, -b))];
  const s = Math.sqrt(Math.max(0, disc));
  return [cAdd(p, cScale(dir, -b + s)), cAdd(p, cScale(dir, -b - s))];
}

/**
 * Computes the unit tangent vector of a cline at a point z lying on (or near) it.
 */
export function clineTangentAt(H: HermitianCline, z: Complex): Complex {
  const g = clineToGeometry(H);
  if (g.kind === 'line') return g.dir;
  if (g.kind === 'circle') {
    const radial = cSub(z, g.center);
    const len = cAbs(radial);
    if (len < EPS) return c(1, 0);
    // CCW for orientation +1, CW for -1
    const s = g.orientation;
    return c((-radial.im * s) / len, (radial.re * s) / len);
  }
  return c(1, 0);
}

/**
 * Signed oriented angle from tangent of H1 to tangent of H2 at intersection z.
 */
export function clineOrientedAngleAt(
  H1: HermitianCline,
  H2: HermitianCline,
  z: Complex,
): number {
  const t1 = clineTangentAt(H1, z);
  const t2 = clineTangentAt(H2, z);
  const q = cDiv(t2, t1);
  return Math.atan2(q.im, q.re);
}

export function formatHermitianTex(H: HermitianCline): string {
  const n = clineNormalize(H);
  const a = formatNum(n.a, 2);
  const cc = formatNum(n.c, 2);
  const bBar = formatComplexTex(cConj(n.b), 2);
  const b = formatComplexTex(n.b, 2);
  return `\\begin{pmatrix} ${a} & ${bBar} \\\\ ${b} & ${cc} \\end{pmatrix}`;
}

export function clineEquationTex(H: HermitianCline): string {
  const g = clineToGeometry(H);
  if (g.kind === 'circle') {
    const cx = formatNum(g.center.re, 2);
    const cy = formatNum(g.center.im, 2);
    const r = formatNum(g.radius, 2);
    return `|z - (${cx}${g.center.im >= 0 ? '+' : '-'}${Math.abs(g.center.im).toFixed(2)}i)| = ${r}`;
  }
  if (g.kind === 'line') {
    const nx = formatNum(g.normal.re, 2);
    const ny = formatNum(g.normal.im, 2);
    const d = formatNum(g.normal.re * g.point.re + g.normal.im * g.point.im, 2);
    return `${nx}x ${g.normal.im >= 0 ? '+' : '-'} ${Math.abs(g.normal.im).toFixed(2)}y = ${d}`;
  }
  if (g.kind === 'point' && g.point) {
    return `z = ${formatComplexTex(g.point, 2)}`;
  }
  return '\\varnothing';
}
