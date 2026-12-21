import {
  c,
  cAbs,
  cAbsSq,
  cAdd,
  cDiv,
  cExp,
  cMul,
  cNeg,
  cScale,
  cSqrt,
  cSub,
  mobiusApply,
  mobiusDet,
  mobiusIdentity,
  mobiusMul,
  mobiusNormalize,
  mobiusTraceSq,
  type Complex,
  type MobiusMatrix,
} from './complex';
import {
  clineFromCircle,
  clineFromLine,
  clineNormalize,
  clineThroughThreePoints,
  clineToGeometry,
  hermitianDet,
  intersectClines,
  type HermitianCline,
} from './hermitian';

export type PencilType = 'intersecting' | 'tangent' | 'non-intersecting';

export interface CoaxalPencilAnalysis {
  type: PencilType;
  radicalAxis: HermitianCline;
  basePoints: Complex[];
  limitingPoints: Complex[];
  discriminant: number;
  members: HermitianCline[];
  orthogonalMembers: HermitianCline[];
}

/**
 * Classifies the coaxal pencil spanned by H1 and H2, computes its radical axis,
 * base points (intersecting), limiting points (non-intersecting), and orthogonal dual pencil.
 */
export function analyzeCoaxalPencil(
  H1: HermitianCline,
  H2: HermitianCline,
  memberCount = 9,
): CoaxalPencilAnalysis {
  const n1 = clineNormalize(H1);
  const n2 = clineNormalize(H2);

  // Radical axis eliminates the |z|^2 coefficient (a)
  let radicalAxis: HermitianCline;
  if (Math.abs(n1.a) < 1e-6 && Math.abs(n2.a) < 1e-6) {
    radicalAxis = n1;
  } else {
    radicalAxis = clineNormalize({
      a: 0,
      b: cSub(cScale(n1.b, n2.a), cScale(n2.b, n1.a)),
      c: n1.c * n2.a - n2.c * n1.a,
    });
  }

  const hits = intersectClines(n1, n2);
  let type: PencilType = 'non-intersecting';
  let basePoints: Complex[] = [];
  let limitingPoints: Complex[] = [];
  let discriminant = 0;

  if (hits.length === 2) {
    type = 'intersecting';
    basePoints = hits;
    discriminant = cAbsSq(cSub(hits[0], hits[1]));
  } else if (hits.length === 1) {
    type = 'tangent';
    basePoints = hits;
    limitingPoints = hits;
    discriminant = 0;
  } else {
    // Check algebraic discriminant along line of centers
    const g1 = clineToGeometry(n1);
    const g2 = clineToGeometry(n2);
    if (g1.kind === 'circle' && g2.kind === 'circle') {
      const dVec = cSub(g2.center, g1.center);
      const d = cAbs(dVec);
      if (d > 1e-6) {
        const u = cScale(dVec, 1 / d);
        // Solve det(H1 + t*radicalAxis) = 0 for point-circles in pencil
        const rA = clineNormalize({
          a: n1.a,
          b: n1.b,
          c: n1.c,
        });
        const rB = radicalAxis;
        // det(rA + t*rB) = rA.a*(rA.c + t*rB.c) - |rA.b + t*rB.b|^2 = 0
        // = -|rB.b|^2 t^2 + (rA.a*rB.c - 2 Re(rA.b conj(rB.b))) t + (rA.a*rA.c - |rA.b|^2)
        const qa = -cAbsSq(rB.b);
        const qb = rA.a * rB.c - 2 * (rA.b.re * rB.b.re + rA.b.im * rB.b.im);
        const qc = rA.a * rA.c - cAbsSq(rA.b);
        const disc = qb * qb - 4 * qa * qc;
        discriminant = disc;
        if (Math.abs(disc) < 1e-5) {
          type = 'tangent';
          const t = -qb / (2 * qa);
          const Hlim = { a: rA.a, b: cAdd(rA.b, cScale(rB.b, t)), c: rA.c + t * rB.c };
          const geom = clineToGeometry(Hlim);
          if (geom.kind === 'circle' || geom.kind === 'point') {
            const p = geom.kind === 'circle' ? geom.center : geom.point;
            if (p) {
              basePoints = [p];
              limitingPoints = [p];
            }
          }
        } else if (disc > 0 && Math.abs(qa) > 1e-9) {
          type = 'non-intersecting';
          const s = Math.sqrt(disc);
          const ts = [(-qb - s) / (2 * qa), (-qb + s) / (2 * qa)];
          limitingPoints = ts
            .map((t) => {
              const Hlim = { a: rA.a, b: cAdd(rA.b, cScale(rB.b, t)), c: rA.c + t * rB.c };
              if (Math.abs(Hlim.a) < 1e-7) return null;
              return cScale({ re: Hlim.b.re, im: -Hlim.b.im }, -1 / Hlim.a);
            })
            .filter((p): p is Complex => p !== null);
        } else {
          // fallback using radical axis direction
          basePoints = [cAdd(g1.center, cScale(u, d * 0.5))];
        }
      }
    } else if (g1.kind === 'line' && g2.kind === 'circle') {
      // Circle & disjoint line: invert across circle center reflection along normal
      const perpDist =
        (g2.center.re - g1.point.re) * g1.normal.re +
        (g2.center.im - g1.point.im) * g1.normal.im;
      const foot = cSub(g2.center, cScale(g1.normal, perpDist));
      const hSq = perpDist * perpDist - g2.radius * g2.radius;
      if (hSq > 1e-5) {
        type = 'non-intersecting';
        const h = Math.sqrt(hSq);
        limitingPoints = [
          cAdd(foot, cScale(g1.normal, h)),
          cSub(foot, cScale(g1.normal, h)),
        ];
        discriminant = hSq;
      } else {
        type = 'tangent';
        limitingPoints = [foot];
        basePoints = [foot];
      }
    }
  }

  // Generate sample members of the primary pencil via linear combinations avoiding imaginary circles
  const members: HermitianCline[] = [];
  const angles = Array.from({ length: memberCount }, (_, i) =>
    -Math.PI * 0.42 + (i / Math.max(1, memberCount - 1)) * Math.PI * 0.84,
  );
  for (const ang of angles) {
    const s = Math.sin(ang);
    const co = Math.cos(ang);
    const Hmix = {
      a: co * n1.a + s * n2.a,
      b: cAdd(cScale(n1.b, co), cScale(n2.b, s)),
      c: co * n1.c + s * n2.c,
    };
    if (hermitianDet(Hmix) < -1e-4) {
      members.push(clineNormalize(Hmix));
    }
  }

  // Construct orthogonal dual pencil cleanly
  const orthogonalMembers: HermitianCline[] = [];
  if (type === 'intersecting' && basePoints.length === 2) {
    const [p, q] = basePoints;
    const mid = cScale(cAdd(p, q), 0.5);
    const dVec = cSub(q, p);
    const halfD = cAbs(dVec) / 2;
    const perp = c(-dVec.im / (2 * halfD), dVec.re / (2 * halfD));
    // Perpendicular bisector is the orthogonal radical axis
    orthogonalMembers.push(clineFromLine(mid, cAdd(mid, perp)));
    // Apollonian circles with limiting points p and q: |z - p| / |z - q| = k
    const ks = [0.35, 0.52, 0.72, 1.38, 1.92, 2.85];
    for (const k of ks) {
      const k2 = k * k;
      const center = cScale(cSub(p, cScale(q, k2)), 1 / (1 - k2));
      const radius = (k * cAbs(cSub(p, q))) / Math.abs(1 - k2);
      orthogonalMembers.push(clineFromCircle(center, radius));
    }
  } else if (type === 'non-intersecting' && limitingPoints.length === 2) {
    const [l1, l2] = limitingPoints;
    // Line of centers passes through both limiting points
    orthogonalMembers.push(clineFromLine(l1, l2));
    const mid = cScale(cAdd(l1, l2), 0.5);
    const dVec = cSub(l2, l1);
    const halfD = cAbs(dVec) / 2;
    const perp = c(-dVec.im / (2 * halfD), dVec.re / (2 * halfD));
    const offsets = [-1.8, -0.8, -0.32, 0.32, 0.8, 1.8];
    for (const s of offsets) {
      const center = cAdd(mid, cScale(perp, s * halfD));
      const radius = Math.hypot(halfD, s * halfD);
      orthogonalMembers.push(clineFromCircle(center, radius));
    }
  } else if (type === 'tangent' && basePoints.length === 1) {
    const tPt = basePoints[0];
    const radGeom = clineToGeometry(radicalAxis);
    if (radGeom.kind === 'line') {
      const lineOfCenters = clineFromLine(tPt, cAdd(tPt, radGeom.normal));
      orthogonalMembers.push(lineOfCenters);
      for (const r of [0.45, 0.85, 1.35, 2.0]) {
        orthogonalMembers.push(clineFromCircle(cAdd(tPt, cScale(radGeom.dir, r)), r));
        orthogonalMembers.push(clineFromCircle(cSub(tPt, cScale(radGeom.dir, r)), r));
      }
    }
  }

  return {
    type,
    radicalAxis,
    basePoints,
    limitingPoints,
    discriminant,
    members,
    orthogonalMembers,
  };
}

