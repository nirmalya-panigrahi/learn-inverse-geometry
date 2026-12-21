export interface Complex {
  re: number;
  im: number;
}

/**
 * Homogeneous coordinate [z0 : z1] on CP^1 = C U {infinity}.
 * Infinity is represented by z1 = 0 (with z0 != 0).
 */
export interface CP1 {
  z0: Complex;
  z1: Complex;
}

export interface MobiusMatrix {
  a: Complex;
  b: Complex;
  c: Complex;
  d: Complex;
}

export const EPS = 1e-9;

export const C0: Complex = { re: 0, im: 0 };
export const C1: Complex = { re: 1, im: 0 };
export const CI: Complex = { re: 0, im: 1 };

export function c(re: number, im = 0): Complex {
  return { re, im };
}

export function cAdd(u: Complex, v: Complex): Complex {
  return { re: u.re + v.re, im: u.im + v.im };
}

export function cSub(u: Complex, v: Complex): Complex {
  return { re: u.re - v.re, im: u.im - v.im };
}

export function cMul(u: Complex, v: Complex): Complex {
  return {
    re: u.re * v.re - u.im * v.im,
    im: u.re * v.im + u.im * v.re,
  };
}

export function cScale(u: Complex, s: number): Complex {
  return { re: u.re * s, im: u.im * s };
}

export function cConj(u: Complex): Complex {
  return { re: u.re, im: -u.im };
}

export function cAbsSq(u: Complex): number {
  return u.re * u.re + u.im * u.im;
}

export function cAbs(u: Complex): number {
  return Math.hypot(u.re, u.im);
}

export function cArg(u: Complex): number {
  return Math.atan2(u.im, u.re);
}

export function cDiv(u: Complex, v: Complex): Complex {
  const denom = cAbsSq(v);
  if (denom < EPS * EPS) {
    return { re: Number.POSITIVE_INFINITY, im: 0 };
  }
  return {
    re: (u.re * v.re + u.im * v.im) / denom,
    im: (u.im * v.re - u.re * v.im) / denom,
  };
}

export function cNeg(u: Complex): Complex {
  return { re: -u.re, im: -u.im };
}

export function cExp(u: Complex): Complex {
  const r = Math.exp(u.re);
  return { re: r * Math.cos(u.im), im: r * Math.sin(u.im) };
}

export function cFromPolar(r: number, theta: number): Complex {
  return { re: r * Math.cos(theta), im: r * Math.sin(theta) };
}

export function cSqrt(u: Complex): Complex {
  const r = cAbs(u);
  if (r < EPS) return C0;
  const re = Math.sqrt(Math.max(0, (r + u.re) / 2));
  const imMag = Math.sqrt(Math.max(0, (r - u.re) / 2));
  return { re, im: u.im >= 0 ? imMag : -imMag };
}

export function cIsFinite(u: Complex): boolean {
  return Number.isFinite(u.re) && Number.isFinite(u.im);
}

export function cDist(u: Complex, v: Complex): number {
  return Math.hypot(u.re - v.re, u.im - v.im);
}

export function cLerp(u: Complex, v: Complex, t: number): Complex {
  return { re: u.re + (v.re - u.re) * t, im: u.im + (v.im - u.im) * t };
}

export function cp1FromComplex(z: Complex | null): CP1 {
  if (z === null || !cIsFinite(z)) return { z0: C1, z1: C0 };
  return { z0: z, z1: C1 };
}

export function cp1IsInfinity(p: CP1, tol = 1e-7): boolean {
  return cAbs(p.z1) <= tol * Math.max(1, cAbs(p.z0));
}

export function cp1ToComplex(p: CP1, tol = 1e-7): Complex | null {
  if (cp1IsInfinity(p, tol)) return null;
  return cDiv(p.z0, p.z1);
}

export function cp1Normalize(p: CP1): CP1 {
  const n = Math.hypot(cAbs(p.z0), cAbs(p.z1));
  if (n < EPS) return { z0: C1, z1: C0 };
  return { z0: cScale(p.z0, 1 / n), z1: cScale(p.z1, 1 / n) };
}

export function mobiusIdentity(): MobiusMatrix {
  return { a: C1, b: C0, c: C0, d: C1 };
}

