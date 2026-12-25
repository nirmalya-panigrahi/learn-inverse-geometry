import { describe, expect, it } from 'vitest';
import {
  c,
  cAbs,
  cDiv,
  cSub,
  crossRatio,
  mobiusApply,
  mobiusTraceSq,
  solveForZ4FromCrossRatio,
  type MobiusMatrix,
} from './complex';
import {
  applyMobiusToCline,
  clineEvaluate,
  clineFromCircle,
  clineFromLine,
  clineIntersectionAngle,
  clineThroughThreePoints,
  clineToGeometry,
  hermitianDet,
  hermitianSignature,
  intersectClines,
  invertClineAcrossCline,
  invertPointAcrossCline,
} from './hermitian';
import {
  applyPoleTiltToCline,
  clineToSpherePlane,
  sampleClineOnSphere,
  stereographicLift,
  stereographicProject,
} from './sphere';
import {
  analyzeCoaxalPencil,
  buildMiquelBundle,
  buildMobiusFromFixedPoints,
  buildSteinerChain,
  classifyMobiusMatrix,
  steinerExactInnerRadius,
} from './theorems';

describe('Complex projective line & cross-ratio algebra', () => {
  it('Blue Pill: cross-ratio of 4 concyclic points on unit circle is real', () => {
    const cr = crossRatio(c(1, 0), c(0, 1), c(-1, 0), c(0, -1));
    expect(cr.degenerate).toBe(false);
    expect(cr.isReal).toBe(true);
    expect(cr.value?.re).toBeCloseTo(2, 5);
    expect(cr.value?.im).toBeCloseTo(0, 5);
  });

  it('Blue Pill: preserves cross-ratio under holomorphic Mobius maps', () => {
    const z1 = c(1.2, 0.3);
    const z2 = c(-0.4, 1.1);
    const z3 = c(0.2, -0.9);
    const z4 = c(0.8, 1.4);
    const M: MobiusMatrix = { a: c(2, 1), b: c(-1, 0.5), c: c(0.3, -0.4), d: c(1.5, 0.2) };
    const before = crossRatio(z1, z2, z3, z4).value!;
    const after = crossRatio(
      mobiusApply(M, z1),
      mobiusApply(M, z2),
      mobiusApply(M, z3),
      mobiusApply(M, z4),
    ).value!;
    expect(cAbs(cSub(before, after))).toBeLessThan(1e-6);
  });

  it('Blue Pill: solves harmonic conjugate lambda = -1 accurately', () => {
    const z1 = c(-1, 0);
    const z2 = c(1, 0);
    const z3 = c(0, 0);
    const z4 = solveForZ4FromCrossRatio(z1, z2, z3, c(-1, 0));
    expect(z4).toBeNull(); // harmonic conjugate of 0 w.r.t. (-1, 1) is infinity!
    const cr = crossRatio(z1, z2, z3, z4);
    expect(cr.isReal).toBe(true);
    expect(cr.value?.re).toBeCloseTo(-1, 5);
  });

  it('Red Pill: handles division by zero gracefully without NaN crash', () => {
    const q = cDiv(c(1, 2), c(0, 0));
    expect(Number.isFinite(q.re)).toBe(false);
  });

  it('Red Pill: flags coincident points as degenerate loss of rank', () => {
    const cr = crossRatio(c(1, 0), c(1, 0), c(-1, 0), c(0, 1));
    expect(cr.degenerate).toBe(true);
    expect(cr.degenerateReason).toMatch(/coincide/i);
  });

  it('Red Pill: handles triple coincidence without throwing', () => {
    const cr = crossRatio(c(0, 0), c(0, 0), c(0, 0), c(1, 0));
    expect(cr.degenerate).toBe(true);
    expect(cr.value).toBeNull();
  });
});