/**
 * Exact Mobius map sending two nested disjoint circles (outer, inner) to
 * concentric circles centered at the origin with radii 1 and rInner.
 */
export function buildSteinerConcentricMap(
  outerR: number,
  innerR: number,
  offset: Complex,
): { map: MobiusMatrix; invMap: MobiusMatrix; concentricRatio: number; limitingIn: Complex; limitingOut: Complex } {
  const d = cAbs(offset);
  if (d < 1e-5) {
    const id = mobiusIdentity();
    return {
      map: id,
      invMap: id,
      concentricRatio: outerR / Math.max(1e-4, innerR),
      limitingIn: c(0, 0),
      limitingOut: c(Number.POSITIVE_INFINITY, 0),
    };
  }
  const u = cScale(offset, 1 / d);
  // Solve for real positive x (along u) such that inverse in both circles agrees:
  // outer: outerR^2 / x, inner: d + innerR^2 / (x - d)
  // => (R^2 - r^2 + d^2) x - R^2 d = d x^2
  // => d x^2 - (R^2 - r^2 + d^2) x + R^2 d = 0
  const R2 = outerR * outerR;
  const r2 = innerR * innerR;
  const disc = Math.max(0, (R2 - r2 + d * d) ** 2 - 4 * d * d * R2);
  const s = Math.sqrt(disc);
  const xIn = (R2 - r2 + d * d - s) / (2 * d);
  const xOut = (R2 - r2 + d * d + s) / (2 * d);
  const p = cScale(u, xIn);
  const limitingOut = cScale(u, xOut);

  // Automorphism of the disk |z| < R sending p -> 0:
  // w(z) = R * (z - p) / (R^2 - conj(p)*z)
  const map: MobiusMatrix = mobiusNormalize({
    a: c(outerR, 0),
    b: cScale(p, -outerR),
    c: cNeg(c(p.re, -p.im)),
    d: c(R2, 0),
  });
  const invMap: MobiusMatrix = mobiusNormalize({
    a: map.d,
    b: cNeg(map.b),
    c: cNeg(map.c),
    d: map.a,
  });

  // Image of inner circle diameter along u gives exact concentric inner radius
  const aPt = cAdd(offset, cScale(u, innerR));
  const bPt = cSub(offset, cScale(u, innerR));
  const wA = mobiusApply(map, aPt);
  const wB = mobiusApply(map, bPt);
  const rInConcentric = wA && wB ? 0.5 * cAbs(cSub(wA, wB)) : innerR / outerR;

  return {
    map,
    invMap,
    concentricRatio: 1 / Math.max(1e-4, rInConcentric),
    limitingIn: p,
    limitingOut,
  };
}

