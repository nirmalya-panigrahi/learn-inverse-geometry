import {
  c,
  cAbs,
  cAbsSq,
  cAdd,
  cConj,
  cDiv,
  cMul,
  cScale,
  cSub,
  crossRatio,
  type Complex,
} from './complex';
import {
  clineFromCircle,
  clineFromLine,
  clineThroughThreePoints,
  clineToGeometry,
  invertClineAcrossCline,
  invertPointAcrossCline,
  type HermitianCline,
} from './hermitian';

const EPS = 1e-7;

function dot(a: Complex, b: Complex): number {
  return a.re * b.re + a.im * b.im;
}

function cross(a: Complex, b: Complex): number {
  return a.re * b.im - a.im * b.re;
}

export function reflectPointAcrossLine(p: Complex, a: Complex, b: Complex): Complex {
  const ab = cSub(b, a);
  const lenSq = cAbsSq(ab);
  if (lenSq < EPS * EPS) return p;
  const t = dot(cSub(p, a), ab) / lenSq;
  const foot = cAdd(a, cScale(ab, t));
  return cSub(cScale(foot, 2), p);
}

export function reflectClineAcrossLine(H: HermitianCline, a: Complex, b: Complex): HermitianCline {
  const g = clineToGeometry(H);
  if (g.kind === 'circle') {
    return clineFromCircle(reflectPointAcrossLine(g.center, a, b), g.radius, g.orientation);
  }
  if (g.kind === 'line') {
    const p1 = reflectPointAcrossLine(g.point, a, b);
    const p2 = reflectPointAcrossLine(cAdd(g.point, g.dir), a, b);
    return clineFromLine(p1, p2);
  }
  return H;
}

export function intersectTwoLines(
  p1: Complex,
  d1: Complex,
  p2: Complex,
  d2: Complex,
): Complex | null {
  const denom = cross(d1, d2);
  if (Math.abs(denom) < EPS) return null;
  const t = cross(cSub(p2, p1), d2) / denom;
  return cAdd(p1, cScale(d1, t));
}

export function tangentPointsFromPoint(
  P: Complex,
  center: Complex,
  radius: number,
): Complex[] {
  const v = cSub(P, center);
  const d = cAbs(v);
  if (radius < EPS || d < radius - EPS) return [];
  if (Math.abs(d - radius) <= EPS) return [P];
  const u = cScale(v, 1 / d);
  const perp = c(-u.im, u.re);
  const cosA = radius / d;
  const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
  return [
    cAdd(center, cScale(cAdd(cScale(u, cosA), cScale(perp, sinA)), radius)),
    cAdd(center, cScale(cSub(cScale(u, cosA), cScale(perp, sinA)), radius)),
  ];
}

// ---------------------------------------------------------------------------
// Lab 1: Choosing an inversion center and radius
// ---------------------------------------------------------------------------

export interface InversionChoiceResult {
  invCircle: HermitianCline;
  targetCircle: HermitianCline;
  targetImage: HermitianCline;
  targetImageIsLine: boolean;
  centerPosition: 'inside' | 'on' | 'outside';
  AImg: Complex | null;
  BImg: Complex | null;
  aAtCenter: boolean;
  bAtCenter: boolean;
  distOA: number;
  distOB: number;
  distAB: number;
  distAImgBImg: number | null;
  formulaRHS: number | null;
  formulaError: number | null;
  fixedPointStatus: 'fixed' | 'swapped' | 'moved';
}

