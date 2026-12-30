import * as THREE from "three";

/**
 * Procedural animation for the DLM! model.
 * Every pose is plain numbers in model space (metres, facing +z), so poses can be
 * blended freely and hands/feet are placed with two-bone IK instead of baked clips.
 */
export type V3 = [number, number, number];
export type Pose = {
  root: V3; // whole-body offset
  spin: number; // whole-body yaw
  hip: V3; // hip offset from standing
  hipR: V3;
  spine: V3;
  head: V3;
  hL: V3; hR: V3; // wrist targets
  eL: V3; eR: V3; // elbow directions
  fL: V3; fR: V3; // ankle targets
  yL: number; yR: number; // foot yaw
  tL: number; tR: number; // foot pitch, toes down
  kL: V3; kR: V3; // knee directions
  sL: number; sR: number; // shoulder shrug
  wL: number; wR: number; // hand droop from the wrist
  gL: V3; gR: V3; // finger curl, knuckle to tip
};

const base = (): Pose => ({
  root: [0, 0, 0], spin: 0, hip: [0, 0, 0], hipR: [0, 0, 0], spine: [0, 0, 0], head: [0, 0, 0],
  hL: [0.36, 0.84, 0.3], hR: [-0.36, 0.84, 0.3], eL: [1, -0.2, -0.6], eR: [-1, -0.2, -0.6],
  fL: [0.205, 0.201, 0.197], fR: [-0.205, 0.201, 0.197], yL: 0, yR: 0, tL: 0, tR: 0, kL: [0.25, 0, 1], kR: [-0.25, 0, 1],
  sL: 0, sR: 0, wL: 0, wR: 0, gL: [0, 0, 0], gR: [0, 0, 0],
});
const { sin, cos, abs, PI, max } = Math;
const ramp = (a: number, b: number, x: number) => Math.min(1, max(0, (x - a) / (b - a)));
const smooth = (x: number) => x * x * (3 - 2 * x);
/** Smoothly interpolated keyframes: [time, value][]. */
const keys = (x: number, k: [number, number][]) => { let i = 0; while (i < k.length - 2 && x > k[i + 1][0]) i++; return k[i][1] + (k[i + 1][1] - k[i][1]) * smooth(ramp(k[i][0], k[i + 1][0], x)); };
const make = (p: Partial<Pose>): Pose => ({ ...base(), ...p });

export type PoseFn = (t: number) => Pose;

