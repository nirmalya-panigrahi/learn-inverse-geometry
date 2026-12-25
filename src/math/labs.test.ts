import { describe, expect, it } from 'vitest';
import { c, cAbs, cSub } from './complex';
import { clineEvaluate, clineToGeometry } from './hermitian';
import {
  analyzeHomothetySpiral,
  analyzeInversionChoice,
  analyzePolePolar,
  analyzePowerRadicalAxis,
  analyzeSqrtBcInversion,
} from './labs';

describe('Guided Lab 1: Inversion choice and distance formula', () => {
  it('Blue Pill: verifies distance scaling formula and circle->line when O is on omega', () => {
    const res = analyzeInversionChoice(c(0, 0), 1.5, c(1, 0), 1, c(1.2, 0.8), c(-0.6, 1.4));
    expect(res.centerPosition).toBe('on');
    expect(res.targetImageIsLine).toBe(true);
    expect(res.formulaError).not.toBeNull();
    expect(res.formulaError!).toBeLessThan(1e-6);
  });

  it('Red Pill: handles A = O cleanly without NaN and flags fixed points on inversion circle', () => {
    const atCenter = analyzeInversionChoice(c(0.5, -0.3), 1.2, c(2, 0), 0.7, c(0.5, -0.3), c(1.5, 0.5));
    expect(atCenter.aAtCenter).toBe(true);
    expect(atCenter.AImg).toBeNull();
    expect(atCenter.formulaRHS).toBeNull();

    const fixed = analyzeInversionChoice(c(0, 0), 1.0, c(2, 0), 0.5, c(1, 0), c(0, 1));
    expect(fixed.fixedPointStatus).toBe('fixed');
    expect(cAbs(cSub(fixed.AImg!, c(1, 0)))).toBeLessThan(1e-6);
  });
});

describe('Guided Lab 2: sqrt(bc) inversion', () => {
  it('Blue Pill: swaps B <-> C, I <-> IA, and sends line BC onto circumcircle (ABC)', () => {
    const A = c(-0.2, 1.8);
    const B = c(-1.6, -0.9);
    const C = c(1.8, -0.9);
    const res = analyzeSqrtBcInversion(A, B, C);
    expect(res.isDegenerate).toBe(false);
    expect(res.swapErrorB).toBeLessThan(1e-6);
    expect(res.swapErrorC).toBeLessThan(1e-6);
    expect(res.incenterSwapError).toBeLessThan(1e-6);
    // M on BC maps onto circumcircle (ABC)
    expect(Math.abs(clineEvaluate(res.circumcircle, res.MImg))).toBeLessThan(1e-5);
  });

  it('Red Pill: flags isosceles b = c and handles collinear triangle safely', () => {
    const iso = analyzeSqrtBcInversion(c(0, 1.8), c(-1.4, -0.8), c(1.4, -0.8));
    expect(iso.isIsosceles).toBe(true);
    expect(iso.swapErrorB).toBeLessThan(1e-6);

    const col = analyzeSqrtBcInversion(c(-1, 0), c(0, 0), c(1.5, 0));
    expect(col.isDegenerate).toBe(true);
    expect(Number.isFinite(col.radius)).toBe(true);
  });
});

describe('Guided Lab 3: Power of a point and radical axes', () => {
  it('Blue Pill: computes exact radical axis, tangent length, and radical center of 3 circles', () => {
    const w1 = { center: c(-1, 0), radius: 1 };
    const w2 = { center: c(1, 0), radius: 1 };
    const w3 = { center: c(0, 1.6), radius: 0.9 };
    const res = analyzePowerRadicalAxis(c(0, 2), w1, w2, w3);
    expect(res.pow1).toBeCloseTo(res.pow2, 6);
    expect(res.tangentLen1!).toBeCloseTo(Math.sqrt(res.pow1), 6);
    expect(res.radicalCenter).not.toBeNull();
    const K = res.radicalCenter!;
    const check = analyzePowerRadicalAxis(K, w1, w2, w3);
    expect(check.pow1).toBeCloseTo(check.pow2, 5);
    expect(check.pow2).toBeCloseTo(check.pow3, 5);
  });

  it('Red Pill: handles concentric pair and collinear centers cleanly', () => {
    const w1 = { center: c(0, 0), radius: 1 };
    const w2 = { center: c(0, 0), radius: 2 };
    const con = analyzePowerRadicalAxis(c(1, 1), w1, w2);
    expect(con.isConcentric12).toBe(true);
    expect(con.radical12).toBeNull();

    const col = analyzePowerRadicalAxis(
      c(0, 1),
      { center: c(-1.5, 0), radius: 0.8 },
      { center: c(0, 0), radius: 1.0 },
      { center: c(1.5, 0), radius: 0.7 },
    );
    expect(col.isCollinearCenters).toBe(true);
    expect(col.radicalCenter).toBeNull();
  });
});