export function mobiusDet(M: MobiusMatrix): Complex {
  return cSub(cMul(M.a, M.d), cMul(M.b, M.c));
}

export function mobiusNormalize(M: MobiusMatrix): MobiusMatrix {
  const det = mobiusDet(M);
  if (cAbs(det) < EPS) return M;
  const s = cDiv(C1, cSqrt(det));
  return {
    a: cMul(M.a, s),
    b: cMul(M.b, s),
    c: cMul(M.c, s),
    d: cMul(M.d, s),
  };
}

export function mobiusMul(A: MobiusMatrix, B: MobiusMatrix): MobiusMatrix {
  return {
    a: cAdd(cMul(A.a, B.a), cMul(A.b, B.c)),
    b: cAdd(cMul(A.a, B.b), cMul(A.b, B.d)),
    c: cAdd(cMul(A.c, B.a), cMul(A.d, B.c)),
    d: cAdd(cMul(A.c, B.b), cMul(A.d, B.d)),
  };
}

export function mobiusInv(M: MobiusMatrix): MobiusMatrix {
  return {
    a: M.d,
    b: cNeg(M.b),
    c: cNeg(M.c),
    d: M.a,
  };
}

export function mobiusApplyCP1(M: MobiusMatrix, p: CP1): CP1 {
  return cp1Normalize({
    z0: cAdd(cMul(M.a, p.z0), cMul(M.b, p.z1)),
    z1: cAdd(cMul(M.c, p.z0), cMul(M.d, p.z1)),
  });
}

export function mobiusApply(M: MobiusMatrix, z: Complex | null): Complex | null {
  return cp1ToComplex(mobiusApplyCP1(M, cp1FromComplex(z)));
}

export function mobiusTraceSq(M: MobiusMatrix): Complex | null {
  const det = mobiusDet(M);
  if (cAbs(det) < EPS) return null;
  const tr = cAdd(M.a, M.d);
  return cDiv(cMul(tr, tr), det);
}

/**
 * Projective determinant of two CP^1 points: [z0:z1] and [w0:w1] -> z0*w1 - z1*w0.
 */
export function cp1Bracket(p: CP1, q: CP1): Complex {
  return cSub(cMul(p.z0, q.z1), cMul(p.z1, q.z0));
}

export interface CrossRatioResult {
  value: Complex | null;
  isInfinity: boolean;
  degenerate: boolean;
  degenerateReason: string | null;
  isReal: boolean;
  imagAbs: number;
  orderLabel: string;
}

/**
 * Computes the cross-ratio (z1, z2; z3, z4) = ((z1 - z3)(z2 - z4)) / ((z1 - z4)(z2 - z3))
 * using homogeneous coordinates so any point may equal infinity cleanly.
 */