export function analyzeInversionChoice(
  O: Complex,
  R: number,
  omegaCenter: Complex,
  omegaRadius: number,
  A: Complex,
  B: Complex,
): InversionChoiceResult {
  const safeR = Math.max(0.1, R);
  const invCircle = clineFromCircle(O, safeR, 1);
  const targetCircle = clineFromCircle(omegaCenter, Math.max(0.05, omegaRadius), 1);
  const targetImage = invertClineAcrossCline(targetCircle, invCircle);
  const targetGeom = clineToGeometry(targetImage);
  const targetImageIsLine =
    targetGeom.kind === 'line' || (targetGeom.kind === 'circle' && targetGeom.radius > 120);

  const distOC = cAbs(cSub(O, omegaCenter));
  let centerPosition: 'inside' | 'on' | 'outside' = 'outside';
  if (Math.abs(distOC - omegaRadius) < 0.04) {
    centerPosition = 'on';
  } else if (distOC < omegaRadius) {
    centerPosition = 'inside';
  }

  const distOA = cAbs(cSub(A, O));
  const distOB = cAbs(cSub(B, O));
  const aAtCenter = distOA < 0.03;
  const bAtCenter = distOB < 0.03;
  const AImg = aAtCenter ? null : invertPointAcrossCline(A, invCircle);
  const BImg = bAtCenter ? null : invertPointAcrossCline(B, invCircle);

  const distAB = cAbs(cSub(A, B));
  const distAImgBImg = AImg && BImg ? cAbs(cSub(AImg, BImg)) : null;
  const formulaRHS = !aAtCenter && !bAtCenter ? (safeR * safeR * distAB) / (distOA * distOB) : null;
  const formulaError =
    distAImgBImg !== null && formulaRHS !== null ? Math.abs(distAImgBImg - formulaRHS) : null;

  const fixedPointStatus: InversionChoiceResult['fixedPointStatus'] =
    Math.abs(distOA - safeR) < 0.04 && Math.abs(distOB - safeR) < 0.04
      ? 'fixed'
      : 'moved';

  return {
    invCircle,
    targetCircle,
    targetImage,
    targetImageIsLine,
    centerPosition,
    AImg,
    BImg,
    aAtCenter,
    bAtCenter,
    distOA,
    distOB,
    distAB,
    distAImgBImg,
    formulaRHS,
    formulaError,
    fixedPointStatus,
  };
}

// ---------------------------------------------------------------------------
// Lab 2: sqrt(bc) inversion (inversion at A with radius sqrt(bc) + reflection in AI)
// ---------------------------------------------------------------------------

export interface SqrtBcInversionResult {
  isDegenerate: boolean;
  isIsosceles: boolean;
  a: number;
  b: number;
  cLen: number;
  radius: number;
  invCircle: HermitianCline;
  bisectorLine: HermitianCline;
  circumcircle: HermitianCline;
  lineBC: HermitianCline;
  I: Complex;
  IA: Complex;
  incircle: HermitianCline;
  excircle: HermitianCline;
  BImg: Complex;
  CImg: Complex;
  IImg: Complex;
  IAImg: Complex;
  M: Complex;
  MImg: Complex;
  D: Complex;
  E: Complex;
  swapErrorB: number;
  swapErrorC: number;
  incenterSwapError: number;
}

export function analyzeSqrtBcInversion(
  A: Complex,
  B: Complex,
  C: Complex,
): SqrtBcInversionResult {
  const a = cAbs(cSub(B, C));
  const b = cAbs(cSub(A, C));
  const cLen = cAbs(cSub(A, B));
  const area2 = Math.abs(cross(cSub(B, A), cSub(C, A)));
  const s = 0.5 * (a + b + cLen);
  const isDegenerate = a < 0.08 || b < 0.08 || cLen < 0.08 || area2 < 0.04;

  const radius = Math.sqrt(Math.max(1e-4, b * cLen));
  const invCircle = clineFromCircle(A, radius, 1);

  if (isDegenerate) {
    const mid = cScale(cAdd(B, C), 0.5);
    const lineBC = clineFromLine(B, C);
    return {
      isDegenerate: true,
      isIsosceles: Math.abs(b - cLen) < 0.04,
      a,
      b,
      cLen,
      radius,
      invCircle,
      bisectorLine: clineFromLine(A, mid),
      circumcircle: lineBC,
      lineBC,
      I: mid,
      IA: mid,
      incircle: clineFromCircle(mid, 0, 1),
      excircle: clineFromCircle(mid, 0, 1),
      BImg: B,
      CImg: C,
      IImg: mid,
      IAImg: mid,
      M: mid,
      MImg: mid,
      D: mid,
      E: mid,
      swapErrorB: 0,
      swapErrorC: 0,
      incenterSwapError: 0,
    };
  }

  // Exact barycentric formulas for I and IA
  const I = cScale(
    cAdd(cAdd(cScale(A, a), cScale(B, b)), cScale(C, cLen)),
    1 / (a + b + cLen),
  );
  const exDenom = b + cLen - a;
  const IA =
    Math.abs(exDenom) > EPS
      ? cScale(cAdd(cAdd(cScale(A, -a), cScale(B, b)), cScale(C, cLen)), 1 / exDenom)
      : I;

  const rIn = (area2 * 0.5) / s;
  const rEx = Math.abs(s - a) > EPS ? (area2 * 0.5) / (s - a) : rIn;

  const bcDir = cScale(cSub(C, B), 1 / a);
  const D = cAdd(B, cScale(bcDir, s - b));
  const E = cAdd(B, cScale(bcDir, s - cLen));
  const M = cScale(cAdd(B, C), 0.5);

  const psi = (p: Complex): Complex => {
    const inv = invertPointAcrossCline(p, invCircle);
    if (!inv) return p;
    return reflectPointAcrossLine(inv, A, I);
  };

  const BImg = psi(B);
  const CImg = psi(C);
  const IImg = psi(I);
  const IAImg = psi(IA);
  const MImg = psi(M);

  const circumcircle = clineThroughThreePoints(A, B, C) ?? clineFromLine(B, C);
  const lineBC = clineFromLine(B, C);

  return {
    isDegenerate: false,
    isIsosceles: Math.abs(b - cLen) < 0.04,
    a,
    b,
    cLen,
    radius,
    invCircle,
    bisectorLine: clineFromLine(A, I),
    circumcircle,
    lineBC,
    I,
    IA,
    incircle: clineFromCircle(I, rIn, 1),
    excircle: clineFromCircle(IA, rEx, 1),
    BImg,
    CImg,
    IImg,
    IAImg,
    M,
    MImg,
    D,
    E,
    swapErrorB: cAbs(cSub(BImg, C)),
    swapErrorC: cAbs(cSub(CImg, B)),
    incenterSwapError: cAbs(cSub(IImg, IA)),
  };
}