describe('Guided Lab 4: Poles, polars, and La Hire', () => {
  it('Blue Pill: gives tangent polar on circle, harmonic cross-ratio -1, and La Hire reciprocity', () => {
    const onCircle = analyzePolePolar(c(1, 0), c(2, 1), c(0, 0), 1);
    expect(onCircle.kind).toBe('on-circle');
    expect(onCircle.tangents.length).toBe(1);
    expect(onCircle.polar).not.toBeNull();

    const out = analyzePolePolar(c(2.4, 0.5), c(-0.7, 1.8), c(0, 0), 1);
    expect(out.kind).toBe('outside');
    expect(out.tangents.length).toBe(2);
    expect(out.harmonicCrossRatio!).toBeCloseTo(-1, 5);

    // Put Q on polar of P and verify P lies on polar of Q
    const g = clineToGeometry(out.polar!);
    expect(g.kind).toBe('line');
    if (g.kind === 'line') {
      const QonP = c(g.point.re + g.dir.re * 0.7, g.point.im + g.dir.im * 0.7);
      const laHire = analyzePolePolar(c(2.4, 0.5), QonP, c(0, 0), 1);
      expect(laHire.qOnPolarPResidual!).toBeLessThan(1e-6);
      expect(laHire.pOnPolarQResidual!).toBeLessThan(1e-6);
    }
  });

  it('Red Pill: polar of center is line at infinity', () => {
    const atCenter = analyzePolePolar(c(0.2, -0.3), c(1.5, 0), c(0.2, -0.3), 1.1);
    expect(atCenter.kind).toBe('at-center');
    expect(atCenter.polar).toBeNull();
    expect(atCenter.harmonicCrossRatio).toBeNull();
  });
});

describe('Guided Lab 5: Homothety and spiral similarity', () => {
  it('Blue Pill: finds exact spiral center on (PAC) and (PBD) and twin similarity', () => {
    const A = c(-1.5, 0.2);
    const B = c(-0.5, 1.1);
    const C = c(0.6, 0.9);
    const D = c(1.8, -0.2);
    const res = analyzeHomothetySpiral(A, B, C, D);
    expect(res.kind).toBe('spiral');
    expect(res.center).not.toBeNull();
    expect(cAbs(cSub(res.mappedA, C))).toBeLessThan(1e-6);
    expect(cAbs(cSub(res.mappedB, D))).toBeLessThan(1e-6);
    expect(res.centerOnPACResidual!).toBeLessThan(1e-5);
    expect(res.centerOnPBDResidual!).toBeLessThan(1e-5);
    expect(res.twinLambda).not.toBeNull();
  });

  it('Red Pill: classifies homothety, pure rotation, translation, and degenerate segments', () => {
    const hom = analyzeHomothetySpiral(c(-1, 0), c(0, 0.5), c(-2, 0), c(0, 1));
    expect(hom.kind).toBe('homothety');
    expect(hom.scaleFactor).toBeCloseTo(2, 5);

    const rot = analyzeHomothetySpiral(c(1, 0), c(2, 0), c(0, 1), c(0, 2));
    expect(rot.kind).toBe('rotation');
    expect(rot.angleDeg).toBeCloseTo(90, 4);

    const tr = analyzeHomothetySpiral(c(-1, 0), c(0, 1), c(1, 0), c(2, 1));
    expect(tr.kind).toBe('translation');
    expect(tr.center).toBeNull();

    const deg = analyzeHomothetySpiral(c(0, 0), c(0, 0), c(1, 0), c(2, 0));
    expect(deg.kind).toBe('degenerate');
  });
});