export const poses: Record<string, PoseFn> = {
  idle: (t) => {
    const b = sin(t * 1.8);
    return make({ hip: [sin(t * 0.9) * 0.02, -0.02 + b * 0.008, 0], hipR: [0, sin(t * 0.9) * 0.05, sin(t * 0.9) * 0.02], spine: [0.03 + b * 0.02, 0, -sin(t * 0.9) * 0.03], head: [0.02, sin(t * 0.6) * 0.15, sin(t * 0.9) * 0.04], hL: [0.35, 0.83 + b * 0.012, 0.3], hR: [-0.35, 0.83 + b * 0.012, 0.3] });
  },
  wave: (t) => {
    const w = sin(t * 9);
    return make({ hip: [0.03, -0.02 + sin(t * 3) * 0.01, 0], hipR: [0, 0, 0.05], spine: [0, -0.05, 0.08], head: [-0.04, -0.1, 0.12 + sin(t * 3) * 0.04], hR: [-0.38 + w * 0.07, 1.42 - abs(w) * 0.02, 0.36], eR: [-1, -0.5, 0.1], hL: [0.26, 0.86, 0.32], eL: [1, 0.1, -0.4] });
  },
  // Two-step with rolling fists.
  dance: (t) => {
    const b = t * PI * 2 * 1.0, s = sin(b), d = abs(sin(b)), r = b * 2;
    return make({
      hip: [s * 0.08, -0.09 + d * 0.06, 0], hipR: [0.05, s * 0.3, s * 0.08], spine: [0.1, -s * 0.35, -s * 0.12], head: [0.08 - d * 0.14, s * 0.25, s * 0.12],
      fL: [0.22 + max(0, s) * 0.1, 0.201 + max(0, cos(b)) * max(0, s) * 0.16, 0.2], fR: [-0.22 + Math.min(0, s) * 0.1, 0.201 + max(0, cos(b)) * max(0, -s) * 0.16, 0.2], yL: 0.25, yR: -0.25,
      hL: [0.13, 0.98 + sin(r) * 0.08, 0.56 + cos(r) * 0.06], hR: [-0.13, 0.98 - sin(r) * 0.08, 0.56 - cos(r) * 0.06], eL: [1, 0.2, 0], eR: [-1, 0.2, 0],
    });
  },
  // Arms up, bouncing on the beat.
  hype: (t) => {
    const b = t * PI * 2 * 1.1, d = abs(sin(b)), s = sin(b);
    return make({
      root: [0, max(0, d - 0.35) * 0.16, 0], hip: [0, -0.12 + d * 0.11, 0], hipR: [0, s * 0.18, 0], spine: [-0.05 + d * 0.06, -s * 0.1, s * 0.06], head: [-0.1 + d * 0.2, 0, -s * 0.08],
      hL: [0.33 + s * 0.03, 1.36 + d * 0.12, 0.28], hR: [-0.33 + s * 0.03, 1.36 + d * 0.12, 0.28], eL: [1, -0.4, 0], eR: [-1, -0.4, 0], fL: [0.24, 0.201, 0.22], fR: [-0.24, 0.201, 0.18], yL: 0.2, yR: -0.2,
    });
  },
  // Small on-1 salsa basic: forward, replace, close, hold, back, replace, close, hold.
  salsa: (t) => {
    const c = (t * 2.5) % 8, w = keys(c, [[0, -1], [0.4, -1], [1, 1], [1.4, 1], [2, -1], [2.4, -1], [3, 1], [4.4, 1], [5, -1], [5.4, -1], [6, 1], [6.4, 1], [7, -1], [8, -1]]);
    const zl = keys(c, [[0.3, 0], [1, 1], [2.3, 1], [3, 0]]), zr = keys(c, [[4.3, 0], [5, 1], [6.3, 1], [7, 0]]);
    const lift = (a: number) => max(0, sin(ramp(a, a + 0.7, c) * PI)) * 0.05;
    return make({
      hip: [w * 0.045, -0.035 - abs(w) * 0.004, zl * 0.07 - zr * 0.07], hipR: [0.03, w * 0.14, w * 0.09], spine: [0.05, -w * 0.12, -w * 0.11], head: [0, w * 0.06, w * 0.05],
      fL: [0.17, 0.201 + lift(0.3) + lift(2.3), 0.2 + zl * 0.17], fR: [-0.17, 0.201 + lift(4.3) + lift(6.3), 0.2 - zr * 0.17], yL: 0.2, yR: -0.2, tR: zr * 0.35 * ramp(4.6, 5, c), tL: 0,
      hL: [0.3, 0.98 + w * 0.02, 0.42 - w * 0.07], hR: [-0.3, 0.98 - w * 0.02, 0.42 + w * 0.07], eL: [0.55, -1, -0.5], eR: [-0.55, -1, -0.5],
    });
  },
  // Both arms are treated as one rope through the shoulders. A wave runs along it, and every segment simply lies on the curve.
  armwave: (t) => {
    const o = (t / 4.9) * PI * 2, p = -1.12 * cos(o), v = sin(o), drift = sin(t * 0.83) * 0.05;
    // Pulse with soft dips either side, fading towards the hands as the arm runs out.
    const y = (s: number) => { const u = (s - p) / 0.185; return 0.17 * Math.exp(-u * u * 0.42) * cos(u * 0.95); };
    const arm = (side: 1 | -1) => {
      const at = (d: number) => y(side * d), tilt = (a: number, b: number, rest: number) => Math.asin(Math.min(0.92, max(-0.92, ((at(b) - at(a)) / (b - a)) * 1.05 + rest)));
      const a1 = tilt(0.16, 0.37, -0.3 + drift * side), a2 = tilt(0.37, 0.57, -0.1 - drift * side), a3 = tilt(0.57, 0.63, 0.02), a4 = tilt(0.63, 0.68, -0.05), a5 = tilt(0.68, 0.72, -0.12), a6 = tilt(0.72, 0.76, -0.18);
      const sh = at(0.16), S: V3 = [side * 0.16 + v * 0.02, 1.115 + sh * 0.28, 0.24];
      const E: V3 = [S[0] + side * cos(a1) * 0.2, S[1] + sin(a1) * 0.21, S[2] + cos(a1) * 0.05];
      const H: V3 = [E[0] + side * cos(a2) * 0.185, E[1] + sin(a2) * 0.2, E[2] + cos(a2) * 0.07];
      return { h: H, e: [E[0] - (S[0] + H[0]) / 2, E[1] - (S[1] + H[1]) / 2, E[2] - (S[2] + H[2]) / 2 - 0.012] as V3, s: sh * 1.9, w: a2 - a3, g: [a3 - a4, a4 - a5, a5 - a6] as V3 };
    };
    const L = arm(1), R = arm(-1), c = y(0) / 0.17, lag = -cos(o - 0.55);
    return make({
      hip: [-lag * 0.05, -0.06 + c * 0.03, c * 0.015], hipR: [0.03 + c * 0.03, lag * 0.1, lag * 0.05], spine: [0.05 - c * 0.12, lag * 0.14, (y(0.16) - y(-0.16)) * 0.55 - lag * 0.04], head: [0.03 - c * 0.07, -cos(o - 0.35) * 0.5, -lag * 0.09],
      hL: L.h, hR: R.h, eL: L.e, eR: R.e, sL: L.s, sR: R.s, wL: L.w, wR: R.w, gL: L.g, gR: R.g, fL: [0.22, 0.201, 0.22], fR: [-0.22, 0.201, 0.18], yL: 0.2, yR: -0.2,
    });
  },
  // Glides backwards four steps, flips round, glides back again. The raised toe stays planted while the flat foot slides.
  moonwalk: (t) => {
    const step = 0.52, a = 0.1, half = step * 4 + 0.55, n = Math.floor(t / half), h = t - n * half;
    const g = Math.min(h / step, 4), s = Math.min(Math.floor(g), 3), u = g - s, turn = smooth(ramp(step * 4, half, h));
    const flat = a - 2 * a * u, toe = -a + 2 * a * u, L = s % 2 === 0; // which foot is on its toe
    const pop = smooth(ramp(0, 0.3, u)), up = L ? pop : 1 - pop, dn = L ? 1 - pop : pop, still = 1 - sin(turn * PI);
    const side = n % 2 ? -1 : 1, x = side * (0.42 - 0.84 * (g / 4)), up2 = (v: number) => 0.201 + v * 0.085 * still + (1 - still) * 0.01;
    const sw = sin((g / 2) * PI * 2);
    return make({
      root: [x, 0, 0], spin: PI / 2 + PI * n + PI * turn, hip: [0, -0.045, -0.02], hipR: [0.06, 0, 0], spine: [0.17, sw * 0.12, 0], head: [-0.05 + abs(sin(g * PI)) * 0.1, 0, 0],
      fL: [0.12, up2(up), 0.2 + (L ? toe : flat) * still + up * 0.03], fR: [-0.12, up2(dn), 0.2 + (L ? flat : toe) * still + dn * 0.03], tL: up * 0.6 * still, tR: dn * 0.6 * still,
      kL: [0.1, 0, 1], kR: [-0.1, 0, 1], hL: [0.3, 0.87, 0.3 + sw * 0.13], hR: [-0.3, 0.87, 0.3 - sw * 0.13], eL: [0.4, -0.3, -1], eR: [-0.4, -0.3, -1],
    });
  },
  // Dance spin on the spot: wind up, whip round twice on one foot with the arms pulled in, then open out and settle.
  twirl: (t) => {
    const T = 3.4, n = Math.floor(t / T), u = t / T - n;
    const wind = smooth(ramp(0, 0.16, u)) * (1 - smooth(ramp(0.16, 0.26, u))), go = ramp(0.16, 0.76, u);
    // Fast off the mark, long smooth finish.
    const turn = 1 - Math.pow(1 - smooth(go), 1.7), tuck = smooth(ramp(0.18, 0.32, u)) * (1 - smooth(ramp(0.6, 0.78, u))), open = smooth(ramp(0.62, 0.8, u)) * (1 - smooth(ramp(0.88, 1, u)));
    const mix = (a: V3, b: V3, c: V3): V3 => a.map((v, k) => v + (b[k] - v) * tuck + (c[k] - v) * open) as V3;
    return make({
      spin: -(n + turn) * PI * 4 + wind * 0.55, root: [0, 0, 0],
      hip: [tuck * 0.035, -0.04 - wind * 0.06 + tuck * 0.035 - open * 0.035, 0], hipR: [0, wind * 0.2, -tuck * 0.05], spine: [0.04, wind * 0.4 - tuck * 0.22 + open * 0.12, tuck * 0.04], head: [-0.03, -wind * 0.4 - tuck * 0.3, 0.03],
      fL: [0.2 - tuck * 0.15, 0.201 + tuck * 0.06, 0.2], tL: tuck * 0.42, yL: 0.2 * (1 - tuck), fR: [-0.2 + tuck * 0.09 - open * 0.05, 0.201 + tuck * 0.2, 0.2 + tuck * 0.03 - open * 0.05], tR: tuck * 0.55 + open * 0.2, yR: -0.25, kR: [-0.25 - tuck * 0.5, 0, 1],
      hL: mix([0.42, 0.95, 0.36], [0.13, 1.49, 0.25], [0.5, 1.16, 0.32]), hR: mix([-0.42, 0.95, 0.36], [0.02, 1.02, 0.45], [-0.52, 1.0, 0.32]), eL: [1, -0.5, -0.2], eR: [-1, -0.5, -0.1],
    });
  },
  sit: (t) => {
    const n = sin(t * 1.3);
    return make({
      hip: [0, -0.3, 0], hipR: [-0.08, 0, 0], spine: [0.22 + n * 0.02, 0, n * 0.02], head: [0.05 + sin(t * 2.6) * 0.03, sin(t * 0.7) * 0.1, n * 0.05],
      fL: [0.2, 0.201, 0.53], fR: [-0.2, 0.201, 0.5], yL: 0.15, yR: -0.15, kL: [0.3, 0.8, 1], kR: [-0.3, 0.8, 1],
      hL: [0.11 + sin(t * 5) * 0.02, 0.755 + max(0, sin(t * 17)) * 0.03, 0.56], hR: [-0.11 + sin(t * 4.3) * 0.02, 0.755 + max(0, sin(t * 21 + 1)) * 0.03, 0.56], eL: [1, -0.4, 0], eR: [-1, -0.4, 0],
    });
  },
  paint: (t) => {
    const n = sin(t * 1.1);
    return make({ hip: [n * 0.02, -0.03, 0], hipR: [0, 0.08, n * 0.02], spine: [0.05, 0.12, 0], head: [0.02 + n * 0.05, sin(t * 0.8) * 0.08, 0.08 * n], hL: [0.43, 0.9 + n * 0.01, 0.31], eL: [0.8, -0.8, -0.4], hR: [-0.1, 1.05, 0.58], eR: [-1, -0.5, 0], fL: [0.2, 0.201, 0.07], fR: [-0.2, 0.201, 0.25], yL: 0.35, yR: -0.15 });
  },
  // Behind the decks, right hand up on the beat, left hand riding the platter.
  dj: (t) => {
    const b = t * PI * 2 * 1.05, d = abs(sin(b)), s = sin(b * 0.5);
    return make({
      hip: [s * 0.03, -0.05 + d * 0.035, 0], hipR: [0, s * 0.1, 0], spine: [0.1 - d * 0.05, s * 0.08, 0.06], head: [0.16 - d * 0.26, s * 0.16 + 0.05, s * 0.06],
      hR: [-0.32 + s * 0.03, 1.36 + d * 0.13, 0.32], eR: [-1, -0.4, 0.1], hL: [0.37 + sin(t * 6) * 0.022, 0.965, 0.5 + cos(t * 6) * 0.012], eL: [1, 0.5, -0.3], wL: 0.12, gL: [0.12, 0.1, 0.05], fL: [0.22, 0.201, 0.22], fR: [-0.22, 0.201, 0.18], yL: 0.2, yR: -0.2,
    });
  },
};