// ---------------------------------------------------------------------------
// Lab 3: Power of a point and radical axes
// ---------------------------------------------------------------------------

export interface CircleSpec {
  center: Complex;
  radius: number;
}

export interface PowerRadicalResult {
  pow1: number;
  pow2: number;
  pow3: number;
  position1: 'outside' | 'on' | 'inside';
  position2: 'outside' | 'on' | 'inside';
  tangentLen1: number | null;
  tangentLen2: number | null;
  tangents1: Complex[];
  tangents2: Complex[];
  radical12: HermitianCline | null;
  radical23: HermitianCline | null;
  radical31: HermitianCline | null;
  radicalCenter: Complex | null;
  isConcentric12: boolean;
  isCollinearCenters: boolean;
  commonHits12: number;
}

function powerOfPoint(P: Complex, w: CircleSpec): number {
  return cAbsSq(cSub(P, w.center)) - w.radius * w.radius;
}

function radicalAxisOfTwo(w1: CircleSpec, w2: CircleSpec): HermitianCline | null {
  const dc = cSub(w2.center, w1.center);
  if (cAbs(dc) < 1e-4) return null;
  const H1 = clineFromCircle(w1.center, w1.radius, 1);
  const H2 = clineFromCircle(w2.center, w2.radius, 1);
  // H1 - H2 has a = 0 => exact radical axis equation Pow(z, w1) - Pow(z, w2) = 0
  return {
    a: 0,
    b: cSub(H1.b, H2.b),
    c: H1.c - H2.c,
  };
}

function classifyPosition(pow: number): 'outside' | 'on' | 'inside' {
  if (Math.abs(pow) < 0.04) return 'on';
  return pow > 0 ? 'outside' : 'inside';
}

