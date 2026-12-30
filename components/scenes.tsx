"use client";
import * as THREE from "three";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLoader } from "@react-three/fiber";
import { Dlm } from "./Dlm";
import { Stage, useStill, useTick } from "./Stage";
import { Box, Cyl, useInkMaterial } from "./ink";
import type { DlmRig } from "./rig";
import { asset } from "@/lib/asset";

function useCanvasTexture(w: number, h: number) {
  const r = useMemo(() => {
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return { g: c.getContext("2d")!, t, w, h };
  }, [w, h]);
  useEffect(() => () => r.t.dispose(), [r]);
  return r;
}

/* ------------------------------------------------------------------ software */
const CODE = ["import { dlm } from 'labs'", "", "const beat = tap(120)", "while (awake) {", "  build(game)", "  ship(tool)", "  if (bug) fix()", "}", "", "> run doomscrollers", "  loading arrows ...", "  loading speakers ...", "  OK. press start"];
const CODE_LEN = CODE.join("\n").length;

function Desk() {
  const ink = useInkMaterial(2);
  const scr = useCanvasTexture(320, 240);
  const last = useRef(-1);
  useTick(({ clock }) => {
    const n = Math.floor(clock.elapsedTime * 11) % (CODE_LEN + 40);
    if (n === last.current) return;
    last.current = n;
    const { g, t } = scr;
    g.fillStyle = "#06140b"; g.fillRect(0, 0, 320, 240);
    g.font = "bold 15px Consolas, monospace";
    const lines = CODE.join("\n").slice(0, n).split("\n");
    lines.forEach((l, i) => { g.fillStyle = l.startsWith(">") ? "#fff21a" : l.startsWith("  OK") ? "#ff5bb8" : "#5dff8f"; g.fillText(l, 14, 24 + i * 16.5); });
    if (n % 6 < 4) { g.fillStyle = "#5dff8f"; g.fillRect(14 + g.measureText(lines.at(-1)!).width + 2, 12 + (lines.length - 1) * 16.5, 9, 15); }
    g.fillStyle = "rgba(0,0,0,.22)"; for (let y = 0; y < 240; y += 3) g.fillRect(0, y, 320, 1);
    t.needsUpdate = true;
  });
  const beige = "#e6dcc3";
  return (
    <group>
      <Box ink={ink} size={[0.84, 0.045, 1.06]} position={[0.97, 0.66, 0.02]} color="#ff5bb8" />
      {[[0.62, -0.44], [1.32, -0.44], [0.62, 0.48], [1.32, 0.48]].map(([x, z]) => <Box key={`${x}${z}`} ink={ink} size={[0.045, 0.64, 0.045]} position={[x, 0.32, z]} color="#ff5bb8" />)}
      {/* desktop case with the monitor turned out so the screen reads */}
      <group position={[1.07, 0.683, -0.1]} rotation-y={-0.72}>
        <Box ink={ink} size={[0.5, 0.11, 0.4]} position={[0, 0.055, 0]} color={beige}>
          <Box ink={ink} size={[0.15, 0.016, 0.01]} position={[0.13, 0.015, 0.202]} color="#4a463d" />
          <Box ink={ink} size={[0.03, 0.02, 0.012]} position={[-0.19, -0.01, 0.202]} color="#d7ff1f" />
        </Box>
        <Box ink={ink} size={[0.46, 0.38, 0.22]} r={0.03} position={[0, 0.32, 0.06]} color={beige} />
        <Box ink={ink} size={[0.34, 0.28, 0.2]} r={0.04} position={[0, 0.31, -0.1]} color="#d3c8ac" />
        <mesh position={[0, 0.335, 0.172]}><planeGeometry args={[0.375, 0.28]} /><meshBasicMaterial map={scr.t} toneMapped={false} /></mesh>
      </group>
      <Box ink={ink} size={[0.13, 0.028, 0.4]} position={[0.635, 0.697, 0.05]} color={beige} />
      <Box ink={ink} size={[0.1, 0.006, 0.36]} position={[0.632, 0.713, 0.05]} color="#fffaf0" r={0.002} />
      <Cyl ink={ink} r={0.036} h={0.085} position={[0.86, 0.725, 0.42]} color="#1b2cff" />
      {/* stool */}
      <Cyl ink={ink} r={0.2} h={0.05} position={[0.2, 0.37, 0]} color="#ffe600" />
      <Cyl ink={ink} r={0.035} h={0.33} position={[0.2, 0.18, 0]} color="#222" />
      <Cyl ink={ink} r={0.17} h={0.03} position={[0.2, 0.015, 0]} color="#222" />
    </group>
  );
}

