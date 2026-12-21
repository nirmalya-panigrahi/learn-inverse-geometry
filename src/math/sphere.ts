import { c, cAbsSq, type Complex } from './complex';
import { clineNormalize, clineToGeometry, type HermitianCline } from './hermitian';

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export function v3Dot(u: Vec3, v: Vec3): number {
  return u.x * v.x + u.y * v.y + u.z * v.z;
}

export function v3Norm(u: Vec3): number {
  return Math.hypot(u.x, u.y, u.z);
}

export function v3Normalize(u: Vec3): Vec3 {
  const n = v3Norm(u);
  if (n < 1e-12) return { x: 0, y: 0, z: 1 };
  return { x: u.x / n, y: u.y / n, z: u.z / n };
}

export function v3Cross(u: Vec3, v: Vec3): Vec3 {
  return {
    x: u.y * v.z - u.z * v.y,
    y: u.z * v.x - u.x * v.z,
    z: u.x * v.y - u.y * v.x,
  };
}

export function v3Add(u: Vec3, v: Vec3): Vec3 {
  return { x: u.x + v.x, y: u.y + v.y, z: u.z + v.z };
}

export function v3Scale(u: Vec3, s: number): Vec3 {
  return { x: u.x * s, y: u.y * s, z: u.z * s };
}

/**
 * Stereographic projection from C_hat to the unit Riemann sphere S^2
 * with North Pole N = (0, 0, 1) representing infinity.
 */
export function stereographicLift(z: Complex | null): Vec3 {
  if (z === null || !Number.isFinite(z.re) || !Number.isFinite(z.im)) {
    return { x: 0, y: 0, z: 1 };
  }
  const r2 = cAbsSq(z);
  const d = r2 + 1;
  return {
    x: (2 * z.re) / d,
    y: (2 * z.im) / d,
    z: (r2 - 1) / d,
  };
}

/**
 * Inverse stereographic projection from S^2 back to C_hat.
 */
export function stereographicProject(p: Vec3, tol = 1e-6): Complex | null {
  const unit = v3Normalize(p);
  if (1 - unit.z <= tol) return null;
  const denom = 1 - unit.z;
  return c(unit.x / denom, unit.y / denom);
}

/**
 * Rotation of S^2 around the y-axis (tilt pole angle phi), used by the global
 * "Infinity Pole" scrubber to push points or circles smoothly across infinity.
 */
export function rotateSpherePoleY(p: Vec3, phi: number): Vec3 {
  const cp = Math.cos(phi);
  const sp = Math.sin(phi);
  return {
    x: p.x * cp + p.z * sp,
    y: p.y,
    z: -p.x * sp + p.z * cp,
  };
}

/**
 * Maps a point z in C_hat through an SO(3) pole tilt (spherical rotation of the
 * Riemann sphere) back to C_hat. This preserves spherical angles & clines!
 */
export function applyPoleTiltToPoint(z: Complex | null, phi: number): Complex | null {
  if (Math.abs(phi) < 1e-6) return z;
  return stereographicProject(rotateSpherePoleY(stereographicLift(z), phi));
}

/**
 * Converts a Hermitian cline H: a|z|^2 + b*z + conj(b)*conj(z) + c = 0
 * into its exact cutting plane n . X + d = 0 intersecting S^2.
 * Using X = (2x/(r^2+1), 2y/(r^2+1), (r^2-1)/(r^2+1)):
 *   x = X/(1-Z), y = Y/(1-Z), r^2 = (1+Z)/(1-Z).
 * Multiplying by (1-Z) gives:
 *   2*Re(b)*X - 2*Im(b)*Y + (a - c)*Z + (a + c) = 0.
 */
export function clineToSpherePlane(H: HermitianCline): { normal: Vec3; d: number } {
  const n = clineNormalize(H);
  const rawNormal: Vec3 = {
    x: 2 * n.b.re,
    y: -2 * n.b.im,
    z: n.a - n.c,
  };
  const len = v3Norm(rawNormal);
  if (len < 1e-9) {
    return { normal: { x: 0, y: 0, z: 1 }, d: 2 };
  }
  return {
    normal: v3Scale(rawNormal, 1 / len),
    d: (n.a + n.c) / len,
  };
}

/**
 * Applies a pole tilt phi around the y-axis directly to a Hermitian cline
 * via its R^3 cutting plane on S^2.
 */
export function applyPoleTiltToCline(H: HermitianCline, phi: number): HermitianCline {
  if (Math.abs(phi) < 1e-6) return H;
  const { normal, d } = clineToSpherePlane(H);
  const rNormal = rotateSpherePoleY(normal, phi);
  // Inverse of: 2*Re(b) = nx, -2*Im(b) = ny, a - c = nz, a + c = d
  return clineNormalize({
    a: 0.5 * (d + rNormal.z),
    b: c(0.5 * rNormal.x, -0.5 * rNormal.y),
    c: 0.5 * (d - rNormal.z),
  });
}

/**
 * Samples points along a cline on the unit Riemann sphere S^2.
 */
export function sampleClineOnSphere(H: HermitianCline, segments = 96): Vec3[] {
  const g = clineToGeometry(H);
  if (g.kind === 'imaginary' || g.kind === 'point') return [];

  const { normal, d } = clineToSpherePlane(H);
  if (Math.abs(d) > 1.0005) return [];
  const circleCenter = v3Scale(normal, -d);
  const circleRadius = Math.sqrt(Math.max(0, 1 - d * d));
  const ref: Vec3 = Math.abs(normal.z) < 0.85 ? { x: 0, y: 0, z: 1 } : { x: 1, y: 0, z: 0 };
  const u = v3Normalize(v3Cross(normal, ref));
  const v = v3Normalize(v3Cross(normal, u));

  const pts: Vec3[] = [];
  for (let i = 0; i <= segments; i++) {
    const t = (i / segments) * Math.PI * 2;
    const p = v3Add(
      circleCenter,
      v3Add(v3Scale(u, circleRadius * Math.cos(t)), v3Scale(v, circleRadius * Math.sin(t))),
    );
    pts.push(v3Normalize(p));
  }
  return pts;
}

/**
 * Camera rotation (yaw, pitch) for projecting S^2 into 2D viewport coordinates.
 */
export function cameraProject(
  p: Vec3,
  yaw: number,
  pitch: number,
): { sx: number; sy: number; depth: number } {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);

  // Rotate around vertical z-axis by yaw so (x,y) plane is equatorial
  const x1 = -p.x * sy + p.y * cy;
  const y1 = p.x * cy + p.y * sy;
  const z1 = p.z;

  // Tilt toward viewer by pitch
  const sx = x1;
  const syOut = -(z1 * cp - y1 * sp);
  const depth = y1 * cp + z1 * sp;
  return { sx, sy: syOut, depth };
}