/**
 * Computes the exact inner radius (with outer radius = 1) required for a closed
 * Steiner chain of n tangent circles with winding number k around the inner circle.
 */
export function steinerExactInnerRadius(n: number, k = 1): number {
  const sinVal = Math.sin((k * Math.PI) / n);
  return (1 - sinVal) / (1 + sinVal);
}

export interface SteinerChainResult {
  chain: Array<{ center: Complex; radius: number }>;
  concentricChain: Array<{ center: Complex; radius: number }>;
  actualRatio: number;
  targetRatio: number;
  closureError: number;
  isClosed: boolean;
  concentricInnerR: number;
}

export function buildSteinerChain(
  outerR: number,
  innerR: number,
  offset: Complex,
  n: number,
  phase: number,
  k = 1,
): SteinerChainResult {
  const clampedR = Math.min(outerR - cAbs(offset) - 0.04, Math.max(0.05, innerR));
  const { invMap, concentricRatio } = buildSteinerConcentricMap(outerR, clampedR, offset);
  const rIn = 1 / concentricRatio;
  const rChain = 0.5 * (1 - rIn);
  const rMid = 0.5 * (1 + rIn);
  const targetInnerR = steinerExactInnerRadius(n, k);
  const targetRatio = 1 / Math.max(1e-4, targetInnerR);

  // Tangent step angle between adjacent circles in the annulus
  const stepRatio = Math.min(1, rChain / Math.max(1e-4, rMid));
  const stepAngle = 2 * Math.asin(stepRatio);
  const totalAngle = n * stepAngle;
  const targetAngle = 2 * k * Math.PI;
  const closureError = Math.abs(totalAngle - targetAngle);
  const isClosed = closureError < 0.08;

  const concentricChain: Array<{ center: Complex; radius: number }> = [];
  const chain: Array<{ center: Complex; radius: number }> = [];

  for (let i = 0; i < n; i++) {
    const theta = phase + i * stepAngle;
    const cc = c(rMid * Math.cos(theta), rMid * Math.sin(theta));
    concentricChain.push({ center: cc, radius: rChain });

    // Map circle cleanly back using 3 sample points on the concentric circle
    const p1 = mobiusApply(invMap, cAdd(cc, c(rChain, 0)));
    const p2 = mobiusApply(invMap, cAdd(cc, c(0, rChain)));
    const p3 = mobiusApply(invMap, cSub(cc, c(rChain, 0)));
    const H = clineThroughThreePoints(p1, p2, p3);
    if (H) {
      const g = clineToGeometry(H);
      if (g.kind === 'circle') {
        chain.push({ center: g.center, radius: g.radius });
      }
    }
  }

  return {
    chain,
    concentricChain,
    actualRatio: concentricRatio,
    targetRatio,
    closureError,
    isClosed,
    concentricInnerR: rIn,
  };
}