/* -------------------------------------------------------------------- design */
/* Leonardo's Mona Lisa (public domain, via Wikimedia Commons), revealed by the strokes that paint it. Stroke paths are on a 256 x 320 sheet. */
type XY = [number, number];
/** Back-and-forth rows that cover the sheet without gaps. */
const rows = (x0: number, x1: number, y0: number, y1: number, n: number): XY[] => Array.from({ length: n }, (_, i) => { const y = y0 + ((y1 - y0) * i) / (n - 1); return (i % 2 ? [[x1, y], [x0, y]] : [[x0, y], [x1, y]]) as XY[]; }).flat();
/** He paints it three times over: rough blocks of colour, then softer forms, then the finished picture. `size` is how coarse each pass is. */
const LAYERS: { w: number; path: XY[]; size: number }[] = [
  { w: 54, size: 11, path: rows(8, 248, 20, 304, 7) },
  { w: 46, size: 40, path: rows(10, 246, 18, 304, 8) },
  { w: 34, size: 0, path: [[104, 62], [140, 58], [100, 80], [144, 82], [106, 100], [138, 104], [116, 122], [150, 132], [100, 150], [158, 158], [92, 262], [150, 282], [80, 284], [170, 296], [96, 306], [40, 280], [60, 240], [180, 230], [70, 206], [200, 196], [40, 168], [226, 150], [30, 128], [70, 96], [18, 70], [70, 34], [128, 16], [200, 30], [240, 70], [190, 104], [236, 190], [224, 296]] },
];
const SEG = (() => {
  const out: { l: number; a: number; b: number; p: XY; q: XY }[] = []; let at = 0;
  LAYERS.forEach(({ path }, l) => { for (let i = 0; i < path.length - 1; i++) { const d = Math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1]); out.push({ l, a: at, b: at + d, p: path[i], q: path[i + 1] }); at += d; } at += 60; });
  return { out, total: at };
})();

const CAN = { w: 0.5, h: 0.625, pos: new THREE.Vector3(0.43, 1.03, 0.14), yaw: -0.68, tilt: -0.1 };