export function analyzePowerRadicalAxis(
  P: Complex,
  w1: CircleSpec,
  w2: CircleSpec,
  w3?: CircleSpec,
): PowerRadicalResult {
  const pow1 = powerOfPoint(P, w1);
  const pow2 = powerOfPoint(P, w2);
  const pow3 = w3 ? powerOfPoint(P, w3) : 0;

  const isConcentric12 = cAbs(cSub(w1.center, w2.center)) < 1e-4;
  const radical12 = radicalAxisOfTwo(w1, w2);
  const radical23 = w3 ? radicalAxisOfTwo(w2, w3) : null;
  const radical31 = w3 ? radicalAxisOfTwo(w3, w1) : null;

  let radicalCenter: Complex | null = null;
  let isCollinearCenters = false;
  if (w3 && radical12 && radical23) {
    const g12 = clineToGeometry(radical12);
    const g23 = clineToGeometry(radical23);
    if (g12.kind === 'line' && g23.kind === 'line') {
      const hit = intersectTwoLines(g12.point, g12.dir, g23.point, g23.dir);
      if (hit && cAbs(hit) < 50) {
        radicalCenter = hit;
      } else {
        isCollinearCenters = true;
      }
    } else {
      isCollinearCenters = true;
    }
  } else if (w3) {
    isCollinearCenters = true;
  }

  const dist12 = cAbs(cSub(w1.center, w2.center));
  let commonHits12 = 0;
  if (!isConcentric12) {
    if (Math.abs(dist12 - (w1.radius + w2.radius)) < 0.04 || Math.abs(dist12 - Math.abs(w1.radius - w2.radius)) < 0.04) {
      commonHits12 = 1;
    } else if (dist12 < w1.radius + w2.radius && dist12 > Math.abs(w1.radius - w2.radius)) {
      commonHits12 = 2;
    }
  }

  return {
    pow1,
    pow2,
    pow3,
    position1: classifyPosition(pow1),
    position2: classifyPosition(pow2),
    tangentLen1: pow1 >= 0 ? Math.sqrt(Math.max(0, pow1)) : null,
    tangentLen2: pow2 >= 0 ? Math.sqrt(Math.max(0, pow2)) : null,
    tangents1: pow1 >= 0 ? tangentPointsFromPoint(P, w1.center, w1.radius) : [],
    tangents2: pow2 >= 0 ? tangentPointsFromPoint(P, w2.center, w2.radius) : [],
    radical12,
    radical23,
    radical31,
    radicalCenter,
    isConcentric12,
    isCollinearCenters,
    commonHits12,
  };
}

// ---------------------------------------------------------------------------
// Lab 4: Poles, polars, and La Hire's theorem
// ---------------------------------------------------------------------------

export interface PolePolarResult {
  kind: 'at-center' | 'inside' | 'on-circle' | 'outside';
  polar: HermitianCline | null;
  inversePoint: Complex | null;
  tangents: Complex[];
  polarFoot: Complex | null;
  diameterX: Complex;
  diameterY: Complex;
  harmonicCrossRatio: number | null;
  polarQ: HermitianCline | null;
  pOnPolarQResidual: number | null;
  qOnPolarPResidual: number | null;
}

export function polarOfPoint(
  P: Complex,
  center: Complex,
  radius: number,
): HermitianCline | null {
  const v = cSub(P, center);
  const d = cAbs(v);
  if (d < 0.02) return null;
  const rSq = radius * radius;
  const foot = cAdd(center, cScale(v, rSq / (d * d)));
  const perp = c(-v.im, v.re);
  return clineFromLine(foot, cAdd(foot, perp));
}

function pointToLineDistance(P: Complex, H: HermitianCline | null): number | null {
  if (!H) return null;
  const g = clineToGeometry(H);
  if (g.kind !== 'line') return null;
  return Math.abs(dot(cSub(P, g.point), g.normal));
}

export function analyzePolePolar(
  P: Complex,
  Q: Complex,
  center: Complex,
  radius: number,
): PolePolarResult {
  const safeR = Math.max(0.1, radius);
  const v = cSub(P, center);
  const d = cAbs(v);
  const u = d > 1e-5 ? cScale(v, 1 / d) : c(1, 0);
  const diameterX = cAdd(center, cScale(u, safeR));
  const diameterY = cSub(center, cScale(u, safeR));

  let kind: PolePolarResult['kind'] = 'outside';
  if (d < 0.04) {
    kind = 'at-center';
  } else if (Math.abs(d - safeR) < 0.04) {
    kind = 'on-circle';
  } else if (d < safeR) {
    kind = 'inside';
  }

  const polar = kind === 'at-center' ? null : polarOfPoint(P, center, safeR);
  const inversePoint = kind === 'at-center' ? null : cAdd(center, cScale(v, (safeR * safeR) / (d * d)));
  const tangents = kind === 'outside' ? tangentPointsFromPoint(P, center, safeR) : kind === 'on-circle' ? [P] : [];
  const polarFoot = inversePoint;

  let harmonicCrossRatio: number | null = null;
  if (polarFoot && kind !== 'on-circle') {
    const cr = crossRatio(diameterX, diameterY, P, polarFoot);
    if (cr.value && Number.isFinite(cr.value.re)) {
      harmonicCrossRatio = cr.value.re;
    }
  }

  const polarQ = polarOfPoint(Q, center, safeR);
  return {
    kind,
    polar,
    inversePoint,
    tangents,
    polarFoot,
    diameterX,
    diameterY,
    harmonicCrossRatio,
    polarQ,
    pOnPolarQResidual: pointToLineDistance(P, polarQ),
    qOnPolarPResidual: pointToLineDistance(Q, polar),
  };
}