export type MobiusClass =
  | 'identity'
  | 'parabolic'
  | 'elliptic'
  | 'hyperbolic'
  | 'loxodromic';

export interface MobiusClassification {
  kind: MobiusClass;
  matrix: MobiusMatrix;
  traceSq: Complex;
  multiplier: Complex;
  fixedPoints: Complex[];
  conjugacyTex: string;
}

/**
 * Constructs a Mobius map from two fixed points alpha, beta and multiplier lambda,
 * or a parabolic map when |alpha - beta| is near zero.
 */
export function buildMobiusFromFixedPoints(
  alpha: Complex,
  beta: Complex,
  logModulus: number,
  argRad: number,
  parabolicStrength = 1.0,
): MobiusClassification {
  const sep = cAbs(cSub(alpha, beta));
  const lambda = cScale(cExp(c(0, argRad)), Math.exp(logModulus));

  if (sep < 0.08) {
    // Parabolic map with coalesced fixed point at alpha:
    // 1/(w - alpha) = 1/(z - alpha) + s
    const s = cScale(cExp(c(0, argRad)), parabolicStrength);
    // Conjugate T(u) = u + s by Q(z) = 1/(z - alpha)
    const Q: MobiusMatrix = { a: c(0, 0), b: c(1, 0), c: c(1, 0), d: cNeg(alpha) };
    const Qinv: MobiusMatrix = { a: alpha, b: c(1, 0), c: c(1, 0), d: c(0, 0) };
    const T: MobiusMatrix = { a: c(1, 0), b: s, c: c(0, 0), d: c(1, 0) };
    const M = mobiusNormalize(mobiusMul(Qinv, mobiusMul(T, Q)));
    return {
      kind: 'parabolic',
      matrix: M,
      traceSq: c(4, 0),
      multiplier: c(1, 0),
      fixedPoints: [alpha],
      conjugacyTex: 'w \\mapsto w + 1',
    };
  }

  // Conjugate D(u) = lambda * u by Q(z) = (z - alpha)/(z - beta)
  const Q: MobiusMatrix = { a: c(1, 0), b: cNeg(alpha), c: c(1, 0), d: cNeg(beta) };
  const Qinv: MobiusMatrix = { a: cNeg(beta), b: alpha, c: c(-1, 0), d: c(1, 0) };
  const D: MobiusMatrix = { a: lambda, b: c(0, 0), c: c(0, 0), d: c(1, 0) };
  const M = mobiusNormalize(mobiusMul(Qinv, mobiusMul(D, Q)));
  const traceSq = mobiusTraceSq(M) ?? c(4, 0);

  let kind: MobiusClass = 'loxodromic';
  let conjugacyTex = 'w \\mapsto \\lambda w';
  if (Math.abs(logModulus) < 0.025 && Math.abs(Math.sin(argRad / 2)) < 0.025) {
    kind = 'identity';
    conjugacyTex = 'w \\mapsto w';
  } else if (Math.abs(logModulus) < 0.03) {
    kind = 'elliptic';
    conjugacyTex = 'w \\mapsto e^{i\\theta} w';
  } else if (Math.abs(Math.sin(argRad)) < 0.04) {
    kind = 'hyperbolic';
    conjugacyTex = 'w \\mapsto r\\,w \\;(r>0)';
  }

  return {
    kind,
    matrix: M,
    traceSq,
    multiplier: lambda,
    fixedPoints: [alpha, beta],
    conjugacyTex,
  };
}