export function crossRatio(
  z1: Complex | null,
  z2: Complex | null,
  z3: Complex | null,
  z4: Complex | null,
): CrossRatioResult {
  const pts = [z1, z2, z3, z4].map(cp1FromComplex);
  const coincideTol = 1e-4;
  const coincidentPairs: string[] = [];
  for (let i = 0; i < 4; i++) {
    for (let j = i + 1; j < 4; j++) {
      const b = cAbs(cp1Bracket(cp1Normalize(pts[i]), cp1Normalize(pts[j])));
      if (b < coincideTol) {
        coincidentPairs.push(`z_${i + 1} = z_${j + 1}`);
      }
    }
  }
  if (coincidentPairs.length >= 2) {
    return {
      value: null,
      isInfinity: false,
      degenerate: true,
      degenerateReason: `Coincident points (${coincidentPairs.slice(0, 2).join(', ')}); rank drops.`,
      isReal: false,
      imagAbs: Number.NaN,
      orderLabel: 'Indeterminate',
    };
  }

  const num = cMul(cp1Bracket(pts[0], pts[2]), cp1Bracket(pts[1], pts[3]));
  const den = cMul(cp1Bracket(pts[0], pts[3]), cp1Bracket(pts[1], pts[2]));

  if (coincidentPairs.length === 1) {
    const val = cAbs(den) < 1e-7 ? null : cDiv(num, den);
    return {
      value: val,
      isInfinity: val === null,
      degenerate: true,
      degenerateReason: `Points coincide (${coincidentPairs[0]}); concyclicity test loses rank.`,
      isReal: true,
      imagAbs: 0,
      orderLabel: 'Degenerate',
    };
  }

  if (cAbs(den) < 1e-9) {
    return {
      value: null,
      isInfinity: true,
      degenerate: true,
      degenerateReason: 'Denominator vanishes (z1 = z4 or z2 = z3).',
      isReal: true,
      imagAbs: 0,
      orderLabel: 'Unbounded',
    };
  }

  const value = cDiv(num, den);
  const imagAbs = Math.abs(value.im);
  const isReal = imagAbs < 0.045 * Math.max(1, cAbs(value));

  let orderLabel = 'Non-concyclic';
  if (isReal) {
    if (Math.abs(value.re + 1) < 0.06) {
      orderLabel = 'Harmonic bundle';
    } else if (value.re < 0) {
      orderLabel = 'Separated: (z_1, z_2) separates (z_3, z_4)';
    } else if (value.re < 1) {
      orderLabel = 'Interleaved: (z_1, z_4) separates (z_2, z_3)';
    } else {
      orderLabel = 'Separated: (z_1, z_3) separates (z_2, z_4)';
    }
  }

  return {
    value,
    isInfinity: false,
    degenerate: false,
    degenerateReason: null,
    isReal,
    imagAbs,
    orderLabel,
  };
}

/**
 * Given z1, z2, z3 and a target real cross-ratio lambda = (z1, z2; z3, z4),
 * solves explicitly for z4 in C_hat.
 */
export function solveForZ4FromCrossRatio(
  z1: Complex | null,
  z2: Complex | null,
  z3: Complex | null,
  lambda: Complex,
): Complex | null {
  const p1 = cp1FromComplex(z1);
  const p2 = cp1FromComplex(z2);
  const p3 = cp1FromComplex(z3);
  const k13 = cp1Bracket(p1, p3);
  const k23 = cp1Bracket(p2, p3);
  const lk23 = cMul(lambda, k23);
  // Solve (z1 - z3)(z2 - z4) = lambda (z1 - z4)(z2 - z3)
  // => z4 [ lambda (z2 - z3) - (z1 - z3) ] = lambda z1 (z2 - z3) - z2 (z1 - z3)
  const z0 = cSub(cMul(lk23, p1.z0), cMul(k13, p2.z0));
  const z1Out = cSub(cMul(lk23, p1.z1), cMul(k13, p2.z1));
  return cp1ToComplex({ z0, z1: z1Out });
}

export function formatNum(x: number, digits = 2): string {
  if (!Number.isFinite(x)) return '\\infty';
  const rounded = Math.abs(x) < Math.pow(10, -digits - 1) ? 0 : x;
  return rounded.toFixed(digits);
}

export function formatComplexTex(z: Complex | null, digits = 2): string {
  if (z === null || !cIsFinite(z)) return '\\infty';
  const re = Math.abs(z.re) < 0.005 ? 0 : z.re;
  const im = Math.abs(z.im) < 0.005 ? 0 : z.im;
  if (im === 0) return re.toFixed(digits);
  if (re === 0) {
    if (Math.abs(im - 1) < 0.005) return 'i';
    if (Math.abs(im + 1) < 0.005) return '-i';
    return `${im.toFixed(digits)}i`;
  }
  const sign = im >= 0 ? '+' : '-';
  return `${re.toFixed(digits)} ${sign} ${Math.abs(im).toFixed(digits)}i`;
}

export function formatComplexPlain(z: Complex | null, digits = 2): string {
  if (z === null || !cIsFinite(z)) return '∞';
  const re = Math.abs(z.re) < 0.005 ? 0 : z.re;
  const im = Math.abs(z.im) < 0.005 ? 0 : z.im;
  if (im === 0) return re.toFixed(digits);
  if (re === 0) return `${im.toFixed(digits)}i`;
  const sign = im >= 0 ? '+' : '-';
  return `${re.toFixed(digits)} ${sign} ${Math.abs(im).toFixed(digits)}i`;
}