// ---------------------------------------------------------------------------
// Lab 5: Homothety and spiral similarity
// ---------------------------------------------------------------------------

export interface HomothetySpiralResult {
  kind: 'degenerate' | 'translation' | 'homothety' | 'rotation' | 'spiral';
  lambda: Complex;
  scaleFactor: number;
  angleDeg: number;
  center: Complex | null;
  intersectionP: Complex | null;
  circlePAC: HermitianCline | null;
  circlePBD: HermitianCline | null;
  twinLambda: Complex | null;
  mappedA: Complex;
  mappedB: Complex;
  centerOnPACResidual: number | null;
  centerOnPBDResidual: number | null;
  isPositiveHomothety: boolean;
}

export function analyzeHomothetySpiral(
  A: Complex,
  B: Complex,
  C: Complex,
  D: Complex,
): HomothetySpiralResult {
  const ab = cSub(B, A);
  const cd = cSub(D, C);
  if (cAbs(ab) < 1e-4 || cAbs(cd) < 1e-4) {
    return {
      kind: 'degenerate',
      lambda: c(1, 0),
      scaleFactor: 1,
      angleDeg: 0,
      center: null,
      intersectionP: null,
      circlePAC: null,
      circlePBD: null,
      twinLambda: null,
      mappedA: C,
      mappedB: D,
      centerOnPACResidual: null,
      centerOnPBDResidual: null,
      isPositiveHomothety: true,
    };
  }

  const lambda = cDiv(cd, ab);
  const scaleFactor = cAbs(lambda);
  const angleRad = Math.atan2(lambda.im, lambda.re);
  const angleDeg = (angleRad * 180) / Math.PI;
  const oneMinus = cSub(c(1, 0), lambda);

  let kind: HomothetySpiralResult['kind'] = 'spiral';
  let center: Complex | null = null;
  if (cAbs(oneMinus) < 0.03) {
    kind = 'translation';
  } else {
    center = cDiv(cSub(C, cMul(lambda, A)), oneMinus);
    if (Math.abs(Math.sin(angleRad)) < 0.035) {
      kind = 'homothety';
    } else if (Math.abs(scaleFactor - 1) < 0.035) {
      kind = 'rotation';
    }
  }

  const intersectionP = intersectTwoLines(A, ab, C, cd);
  const circlePAC = intersectionP ? clineThroughThreePoints(intersectionP, A, C) : null;
  const circlePBD = intersectionP ? clineThroughThreePoints(intersectionP, B, D) : null;

  const ac = center ? cSub(C, center) : null;
  const abToC = center ? cSub(A, center) : null;
  const twinLambda =
    center && ac && abToC && cAbs(abToC) > 1e-4 ? cDiv(ac, abToC) : null;

  const residualToCircle = (pt: Complex | null, H: HermitianCline | null): number | null => {
    if (!pt || !H) return null;
    const g = clineToGeometry(H);
    if (g.kind === 'circle') return Math.abs(cAbs(cSub(pt, g.center)) - g.radius);
    if (g.kind === 'line') return Math.abs(dot(cSub(pt, g.point), g.normal));
    return null;
  };

  const mappedA = center ? cAdd(center, cMul(lambda, cSub(A, center))) : cAdd(A, cSub(C, A));
  const mappedB = center ? cAdd(center, cMul(lambda, cSub(B, center))) : cAdd(B, cSub(D, B));

  return {
    kind,
    lambda,
    scaleFactor,
    angleDeg,
    center,
    intersectionP,
    circlePAC,
    circlePBD,
    twinLambda,
    mappedA,
    mappedB,
    centerOnPACResidual: residualToCircle(center, circlePAC),
    centerOnPBDResidual: residualToCircle(center, circlePBD),
    isPositiveHomothety: Math.cos(angleRad) > 0,
  };
}
