"use client";
import * as THREE from "three";
import { useMemo } from "react";
import { useThree } from "@react-three/fiber";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/** Black shell pushed out along the normals: a constant-width ink line that follows any animation. */
export function useInkMaterial(px = 2.6) {
  const size = useThree((s) => s.size);
  const [mat, uni] = useMemo(() => {
    const u = { uInk: { value: new THREE.Vector2() } };
    const m = new THREE.MeshBasicMaterial({ color: "#000", side: THREE.BackSide, toneMapped: false });
    m.onBeforeCompile = (s) => {
      s.uniforms.uInk = u.uInk;
      s.vertexShader = s.vertexShader
        .replace("void main() {", "uniform vec2 uInk;\nvoid main() {")
        .replace("#include <project_vertex>", `#include <project_vertex>
          vec3 inkN = normal;
          #ifdef USE_SKINNING
            inkN = (skinMatrix * vec4(inkN, 0.0)).xyz;
          #endif
          vec4 inkC = projectionMatrix * vec4(normalMatrix * inkN, 0.0);
          gl_Position.xy += normalize(inkC.xy + 1e-6) * uInk * gl_Position.w;
          gl_Position.z += 0.0035 * gl_Position.w; // keep the shell behind creased joints`);
    };
    return [m, u] as const;
  }, []);
  uni.uInk.value.set((px * 2) / size.width, (px * 2) / size.height);
  return mat;
}

const ramp = (() => {
  const t = new THREE.DataTexture(new Uint8Array([150, 215, 255]), 3, 1, THREE.RedFormat);
  t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true;
  return t;
})();

type P = { color?: string; map?: THREE.Texture | null; ink: THREE.Material; position?: [number, number, number]; rotation?: [number, number, number]; children?: React.ReactNode };

const boxes = new Map<string, RoundedBoxGeometry>();
const boxFor = (s: [number, number, number], r: number) => { const k = `${s}|${r}`; let g = boxes.get(k); if (!g) boxes.set(k, (g = new RoundedBoxGeometry(s[0], s[1], s[2], 2, Math.min(r, ...s.map((v) => v / 2.05))))); return g; };

export function Box({ size, r = 0.012, color = "#fff", ink, children, ...p }: P & { size: [number, number, number]; r?: number }) {
  const g = boxFor(size, r);
  return (
    <group {...p}>
      <mesh geometry={g} castShadow><meshToonMaterial color={color} gradientMap={ramp} /></mesh>
      <mesh geometry={g} material={ink} />
      {children}
    </group>
  );
}

export function Cyl({ r, r2 = r, h, seg = 28, color = "#fff", ink, children, ...p }: P & { r: number; r2?: number; h: number; seg?: number }) {
  const g = useMemo(() => {
    const b = Math.min(0.008, h / 3);
    const pts = [[0, -h / 2], [r2 - b, -h / 2], [r2, -h / 2 + b], [r, h / 2 - b], [r - b, h / 2], [0, h / 2]].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, seg);
  }, [r, r2, h, seg]);
  return (
    <group {...p}>
      <mesh geometry={g} castShadow><meshToonMaterial color={color} gradientMap={ramp} side={THREE.DoubleSide} /></mesh>
      <mesh geometry={g} material={ink} />
      {children}
    </group>
  );
}