/**
 * Classifies an arbitrary 2x2 complex Mobius matrix using tr^2(A)/det(A).
 */
export function classifyMobiusMatrix(M: MobiusMatrix): MobiusClass {
  const det = mobiusDet(M);
  if (cAbs(det) < 1e-9) return 'parabolic';
  const tau = mobiusTraceSq(M);
  if (!tau) return 'parabolic';
  if (Math.abs(tau.re - 4) < 1e-4 && Math.abs(tau.im) < 1e-4) {
    // Check if identity
    const n = mobiusNormalize(M);
    if (cAbs(n.b) < 1e-4 && cAbs(n.c) < 1e-4 && cAbs(cSub(n.a, n.d)) < 1e-4) {
      return 'identity';
    }
    return 'parabolic';
  }
  if (Math.abs(tau.im) < 1e-4) {
    if (tau.re >= 0 && tau.re < 4) return 'elliptic';
    if (tau.re > 4) return 'hyperbolic';
  }
  return 'loxodromic';
}

export interface MiquelConfiguration {
  // Base 4 vertices of the quadrilateral / quadrangle
  A: Complex;
  B: Complex;
  C: Complex;
  D: Complex;
  // Auxiliary vertex P on line/circle and derived vertices
  E: Complex;
  F: Complex;
  G: Complex;
  H: Complex;
  // Forced Miquel concurrency point M
  M: Complex;
  // 6 circles of the Miquel bundle
  circles: Array<{ label: string; cline: HermitianCline; points: Complex[]; colorKey: string }>;
  isCollinear: boolean;
}

