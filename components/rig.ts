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
  kL: V3; kR: V3; // knee directions
};

const base = (): Pose => ({
  root: [0, 0, 0], spin: 0, hip: [0, 0, 0], hipR: [0, 0, 0], spine: [0, 0, 0], head: [0, 0, 0],
  hL: [0.36, 0.84, 0.3], hR: [-0.36, 0.84, 0.3], eL: [1, -0.2, -0.6], eR: [-1, -0.2, -0.6],
  fL: [0.205, 0.201, 0.197], fR: [-0.205, 0.201, 0.197], yL: 0, yR: 0, kL: [0.25, 0, 1], kR: [-0.25, 0, 1],
});
const { sin, cos, abs, PI, max } = Math;
const make = (p: Partial<Pose>): Pose => ({ ...base(), ...p });

export type PoseFn = (t: number) => Pose;

export const poses: Record<string, PoseFn> = {
  tpose: (t) => make({ hL: [0.57, 1.13 + sin(t * 2) * 0.01, 0.226], hR: [-0.57, 1.13 - sin(t * 2) * 0.01, 0.226], eL: [0, -1, 0], eR: [0, -1, 0] }),
  idle: (t) => {
    const b = sin(t * 1.8);
    return make({ hip: [sin(t * 0.9) * 0.02, -0.02 + b * 0.008, 0], hipR: [0, sin(t * 0.9) * 0.05, sin(t * 0.9) * 0.02], spine: [0.03 + b * 0.02, 0, -sin(t * 0.9) * 0.03], head: [0.02, sin(t * 0.6) * 0.15, sin(t * 0.9) * 0.04], hL: [0.35, 0.83 + b * 0.012, 0.3], hR: [-0.35, 0.83 + b * 0.012, 0.3] });
  },
  // The wide, planted crouch from the layout: weight forward, looking down.
  lunge: (t) => {
    const b = sin(t * 1.5);
    return make({
      hip: [0.02, -0.19 + b * 0.012, 0.03], hipR: [0.12, -0.15, 0], spine: [0.34 + b * 0.03, 0.1, 0.05], head: [0.2, 0.12 + sin(t * 0.5) * 0.22, 0.03],
      fL: [0.25, 0.201, 0.5], yL: 0.25, fR: [-0.3, 0.215, -0.06], yR: -0.5, kL: [0.35, 0.1, 1], kR: [-0.7, 0, 0.8],
      hL: [0.27, 0.62 + b * 0.01, 0.53], hR: [-0.36, 0.6 + b * 0.02, 0.33], eL: [1, 0.3, -0.2], eR: [-1, 0.2, -0.5],
    });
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
  // One full turn on the spot, arms trailing.
  spin: (t) => {
    const k = (t % 1.6) / 1.6, e = k * k * (3 - 2 * k), up = sin(k * PI);
    return make({ spin: e * PI * 2, root: [0, up * 0.14, 0], hip: [0, -0.16 * (1 - up), 0], spine: [0.08, up * 0.3, 0], head: [0, up * 0.4, 0], hL: [0.36 + up * 0.14, 0.9 + up * 0.2, 0.28], hR: [-0.36 - up * 0.14, 0.9 + up * 0.2, 0.28], fL: [0.19, 0.201 - up * 0.02, 0.2], fR: [-0.19, 0.201 - up * 0.02, 0.2] });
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
    return make({ hip: [n * 0.02, -0.03, 0], hipR: [0, 0.08, n * 0.02], spine: [0.05, 0.12, 0], head: [0.02 + n * 0.05, sin(t * 0.8) * 0.08, 0.08 * n], hL: [0.24, 0.92 + n * 0.01, 0.46], eL: [1, -0.4, -0.2], hR: [-0.1, 1.05, 0.58], eR: [-1, -0.5, 0], fL: [0.21, 0.201, 0.26], fR: [-0.21, 0.201, 0.14], yL: 0.1, yR: -0.3 });
  },
  // Behind the decks, right hand up on the beat, left hand riding the platter.
  dj: (t) => {
    const b = t * PI * 2 * 1.05, d = abs(sin(b)), s = sin(b * 0.5);
    return make({
      hip: [s * 0.03, -0.05 + d * 0.035, 0], hipR: [0, s * 0.1, 0], spine: [0.1 - d * 0.05, s * 0.08, 0.06], head: [0.16 - d * 0.26, s * 0.16 + 0.05, s * 0.06],
      hR: [-0.32 + s * 0.03, 1.36 + d * 0.13, 0.32], eR: [-1, -0.4, 0.1], hL: [0.25 + sin(t * 6) * 0.03, 0.9, 0.53], eL: [1, 0, -0.3], fL: [0.22, 0.201, 0.22], fR: [-0.22, 0.201, 0.18], yL: 0.2, yR: -0.2,
    });
  },
};

type Joint = { bone: THREE.Bone; parent: THREE.Object3D; q: THREE.Quaternion; qp: THREE.Quaternion; p: THREE.Vector3 };
const NAMES = ["Hips", "Spine", "Spine1", "Spine2", "Neck", "Head", "LeftShoulder", "LeftArm", "LeftForeArm", "LeftHand", "RightShoulder", "RightArm", "RightForeArm", "RightHand", "LeftUpLeg", "LeftLeg", "LeftFoot", "RightUpLeg", "RightLeg", "RightFoot"] as const;
type Name = (typeof NAMES)[number];

const v = (a: V3) => new THREE.Vector3(a[0], a[1], a[2]);
const eul = (a: V3, k = 1) => new THREE.Quaternion().setFromEuler(new THREE.Euler(a[0] * k, a[1] * k, a[2] * k, "YXZ"));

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
    for (const [s, h, e, f, y, kn] of [["Left", p.hL, p.eL, p.fL, p.yL, p.kL], ["Right", p.hR, p.eR, p.fR, p.yR, p.kR]] as const) {
      this.fk(`${s}Shoulder`, "Spine2", I.clone());
      this.ik(`${s}Arm`, `${s}ForeArm`, `${s}Hand`, `${s}Shoulder`, v(h), v(e));
      this.set(`${s}Hand`, this.W[`${s}ForeArm`], this.W[`${s}ForeArm`].clone());
      this.ik(`${s}UpLeg`, `${s}Leg`, `${s}Foot`, "Hips", v(f), v(kn));
      this.set(`${s}Foot`, this.W[`${s}Leg`], eul([0, y, 0]));
    }
    this.model.position.set(p.root[0], p.root[1], p.root[2]);
    this.model.rotation.y = p.spin;
  }
  /** Finish a spin without unwinding it. */
  unwind() { this.cur.spin -= Math.round(this.cur.spin / (PI * 2)) * PI * 2; }
  wrist(side: "Left" | "Right", out: THREE.Vector3) { return out.copy(this.P[`${side}Hand`]); }
  forearm(side: "Left" | "Right") { return this.W[`${side}ForeArm`]; }
}