type Joint = { bone: THREE.Bone; parent: THREE.Object3D; q: THREE.Quaternion; qp: THREE.Quaternion; p: THREE.Vector3 };
const NAMES = ["Hips", "Spine", "Spine1", "Spine2", "Neck", "Head", "LeftShoulder", "LeftArm", "LeftForeArm", "LeftHand", "LeftHandIndex1", "LeftHandIndex2", "LeftHandIndex3", "RightShoulder", "RightArm", "RightForeArm", "RightHand", "RightHandIndex1", "RightHandIndex2", "RightHandIndex3", "RightHandThumb1", "RightHandThumb2", "RightHandThumb3", "LeftUpLeg", "LeftLeg", "LeftFoot", "RightUpLeg", "RightLeg", "RightFoot"] as const;
type Name = (typeof NAMES)[number];

const v = (a: V3) => new THREE.Vector3(a[0], a[1], a[2]);
const eul = (a: V3, k = 1) => new THREE.Quaternion().setFromEuler(new THREE.Euler(a[0] * k, a[1] * k, a[2] * k, "YXZ"));

/** How the right hand closes on a handle, in the hand's rest frame: -x fingers, -y palm, +z thumb. */
export const HANDLE = {
  axis: [-0.38, -0.12, 0.92] as V3, at: [-0.062, -0.026, 0.004] as V3,
  fingers: [0.75, 1.25, 1.05] as V3, thumb: [[0.5, 0.5, 0.35], [0, 0.35, 0.3], [0, 0.35, 0.3]] as [V3, V3, V3],
};