describe('Hermitian 2x2 cline algebra & polarity inversion', () => {
  it('Blue Pill: recognizes unit circle and imaginary axis as orthogonal', () => {
    const unit = clineFromCircle(c(0, 0), 1);
    const imAxis = clineFromLine(c(0, -1), c(0, 1));
    const angle = clineIntersectionAngle(unit, imAxis);
    expect(angle.status).toBe('intersect');
    expect(angle.degrees).toBeCloseTo(90, 4);
    expect(hermitianSignature(unit)).toBe('(+, -)');
    expect(hermitianSignature(imAxis)).toBe('(+, -)');
  });

  it('Blue Pill: unified polarity inversion sends circle center to infinity and fixes rim', () => {
    const circ = clineFromCircle(c(0.5, -0.2), 1.4);
    expect(invertPointAcrossCline(c(0.5, -0.2), circ)).toBeNull();
    const rim = c(0.5 + 1.4, -0.2);
    const invRim = invertPointAcrossCline(rim, circ)!;
    expect(cAbs(cSub(invRim, rim))).toBeLessThan(1e-7);
    // Double inversion is the identity
    const p = c(0.9, 0.4);
    const p2 = invertPointAcrossCline(invertPointAcrossCline(p, circ), circ)!;
    expect(cAbs(cSub(p, p2))).toBeLessThan(1e-7);
  });

  it('Blue Pill: circle inversion maps circle through center to a Euclidean line', () => {
    const ref = clineFromCircle(c(0, 0), 1);
    const thruOrigin = clineFromCircle(c(1, 0), 1); // passes through origin
    const img = invertClineAcrossCline(thruOrigin, ref);
    const geom = clineToGeometry(img);
    expect(geom.kind).toBe('line');
  });

  it('Blue Pill: Mobius action preserves intersection angle magnitude', () => {
    const H1 = clineFromCircle(c(-0.5, 0), 1);
    const H2 = clineFromCircle(c(0.5, 0), 1);
    const M: MobiusMatrix = { a: c(1, 1), b: c(0.4, -0.2), c: c(-0.2, 0.5), d: c(1, -0.3) };
    const a1 = clineIntersectionAngle(H1, H2).degrees;
    const a2 = clineIntersectionAngle(applyMobiusToCline(M, H1), applyMobiusToCline(M, H2)).degrees;
    expect(a2).toBeCloseTo(a1, 3);
  });

  it('Red Pill: clineThroughThreePoints degenerates to line for collinear or infinite point', () => {
    const lineA = clineThroughThreePoints(c(-1, 0), c(0, 0), c(1, 0))!;
    expect(clineToGeometry(lineA).kind).toBe('line');
    const lineB = clineThroughThreePoints(c(-1, 0), c(0, 2), null)!;
    expect(clineToGeometry(lineB).kind).toBe('line');
  });

  it('Red Pill: detects point-circle det = 0 signature', () => {
    const pt = clineFromCircle(c(1, 2), 0);
    expect(Math.abs(hermitianDet(pt))).toBeLessThan(1e-9);
    expect(hermitianSignature(pt)).toBe('(+, 0)');
  });
});

describe('Stereographic projection & R^3 sphere plane duality', () => {
  it('Blue Pill: stereographic lift and project are exact inverses', () => {
    const z = c(1.3, -0.8);
    const v = stereographicLift(z);
    expect(Math.hypot(v.x, v.y, v.z)).toBeCloseTo(1, 7);
    const back = stereographicProject(v)!;
    expect(cAbs(cSub(back, z))).toBeLessThan(1e-7);
    expect(stereographicProject(stereographicLift(null))).toBeNull();
  });

  it('Blue Pill: every point on a cline lifts onto its R^3 cutting plane', () => {
    const H = clineFromCircle(c(0.4, -0.3), 1.2);
    const { normal, d } = clineToSpherePlane(H);
    const p = stereographicLift(c(0.4 + 1.2, -0.3));
    expect(normal.x * p.x + normal.y * p.y + normal.z * p.z + d).toBeCloseTo(0, 6);
    expect(sampleClineOnSphere(H, 48).length).toBe(49);
  });

  it('Blue Pill: pole tilt maps unit circle smoothly to a line when rotated 90 degrees', () => {
    const unit = clineFromCircle(c(0, 0), 1);
    const tilted = applyPoleTiltToCline(unit, Math.PI / 2);
    expect(clineToGeometry(tilted).kind).toBe('line');
  });
});

