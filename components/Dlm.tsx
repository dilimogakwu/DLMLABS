"use client";
import * as THREE from "three";
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
import { DlmRig, poses, type Pose } from "./rig";
import { useInkMaterial } from "./ink";
import { asset } from "@/lib/asset";

const URL = asset("/models/dlm.glb");
const paint = new Map<THREE.Texture | null, THREE.MeshBasicMaterial>();
const black = new THREE.MeshBasicMaterial({ color: "#000", toneMapped: false });
/** The look is baked into the texture, so he is drawn unlit and shared across every canvas. */
const paintFor = (map: THREE.Texture | null) => {
  let m = paint.get(map);
  if (!m) paint.set(map, (m = new THREE.MeshBasicMaterial({ map, toneMapped: false })));
  return m;
};

export const pointer = { x: 0, y: 0 };
if (typeof window !== "undefined")
  window.addEventListener("pointermove", (e) => { pointer.x = (e.clientX / innerWidth) * 2 - 1; pointer.y = (e.clientY / innerHeight) * 2 - 1; }, { passive: true });

export type DlmProps = {
  action: string;
  /** Adjust the pose each frame, e.g. to pin a hand to a moving prop. Runs after the base pose. */
  tweak?: (pose: Pose, t: number, model: THREE.Object3D) => void;
  onFrame?: (rig: DlmRig, model: THREE.Object3D, t: number) => void;
  look?: number; ink?: number; still?: boolean;
  position?: [number, number, number]; rotation?: [number, number, number];
};

export function Dlm({ action, tweak, onFrame, look = 1, ink = 2.4, still, ...props }: DlmProps) {
  const { scene } = useGLTF(URL, false, true);
  const inkMat = useInkMaterial(ink);
  const model = useMemo(() => {
    const m = clone(scene) as THREE.Object3D;
    const skins: THREE.SkinnedMesh[] = [];
    m.traverse((o) => { if ((o as THREE.SkinnedMesh).isSkinnedMesh) skins.push(o as THREE.SkinnedMesh); });
    for (const s of skins) {
      const src = s.material as THREE.MeshStandardMaterial;
      s.frustumCulled = false;
      if (!src.map) { s.material = black; continue; }
      s.material = paintFor(src.map); s.castShadow = true;
      const hull = new THREE.SkinnedMesh(s.geometry, inkMat);
      hull.bind(s.skeleton, s.bindMatrix); hull.frustumCulled = false; hull.position.copy(s.position); hull.quaternion.copy(s.quaternion); hull.scale.copy(s.scale);
      s.parent!.add(hull);
    }
    const g = new THREE.Group(); g.add(m);
    return g;
  }, [scene, inkMat]);
  const rig = useMemo(() => new DlmRig(model), [model]);
  const s = useRef({ t: 0, a: action, since: 0, lx: 0, ly: 0, first: true });

  useEffect(() => { const c = s.current; if (c.a !== action) { rig.unwind(); c.a = action; c.since = 0; } }, [action, rig]);

  useFrame((_, dt) => {
    const c = s.current, d = Math.min(dt, 0.05);
    c.t += still ? 0 : d; c.since += d;
    // A clip that starts from zero reads better for one-shot moves.
    const pose = (poses[c.a] || poses.idle)(c.a === "spin" ? c.since : c.t);
    tweak?.(pose, c.t, model);
    const ease = 1 - Math.exp(-dt * 6);
    c.lx += (pointer.x - c.lx) * ease; c.ly += (pointer.y - c.ly) * ease;
    // Loose while changing action, tight once settled so beats stay crisp.
    const k = c.first || still ? 1 : 1 - Math.exp(-d * (6 + Math.min(c.since * 26, 24)));
    c.first = false;
    rig.apply(pose, k, still ? [0, 0] : [c.lx * 0.45 * look, c.ly * 0.22 * look]);
    onFrame?.(rig, model, c.t);
  });

  return <group {...props}><primitive object={model} /></group>;
}
useGLTF.preload(URL, false, true);