function useEasel(yaw: number) {
  const tex = useCanvasTexture(512, 640);
  const face = useMemo(() => { const o = new THREE.Object3D(); o.position.copy(CAN.pos); o.rotation.set(CAN.tilt, CAN.yaw, 0, "YXZ"); o.updateMatrixWorld(); return o; }, []);
  const st = useRef({ at: SEG.total * 0.72, drawn: 0, tip: new THREE.Vector3(), k: 0 });
  // Each finished layer becomes the "paint" its strokes are drawn with.
  const art = useLoader(THREE.TextureLoader, asset("/art/monalisa.webp")).image as HTMLImageElement;
  const paint = useMemo(() => LAYERS.map(({ size }) => {
    const c = document.createElement("canvas"); c.width = 512; c.height = 640; const g = c.getContext("2d")!; g.imageSmoothingQuality = "high";
    // Shrinking the picture and stretching it back is a blur that works in every browser.
    if (size) { const s = document.createElement("canvas"); s.width = size; s.height = Math.round(size * 1.25); const q = s.getContext("2d")!; q.imageSmoothingQuality = "high"; q.drawImage(art, 0, 0, s.width, s.height); g.drawImage(s, 0, 0, 512, 640); } else g.drawImage(art, 0, 0, 512, 640);
    const p = g.createPattern(c, "no-repeat")!; p.setTransform(new DOMMatrix().scale(0.5)); return p;
  }), [art]);
  const reset = () => { tex.g.setTransform(2, 0, 0, 2, 0, 0); tex.g.fillStyle = "#fffdf6"; tex.g.fillRect(0, 0, 256, 320); st.current.drawn = 0; };
  useMemo(reset, [tex]);
  const step = (dt: number, still: boolean) => {
    const c = st.current;
    if (!still) c.at += Math.min(dt, 0.05) * 400;
    if (c.at > SEG.total + 2400) { c.at = 0; reset(); }
    const { g, t } = tex; let x = 128, y = 160, on = false;
    g.lineCap = g.lineJoin = "round";
    for (const e of SEG.out) {
      if (e.a > c.at) break;
      const k = Math.min(1, (c.at - e.a) / (e.b - e.a)), [x0, y0] = e.p, [x1, y1] = e.q;
      x = x0 + (x1 - x0) * k; y = y0 + (y1 - y0) * k; on = k < 1;
      if (e.b < c.drawn) continue;
      g.strokeStyle = paint[e.l]; g.lineWidth = LAYERS[e.l].w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x, y); g.stroke();
      t.needsUpdate = true;
    }
    // Signed off: the last stroke leaves the whole picture finished.
    if (c.at >= SEG.total && c.drawn < SEG.total) { g.drawImage(art, 0, 0, 256, 320); t.needsUpdate = true; }
    c.drawn = c.at;
    // Brush lifts a little between strokes, then rests when the picture is done.
    c.k += ((c.at > SEG.total ? 0.1 : on ? 0.004 : 0.03) - c.k) * 0.2;
    c.tip.set((x / 256 - 0.5) * CAN.w, (0.5 - y / 320) * CAN.h, c.k).applyMatrix4(face.matrixWorld);
    return c.tip;
  };
  return { tex, step, face, yaw };
}

function Easel({ e, brush }: { e: ReturnType<typeof useEasel>; brush: React.RefObject<THREE.Group | null> }) {
  const ink = useInkMaterial(2);
  const wood = "#c98a4b";
  return (
    <>
      <group position={CAN.pos} rotation={[CAN.tilt, CAN.yaw, 0, "YXZ"]}>
        <Box ink={ink} size={[CAN.w + 0.03, CAN.h + 0.03, 0.03]} r={0.006} position={[0, 0, -0.018]} color="#fff" />
        <mesh><planeGeometry args={[CAN.w, CAN.h]} /><meshBasicMaterial map={e.tex.t} toneMapped={false} /></mesh>
        <Box ink={ink} size={[0.62, 0.035, 0.09]} position={[0, -CAN.h / 2 - 0.035, 0]} color={wood} />
        <Box ink={ink} size={[0.05, 1.12, 0.03]} position={[0, -0.02, -0.055]} color={wood} />
        <Box ink={ink} size={[0.045, 1.1, 0.03]} position={[-0.23, -0.5, -0.06]} rotation={[0, 0, -0.16]} color={wood} />
        <Box ink={ink} size={[0.045, 1.1, 0.03]} position={[0.23, -0.5, -0.06]} rotation={[0, 0, 0.16]} color={wood} />
        <Box ink={ink} size={[0.045, 1.05, 0.03]} position={[0, -0.5, -0.26]} rotation={[0.36, 0, 0]} color={wood} />
      </group>
      <group ref={brush}>
        <Cyl ink={ink} r={0.0085} h={0.27} position={[0, 0.035, 0]} color="#ffe600" />
        <Cyl ink={ink} r={0.013} h={0.03} position={[0, 0.185, 0]} color="#ddd" />
        <Cyl ink={ink} r={0.006} r2={0.015} h={0.042} position={[0, 0.219, 0]} color="#7a3b12" />
      </group>
    </>
  );
}

function Palette({ at }: { at: React.RefObject<THREE.Group | null> }) {
  const ink = useInkMaterial(2);
  return (
    <group ref={at}>
      <group scale={[1.25, 1, 0.9]}>
        <Cyl ink={ink} r={0.12} h={0.016} color="#d9a066" />
        {["#efc684", "#8a5f24", "#3d2413", "#5f8079", "#dcc27c", "#b5653c"].map((c, i) => <Cyl key={c} ink={ink} r={0.021} h={0.012} position={[Math.cos(i * 0.85 + 0.4) * 0.08, 0.013, Math.sin(i * 0.85 + 0.4) * 0.08]} color={c} />)}
      </group>
    </group>
  );
}