describe('Theorem engines: pencils, Steiner, Mobius, Miquel', () => {
  it('Blue Pill: classifies intersecting, tangent, and non-intersecting coaxal pencils', () => {
    const c1 = clineFromCircle(c(-0.8, 0), 1);
    const pInt = analyzeCoaxalPencil(c1, clineFromCircle(c(0.4, 0), 1));
    expect(pInt.type).toBe('intersecting');
    expect(pInt.basePoints.length).toBe(2);

    const pTan = analyzeCoaxalPencil(c1, clineFromCircle(c(1.2, 0), 1));
    expect(pTan.type).toBe('tangent');

    const pDis = analyzeCoaxalPencil(c1, clineFromCircle(c(2.1, 0), 0.7));
    expect(pDis.type).toBe('non-intersecting');
    expect(pDis.limitingPoints.length).toBe(2);
  });

  it('Blue Pill: Steiner exact ratio closes a 6-circle chain for any phase', () => {
    const rIn = steinerExactInnerRadius(6, 1);
    expect(rIn).toBeCloseTo(1 / 3, 6);
    const chain0 = buildSteinerChain(1, rIn, c(0, 0), 6, 0, 1);
    const chain1 = buildSteinerChain(1, rIn, c(0, 0), 6, 0.7, 1);
    expect(chain0.isClosed).toBe(true);
    expect(chain1.isClosed).toBe(true);
    expect(chain0.chain.length).toBe(6);
  });

  it('Blue Pill: classifies Mobius canonical forms accurately via tr^2/det', () => {
    const ell = buildMobiusFromFixedPoints(c(-1, 0), c(1, 0), 0, Math.PI / 3);
    expect(ell.kind).toBe('elliptic');
    expect(classifyMobiusMatrix(ell.matrix)).toBe('elliptic');

    const hyp = buildMobiusFromFixedPoints(c(-1, 0), c(1, 0), 0.6, 0);
    expect(hyp.kind).toBe('hyperbolic');

    const lox = buildMobiusFromFixedPoints(c(-1, 0), c(1, 0), 0.4, 0.5);
    expect(lox.kind).toBe('loxodromic');

    const par = buildMobiusFromFixedPoints(c(0, 0), c(0.01, 0), 0.4, 0.5);
    expect(par.kind).toBe('parabolic');
    expect(mobiusTraceSq(par.matrix)?.re).toBeCloseTo(4, 3);
  });

  it('Blue Pill: Miquel six-circle theorem holds when base quad is concyclic', () => {
    const onUnit = (deg: number) => c(Math.cos((deg * Math.PI) / 180) * 1.4, Math.sin((deg * Math.PI) / 180) * 1.4);
    const bundle = buildMiquelBundle(
      onUnit(170),
      onUnit(105),
      onUnit(25),
      onUnit(-65),
      0.45,
      0.5,
      0.55,
      0,
    );
    const omega2 = bundle.circles.find((cc) => cc.label === '\\omega_2')!.cline;
    expect(Math.abs(clineEvaluate(omega2, bundle.H))).toBeLessThan(1e-5);
  });

  it('Red Pill: breaking concyclicity in Miquel bundle breaks omega2 incidence safely', () => {
    const onUnit = (deg: number) => c(Math.cos((deg * Math.PI) / 180) * 1.4, Math.sin((deg * Math.PI) / 180) * 1.4);
    const broken = buildMiquelBundle(
      onUnit(170),
      onUnit(105),
      onUnit(25),
      onUnit(-65),
      0.45,
      0.5,
      0.55,
      1,
    );
    const omega2 = broken.circles.find((cc) => cc.label === '\\omega_2')!.cline;
    expect(Math.abs(clineEvaluate(omega2, broken.H))).toBeGreaterThan(0.1);
    expect(intersectClines(broken.circles[0].cline, broken.circles[1].cline)).toBeDefined();

    const collinear = buildMiquelBundle(c(-1.5, 0), c(-0.4, 0), c(0.8, 0), c(1.6, 0), 0.45, 0.5, 0.55, 0);
    expect(collinear.isCollinear).toBe(true);
  });
});