export class DlmRig {
  private j = {} as Record<Name, Joint>;
  private W = {} as Record<Name, THREE.Quaternion>;
  private P = {} as Record<Name, THREE.Vector3>;
  private hipInv = new THREE.Matrix4();
  private cur: Pose = poses.idle(0);

  constructor(private model: THREE.Object3D) {
    model.updateWorldMatrix(true, true);
    const inv = model.matrixWorld.clone().invert();
    const rootQ = new THREE.Quaternion().setFromRotationMatrix(inv);
    for (const n of NAMES) {
      const bone = model.getObjectByName("mixamorig" + n) as THREE.Bone;
      if (!bone) throw new Error("Missing bone " + n);
      this.j[n] = {
        bone, parent: bone.parent!,
        q: rootQ.clone().multiply(bone.getWorldQuaternion(new THREE.Quaternion())),
        qp: rootQ.clone().multiply(bone.parent!.getWorldQuaternion(new THREE.Quaternion())),
        p: bone.getWorldPosition(new THREE.Vector3()).applyMatrix4(inv),
      };
    }
    this.hipInv.copy(inv).multiply(this.j.Hips.parent.matrixWorld).invert();
  }

  private set(n: Name, pw: THREE.Quaternion, w: THREE.Quaternion) {
    const j = this.j[n];
    this.W[n] = w;
    j.bone.quaternion.copy(pw.clone().multiply(j.qp).invert().multiply(w).multiply(j.q));
  }
  private place(n: Name, parent: Name) {
    this.P[n] = this.j[n].p.clone().sub(this.j[parent].p).applyQuaternion(this.W[parent]).add(this.P[parent]);
  }
  private fk(n: Name, parent: Name, d: THREE.Quaternion) {
    this.place(n, parent);
    this.set(n, this.W[parent], this.W[parent].clone().multiply(d));
  }
  private ik(a: Name, b: Name, c: Name, parent: Name, target: THREE.Vector3, pole: THREE.Vector3) {
    this.place(a, parent);
    const S = this.P[a], r1 = this.j[b].p.clone().sub(this.j[a].p), r2 = this.j[c].p.clone().sub(this.j[b].p);
    const l1 = r1.length(), l2 = r2.length();
    const dir = target.clone().sub(S);
    const d = THREE.MathUtils.clamp(dir.length(), abs(l1 - l2) + 0.02, l1 + l2 - 0.002);
    dir.normalize();
    const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
    const side = pole.addScaledVector(dir, -pole.dot(dir)).normalize();
    const u = dir.clone().multiplyScalar(x).addScaledVector(side, Math.sqrt(max(0, l1 * l1 - x * x)));
    const w = dir.multiplyScalar(d).sub(u);
    const pw = this.W[parent];
    const wa = new THREE.Quaternion().setFromUnitVectors(r1.applyQuaternion(pw).normalize(), u.normalize()).multiply(pw);
    this.set(a, pw, wa);
    this.place(b, a);
    const wb = new THREE.Quaternion().setFromUnitVectors(r2.applyQuaternion(wa).normalize(), w.normalize()).multiply(wa);
    this.set(b, wa, wb);
    this.place(c, b);
  }