const up = new THREE.Vector3(0, 1, 0);
/** Grip to bristle tip. */
const BRUSH = 0.24;

function Painter() {
  const still = useStill();
  const yaw = 1.2, e = useEasel(yaw);
  const brush = useRef<THREE.Group>(null), pal = useRef<THREE.Group>(null), tip = useRef(new THREE.Vector3()), dt = useRef(0.016);
  // `off` is wrist to grip, measured each frame because it turns with the hand.
  const tmp = useMemo(() => ({ a: new THREE.Vector3(), b: new THREE.Vector3(), d: new THREE.Vector3(), aim: new THREE.Vector3(0.6, -0.2, 0.75).normalize(), off: new THREE.Vector3(0.03, -0.02, 0.06) }), []);
  useTick((_, d) => { dt.current = d; }, -1);
  return (
    <>
      <Dlm action="paint" look={0.35} still={still} rotation={[0, yaw, 0]} position={[-0.34, 0, 0]}
        tweak={(p, _t, m) => {
          tip.current.copy(e.step(dt.current, still));
          const h = m.parent!.worldToLocal(tmp.a.copy(tip.current));
          // Work back from the paint: along the brush to the grip, then to the wrist.
          tmp.aim.set(0.62, -0.3 + (1.05 - h.y) * 0.5, 0.72).normalize();
          h.addScaledVector(tmp.aim, -BRUSH).sub(tmp.off);
          // He leans in for a far stroke and back for a near one, so the arm always has room in front of his chest.
          const s = tmp.b.set(-0.16, 1.12, 0.24), far = h.distanceTo(s) - 0.36;
          if (far > 0) { const l = s.sub(h).normalize().multiplyScalar(-far); p.hip[0] += l.x; p.hip[2] += l.z; p.hip[1] += Math.min(0, l.y); }
          p.hip[2] -= Math.max(0, 0.5 - h.z) * 0.8;
          p.hL[0] += p.hip[0] * 0.7; p.hL[1] += p.hip[1] * 0.7; p.hL[2] += p.hip[2] * 0.7; // the palette comes with him
          p.hR = [h.x, h.y, h.z]; p.eR = [-1, -0.45, 0.35];
          p.head[0] += (1.12 - h.y) * 0.45;
        }}
        onFrame={(rig: DlmRig, m) => {
          const grip = rig.hold(tmp.aim, tmp.a);
          tmp.off.copy(grip).sub(rig.wrist("Right", tmp.d));
          m.localToWorld(grip);
          brush.current?.position.copy(grip); brush.current?.quaternion.setFromUnitVectors(up, tmp.d.copy(tip.current).sub(grip).normalize());
          if (pal.current) { m.localToWorld(rig.wrist("Left", tmp.b).add(tmp.d.set(-0.03, 0.035, 0.09))); pal.current.position.copy(tmp.b); pal.current.rotation.set(0.2, yaw, 0.1); }
        }} />
      <Easel e={e} brush={brush} />
      <Palette at={pal} />
    </>
  );
}