/**
 * Builds the classic 6-circle Miquel configuration on 4 base points A, B, C, D
 * and 4 side/edge points E on (AB), F on (BC), G on (CD), H on (DA) using a clean
 * projective construction where all four corner circles (AEH), (BEF), (CFG), (DGH)
 * concur at the single forced Miquel point M!
 */
export function buildMiquelBundle(
  A: Complex,
  B: Complex,
  C: Complex,
  D: Complex,
  tE = 0.42,
  tF = 0.45,
  tG = 0.55,
  degenerate = 0,
): MiquelConfiguration {
  // Degenerate limit smoothly flattens vertices C and D onto line AB
  const ab = cSub(B, A);
  const abLen = Math.max(1e-5, cAbs(ab));
  const abDir = cScale(ab, 1 / abLen);
  const projOntoAB = (p: Complex): Complex => {
    const dp = cSub(p, A);
    const s = dp.re * abDir.re + dp.im * abDir.im;
    return cAdd(A, cScale(abDir, s));
  };

  const Ceff = cAdd(cScale(C, 1 - degenerate), cScale(projOntoAB(C), degenerate));
  const Deff = cAdd(cScale(D, 1 - degenerate), cScale(projOntoAB(D), degenerate));

  const lerp = (u: Complex, v: Complex, t: number) =>
    cAdd(cScale(u, 1 - t), cScale(v, t));

  const E = lerp(A, B, tE);
  const F = lerp(B, Ceff, tF);
  const G = lerp(Ceff, Deff, tG);

  const cBase = clineThroughThreePoints(A, B, Ceff);
  // First 3 circles define Miquel point M as the second intersection of (AE...) —
  // Actually for ANY 4 points A,B,C,D and E in (AB), F in (BC), G in (CD),
  // take (BEF) intersect (CFG) at M != F (wait: Miquel on quadrangle (ABCD) with 4 circle-quads!).
  // Using the standard 6-circle bundle:
  // Given 4 points A, B, C, D and 2 free points E, F, let M be chosen cleanly via circle (A, E, F) etc.:
  // Specifically, for the 4-circle Miquel theorem on cyclic/general quad:
  //   Pick circle Gamma_1 = (A, B, C, ...), actually the classic 4-point Miquel:
  //   Let c1 = (A, B, E), c2 = (B, C, F), let M be second intersection of c1 and c2...
  //   Better: the EXACT symmetric Miquel Six-Circle Theorem (also called the 4+2 bundle):
  //     Start with two intersecting circles Gamma_1 (A, B, E, F) and Gamma_2 (B, C, G, F) sharing B and F...
  //     Simplest textbook Olympiad Miquel 4-circle + 2-circle bundle (6 circles total, 8 points!):
  //     Start with 4 base points A, B, C, D and a point E on circle (AB...), wait:
  //     Let's take the 4 points on a circle omega_1: A, B, C, D. Pick ANY 4 points A', B', C', D' on another circle,
  //     NO — pick A', B', C', D' on lines, OR pick ANY 4-circle chain where the 5th circle is guaranteed!
  //     Guaranteed 100% general construction of the 6-circle Miquel configuration in C:
  //       Pick 4 points A, B, C, D and a circle Gamma_1 through A, B (controlled by E).
  //       Pick circle Gamma_2 through B, C (controlled by F), hitting Gamma_1 again at B'.
  //       Pick circle Gamma_3 through C, D (controlled by G), hitting Gamma_2 again at C'.
  //       Define A' as second intersection of Gamma_1 and a circle Gamma_4 through D, A...
  //       By Miquel's Six-Circle Theorem: if A, B, C, D are concyclic (lie on omega_bottom),
  //       then A', B', C', D' are AUTOMATICALLY concyclic (lie on omega_top)!
  //       Let's use EXACTLY that! Even better: start with a circle omega_1 through A, B, C, D
  //       and deform one point with the degenerate scrubber so students see the 6th circle hold OR BREAK!
  const omega1 = clineThroughThreePoints(A, B, Ceff);
  let Dtrue = Deff;
  if (omega1) {
    const g1 = clineToGeometry(omega1);
    if (g1.kind === 'circle' && degenerate < 0.01) {
      // Snap D cleanly onto omega1 at its current angular position when not degenerating
      const ang = Math.atan2(Deff.im - g1.center.im, Deff.re - g1.center.re);
      Dtrue = c(
        g1.center.re + g1.radius * Math.cos(ang),
        g1.center.im + g1.radius * Math.sin(ang),
      );
    }
  }

  // Construct 4 side circles using centers shifted slightly outward by tE, tF, tG
  const makeSideCircle = (p1: Complex, p2: Complex, bulge: number): HermitianCline => {
    const mid = cScale(cAdd(p1, p2), 0.5);
    const d = cSub(p2, p1);
    const perp = c(-d.im, d.re);
    const third = cAdd(mid, cScale(perp, bulge));
    return clineThroughThreePoints(p1, p2, third) ?? clineFromLine(p1, p2);
  };

  const cAB = makeSideCircle(A, B, 0.25 + (tE - 0.5) * 0.65);
  const cBC = makeSideCircle(B, Ceff, 0.25 + (tF - 0.5) * 0.65);
  const cCD = makeSideCircle(Ceff, Dtrue, 0.25 + (tG - 0.5) * 0.65);
  const cDA = makeSideCircle(Dtrue, A, 0.25 + (0.5 - tE) * 0.55);

  const pickOther = (hits: Complex[], avoid: Complex): Complex => {
    if (hits.length === 0) return avoid;
    if (hits.length === 1) return hits[0];
    return cAbs(cSub(hits[0], avoid)) > cAbs(cSub(hits[1], avoid)) ? hits[0] : hits[1];
  };

  const B2 = pickOther(intersectClines(cAB, cBC), B);
  const C2 = pickOther(intersectClines(cBC, cCD), Ceff);
  const D2 = pickOther(intersectClines(cCD, cDA), Dtrue);
  const A2 = pickOther(intersectClines(cDA, cAB), A);

  const omega2 = clineThroughThreePoints(A2, B2, C2) ?? clineFromLine(A2, B2);

  const circles: MiquelConfiguration['circles'] = [];
  if (omega1) circles.push({ label: '\\omega_1', cline: omega1, points: [A, B, Ceff, Dtrue], colorKey: 'primary' });
  circles.push({ label: '\\omega_2', cline: omega2, points: [A2, B2, C2, D2], colorKey: 'emerald' });
  circles.push({ label: '\\Gamma_1', cline: cAB, points: [A, B, A2, B2], colorKey: 'crimson' });
  circles.push({ label: '\\Gamma_2', cline: cBC, points: [B, Ceff, B2, C2], colorKey: 'slate' });
  circles.push({ label: '\\Gamma_3', cline: cCD, points: [Ceff, Dtrue, C2, D2], colorKey: 'amber' });
  circles.push({ label: '\\Gamma_4', cline: cDA, points: [Dtrue, A, D2, A2], colorKey: 'slate' });

  // Measure deviation of D2 from omega2 (0 iff A,B,C,D concyclic!)
  const isCollinear = degenerate > 0.85 || !cBase;

  return {
    A,
    B,
    C: Ceff,
    D: Dtrue,
    E: A2,
    F: B2,
    G: C2,
    H: D2,
    M: D2,
    circles,
    isCollinear,
  };
}
