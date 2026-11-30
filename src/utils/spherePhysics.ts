export interface SphereBody {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  homeX: number;
  homeY: number;
  homeZ: number;
  radius: number;
}

export interface MagnetPointer {
  active: boolean;
  x: number;
  y: number;
}

export interface PhysicsOptions {
  dt: number;
  pointer: MagnetPointer;
  repelRadius?: number;
  repelStrength?: number;
  homeSpring?: number;
  damping?: number;
  maxDisplacement?: number;
}

/**
 * Steps 3D spring-magnet physics for floating tech spheres.
 * When pointer.active is true, spheres inside repelRadius experience a strong
 * radial magnetic repulsion force pushing them far away from the cursor, plus
 * pairwise collision separation so spheres never clip into one another.
 */
export function stepTechSpherePhysics(
  bodies: SphereBody[],
  opts: PhysicsOptions,
): void {
  const dt = Math.min(Math.max(opts.dt, 0.001), 0.05);
  const repelRadius = opts.repelRadius ?? 4.8;
  const repelStrength = opts.repelStrength ?? 64.0;
  const homeSpring = opts.homeSpring ?? 8.2;
  const damping = opts.damping ?? 0.87;
  const maxDisplacement = opts.maxDisplacement ?? 5.6;

  // 1. Apply magnetic repulsion + home restoring spring
  for (let i = 0; i < bodies.length; i++) {
    const b = bodies[i];

    // Restoring spring toward home constellation coordinates
    let ax = (b.homeX - b.x) * homeSpring;
    let ay = (b.homeY - b.y) * homeSpring;
    let az = (b.homeZ - b.z) * (homeSpring * 1.15);

    if (opts.pointer.active) {
      const dx = b.x - opts.pointer.x;
      const dy = b.y - opts.pointer.y;
      const distSq = dx * dx + dy * dy;
      const dist = Math.sqrt(distSq);

      if (dist < repelRadius) {
        // Non-linear magnetic falloff: very strong repulsion near pointer, broad sweep outward
        const proximity = 1 - dist / repelRadius;
        const force = repelStrength * proximity * (0.55 + proximity * 1.25);

        // Deterministic radial direction even if cursor lands dead-center on a sphere
        const nx = dist > 0.001 ? dx / dist : Math.cos(i * 1.37);
        const ny = dist > 0.001 ? dy / dist : Math.sin(i * 1.37);

        ax += nx * force;
        ay += ny * force;
        // Slight Z scatter for dramatic 3D magnetic depth
        az += ((i % 2 === 0 ? 1 : -1) * 0.28 - 0.15) * force * 0.45;
      }
    }

    b.vx = (b.vx + ax * dt) * Math.pow(damping, dt * 60);
    b.vy = (b.vy + ay * dt) * Math.pow(damping, dt * 60);
    b.vz = (b.vz + az * dt) * Math.pow(damping, dt * 60);

    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.z += b.vz * dt;

    // Soft containment boundary so repelled spheres stay visible inside the stage frame
    const ox = b.x - b.homeX;
    const oy = b.y - b.homeY;
    const disp = Math.hypot(ox, oy);
    if (disp > maxDisplacement) {
      const ratio = maxDisplacement / disp;
      b.x = b.homeX + ox * ratio;
      b.y = b.homeY + oy * ratio;
    }
    b.z = Math.max(-2.6, Math.min(2.2, b.z));
  }

  // 2. Pairwise elastic separation so repelled spheres scatter cleanly without overlapping
  for (let i = 0; i < bodies.length; i++) {
    for (let j = i + 1; j < bodies.length; j++) {
      const a = bodies[i];
      const b = bodies[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dz = b.z - a.z;
      const minDist = a.radius + b.radius + 0.16;
      const distSq = dx * dx + dy * dy + dz * dz;

      if (distSq < minDist * minDist && distSq > 0.00001) {
        const dist = Math.sqrt(distSq);
        const overlap = (minDist - dist) * 0.52;
        const nx = dx / dist;
        const ny = dy / dist;
        const nz = dz / dist;

        a.x -= nx * overlap;
        a.y -= ny * overlap;
        a.z -= nz * overlap;
        b.x += nx * overlap;
        b.y += ny * overlap;
        b.z += nz * overlap;

        const impulse = overlap * 6.5;
        a.vx -= nx * impulse;
        a.vy -= ny * impulse;
        b.vx += nx * impulse;
        b.vy += ny * impulse;
      }
    }
  }
}