/* --------------------------------------------------------------------- music */
function Decks() {
  const ink = useInkMaterial(2);
  const still = useStill();
  const disc = useLoader(THREE.TextureLoader, asset("/art/disc.webp"));
  const tag = useLoader(THREE.TextureLoader, asset("/art/tag.webp"));
  disc.colorSpace = tag.colorSpace = THREE.SRGBColorSpace;
  const a = useRef<THREE.Group>(null), b = useRef<THREE.Group>(null);
  const leds = useRef<THREE.MeshBasicMaterial[]>([]);
  useTick(({ clock }) => {
    const t = still ? 0 : clock.elapsedTime;
    if (a.current) a.current.rotation.y = -t * 2.4 + Math.sin(t * 6) * 0.5;
    if (b.current) b.current.rotation.y = -t * 3.2;
    const lvl = Math.abs(Math.sin(t * Math.PI * 2 * 1.05)) * 5 + 1;
    leds.current.forEach((m, i) => m && m.color.set(i % 6 < lvl ? (i % 6 > 4 ? "#ff2f4b" : i % 6 > 3 ? "#fff21a" : "#4dff88") : "#26262b"));
  });
  const deck = (x: number, r: React.RefObject<THREE.Group | null>) => (
    <group position={[x, 0.845, 0.62]}>
      <Box ink={ink} size={[0.36, 0.07, 0.42]} color="#54545e" />
      <group ref={r} position={[0, 0.045, 0.03]}>
        <Cyl ink={ink} r={0.14} h={0.022} color="#111" />
        <mesh rotation-x={-Math.PI / 2} position-y={0.013}><circleGeometry args={[0.13, 40]} /><meshBasicMaterial map={disc} transparent toneMapped={false} /></mesh>
      </group>
      <Box ink={ink} size={[0.16, 0.012, 0.07]} position={[0, 0.04, -0.16]} color="#d7ff1f" />
      <Cyl ink={ink} r={0.018} h={0.014} position={[-0.14, 0.04, 0.17]} color="#4dff88" />
    </group>
  );
  return (
    <group>
      <Box ink={ink} size={[1.24, 0.045, 0.56]} position={[0, 0.79, 0.62]} color="#18181b" />
      <Box ink={ink} size={[1.18, 0.77, 0.05]} position={[0, 0.385, 0.84]} color="#18181b" />
      <mesh position={[0, 0.42, 0.868]} rotation-z={0.06}><planeGeometry args={[0.72, 0.427]} /><meshBasicMaterial map={tag} transparent toneMapped={false} /></mesh>
      {deck(0.4, a)}
      {deck(-0.4, b)}
      <group position={[0, 0.85, 0.62]}>
        <Box ink={ink} size={[0.32, 0.085, 0.42]} color="#64646f" />
        {[-0.1, 0, 0.1].map((x) => [-0.12, -0.05].map((z) => <Cyl key={`${x}${z}`} ink={ink} r={0.018} h={0.03} position={[x, 0.055, z]} color="#fff" />))}
        {[-0.1, 0.1].map((x, k) => <Box key={x} ink={ink} size={[0.036, 0.024, 0.022]} position={[x, 0.052, 0.07 + k * 0.05]} color="#ffe600" r={0.004} />)}
        {Array.from({ length: 12 }, (_, i) => <mesh key={i} position={[i < 6 ? -0.03 : 0.03, 0.045, 0.03 + (i % 6) * 0.026]} rotation-x={-Math.PI / 2}><planeGeometry args={[0.03, 0.017]} /><meshBasicMaterial ref={(m) => { if (m) leds.current[i] = m; }} toneMapped={false} /></mesh>)}
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------- exports */
export function SoftwareScene({ className }: { className?: string }) {
  const still = useStill();
  return (
    <Stage className={className} label="DLM! coding at an old school desktop computer" cam={{ from: [0.9, 2.65, 5.4], at: [0.58, 0.66, 0], fov: 20.5 }} focus={[0.5, 0.6, 0]} sun={[1.7, 5, 1.9]}>
      <Dlm action="sit" look={0.3} still={still} rotation={[0, Math.PI / 2, 0]} position={[-0.02, 0, 0.04]} />
      <Desk />
    </Stage>
  );
}
export function DesignScene({ className }: { className?: string }) {
  return (
    <Stage className={className} label="DLM! painting the Mona Lisa on an easel" cam={{ from: [0.6, 2.7, 5.4], at: [0.17, 0.77, 0], fov: 20 }} focus={[0.2, 0.7, 0]} sun={[1.7, 5, 1.9]}>
      <Painter />
    </Stage>
  );
}
export function MusicScene({ className }: { className?: string }) {
  const still = useStill();
  return (
    <Stage className={className} label="DLM! behind the decks with his hand up" cam={{ from: [-1.5, 2.9, 5.6], at: [0, 0.68, 0.3], fov: 21 }} focus={[0, 0.62, 0.35]} sun={[1.7, 5, 1.9]}>
      <Dlm action="dj" look={0.6} still={still} />
      <Decks />
    </Stage>
  );
}