  /** Move towards `target`; `k` is the blend for this frame, `look` adds a head turn (yaw, pitch). */
  apply(target: Pose, k: number, look: [number, number] = [0, 0]) {
    const c = this.cur as unknown as Record<string, number | number[]>, g = target as unknown as Record<string, number | number[]>;
    for (const key in g) {
      const a = c[key], b = g[key];
      if (typeof b === "number") c[key] = (a as number) + (b - (a as number)) * k;
      else for (let i = 0; i < 3; i++) (a as number[])[i] += (b[i] - (a as number[])[i]) * k;
    }
    const p = this.cur, I = new THREE.Quaternion();
    this.P.Hips = this.j.Hips.p.clone().add(v(p.hip));
    this.set("Hips", I, eul(p.hipR));
    this.j.Hips.bone.position.copy(this.P.Hips.clone().applyMatrix4(this.hipInv));
    const sp = eul(p.spine, 1 / 3);
    this.fk("Spine", "Hips", sp); this.fk("Spine1", "Spine", sp); this.fk("Spine2", "Spine1", sp);
    const hd: V3 = [p.head[0] + look[1], p.head[1] + look[0], p.head[2]];
    this.fk("Neck", "Spine2", eul(hd, 0.35)); this.fk("Head", "Neck", eul(hd, 0.65));
    for (const [s, h, e, f, y, tp, kn, sh, wr, fg] of [["Left", p.hL, p.eL, p.fL, p.yL, p.tL, p.kL, p.sL, p.wL, p.gL], ["Right", p.hR, p.eR, p.fR, p.yR, p.tR, p.kR, p.sR, p.wR, p.gR]] as const) {
      const o = s === "Left" ? -1 : 1; // bends mirror across the body
      this.fk(`${s}Shoulder`, "Spine2", eul([0, 0, -o * sh]));
      this.ik(`${s}Arm`, `${s}ForeArm`, `${s}Hand`, `${s}Shoulder`, v(h), v(e));
      this.set(`${s}Hand`, this.W[`${s}ForeArm`], this.W[`${s}ForeArm`].clone().multiply(eul([0, 0, o * wr])));
      this.fk(`${s}HandIndex1`, `${s}Hand`, eul([0, 0, o * fg[0]])); this.fk(`${s}HandIndex2`, `${s}HandIndex1`, eul([0, 0, o * fg[1]])); this.fk(`${s}HandIndex3`, `${s}HandIndex2`, eul([0, 0, o * fg[2]]));
      this.ik(`${s}UpLeg`, `${s}Leg`, `${s}Foot`, "Hips", v(f), v(kn));
      this.set(`${s}Foot`, this.W[`${s}Leg`], eul([tp, y, 0]));
    }
    // The model's origin is behind his heels, so turn him about his own centre instead.
    const cx = 0, cz = 0.21, c1 = cos(p.spin), s1 = sin(p.spin);
    this.model.position.set(p.root[0] + cx - (cx * c1 + cz * s1), p.root[1], p.root[2] + cz - (cz * c1 - cx * s1));
    this.model.rotation.y = p.spin;
  }
  /** Finish a spin without unwinding it. */
  unwind() { this.cur.spin -= Math.round(this.cur.spin / (PI * 2)) * PI * 2; }
  /**
   * Close the right hand around a handle and turn it so the handle points along `dir` (model space).
   * Call after apply(). `out` receives the middle of the grip.
   */
  hold(dir: THREE.Vector3, out: THREE.Vector3) {
    const fore = this.W.RightForeArm;
    // In the rest pose the hand points along -x with the thumb towards +z, so a handle lies across the palm.
    const axis = v(HANDLE.axis).normalize().applyQuaternion(fore);
    this.set("RightHand", fore, new THREE.Quaternion().setFromUnitVectors(axis, dir).multiply(fore));
    const [a, b, c] = HANDLE.fingers, th = HANDLE.thumb;
    this.fk("RightHandIndex1", "RightHand", eul([0, 0, a])); this.fk("RightHandIndex2", "RightHandIndex1", eul([0, 0, b])); this.fk("RightHandIndex3", "RightHandIndex2", eul([0, 0, c]));
    this.fk("RightHandThumb1", "RightHand", eul(th[0])); this.fk("RightHandThumb2", "RightHandThumb1", eul(th[1])); this.fk("RightHandThumb3", "RightHandThumb2", eul(th[2]));
    return out.copy(v(HANDLE.at).applyQuaternion(this.W.RightHand)).add(this.P.RightHand);
  }
  wrist(side: "Left" | "Right", out: THREE.Vector3) { return out.copy(this.P[`${side}Hand`]); }
  forearm(side: "Left" | "Right") { return this.W[`${side}ForeArm`]; }
}
