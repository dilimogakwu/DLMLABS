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
/* A stylised Mona Lisa in five layers, each laid down with the brush strokes that follow it. Drawn on a 256 x 320 sheet. */
type G = CanvasRenderingContext2D;
type XY = [number, number];
const shape = (g: G, fill: string | CanvasGradient, d: string) => { g.fillStyle = fill; g.fill(new Path2D(d)); };
const pen = (g: G, c: string, w: number, d: string) => { g.strokeStyle = c; g.lineWidth = w; g.stroke(new Path2D(d)); };
const fade = (g: G, y0: number, y1: number, ...c: string[]) => { const l = g.createLinearGradient(0, y0, 0, y1); c.forEach((s, i) => l.addColorStop(i / (c.length - 1), s)); return l; };
/** Back-and-forth rows that cover the sheet without gaps. */
const rows = (x0: number, x1: number, y0: number, y1: number, n: number): XY[] => Array.from({ length: n }, (_, i) => { const y = y0 + ((y1 - y0) * i) / (n - 1); return (i % 2 ? [[x1, y], [x0, y]] : [[x0, y], [x1, y]]) as XY[]; }).flat();
const LAYERS: { w: number; path: XY[]; draw: (g: G) => void }[] = [
  { w: 50, path: rows(6, 250, 18, 304, 8), draw: (g) => {
    shape(g, fade(g, 0, 170, "#86a596", "#b9bd8c", "#dcc27c"), "M0 0H256V320H0Z");
    shape(g, "#7f9c93", "M0 78L16 58L30 74L46 44L62 70L78 60L98 92V130H0ZM158 88L178 60L192 74L210 46L228 66L242 54L256 70V130H158Z");
    shape(g, "#5f8079", "M0 104L22 90L50 108L84 98V150H0ZM168 104L196 88L222 102L256 86V150H168Z");
    shape(g, "#a9b98f", "M0 128Q40 116 90 132V170H0ZM166 124Q210 112 256 122V160H166Z");
    shape(g, "#8a7a45", "M0 150Q46 138 96 158V262H0ZM160 146Q206 134 256 150V262H160Z");
    pen(g, "#d8b36a", 8, "M2 214Q50 200 40 184T62 158Q74 148 58 140"); pen(g, "#6f9a98", 6, "M256 132Q222 136 212 146T186 160");
    pen(g, "#6b5a34", 4, "M196 168Q210 154 224 168Q238 154 252 168"); shape(g, "#5b4422", "M0 236H256V320H0Z"); shape(g, "#77592c", "M0 236H256V243H0Z");
  } },
  { w: 34, path: [[126, 40], [92, 62], [160, 60], [84, 96], [170, 96], [80, 134], [174, 136], [82, 166], [172, 168], [126, 150]], draw: (g) => shape(g, fade(g, 36, 180, "#2b190e", "#3d2413", "#24150c"), "M126 38C90 38 80 70 80 100C80 132 70 150 72 178L98 184L156 184L182 178C184 150 173 132 173 100C173 70 162 38 126 38Z") },
  { w: 44, path: [[92, 172], [166, 172], [62, 202], [194, 204], [44, 238], [212, 240], [36, 276], [220, 278], [40, 306], [218, 308]], draw: (g) => {
    shape(g, fade(g, 160, 320, "#3b3a22", "#2a2817", "#1b1a10"), "M96 164C66 176 44 196 36 238C28 278 26 300 28 320H228C230 296 226 268 218 236C208 196 188 176 158 164Z");
    shape(g, "#8a5f24", "M40 232C30 262 26 292 32 312L92 306L84 268ZM216 232C226 262 230 292 224 312L166 306L176 268Z");
    for (let i = 0; i < 5; i++) { pen(g, "#b98838", 2.4, `M${42 + i * 9} ${250 + i * 4}Q${38 + i * 10} 280 ${44 + i * 10} 308`); pen(g, "#b98838", 2.4, `M${214 - i * 9} ${250 + i * 4}Q${218 - i * 10} 280 ${212 - i * 10} 308`); }
  } },
  { w: 28, path: [[112, 62], [142, 64], [106, 84], [148, 88], [108, 108], [144, 112], [118, 128], [138, 140], [104, 166], [156, 166], [96, 182], [160, 184], [126, 202], [186, 268], [150, 262], [174, 284], [120, 276], [84, 286], [110, 298], [150, 296]], draw: (g) => {
    shape(g, fade(g, 120, 208, "#d29a58", "#e8b870", "#dba35c"), "M110 118L108 150C96 162 88 168 86 180Q126 226 168 180C166 168 156 162 146 150L143 118Z");
    shape(g, fade(g, 50, 132, "#efc684", "#eec07b", "#d99e58"), "M126 50C104 50 98 72 99 92C100 114 112 133 126 133C141 133 153 114 154 92C155 72 148 50 126 50Z");
    shape(g, "#c98d4c", "M154 92C153 114 141 133 126 133C139 124 145 110 146 92Z");
    shape(g, "#e6b46c", "M190 262C168 250 140 254 116 266L88 276C78 281 80 291 92 291L128 288C156 290 178 288 192 280Z"); shape(g, "#efc27c", "M68 280C84 270 108 274 128 280L160 284C170 287 168 296 158 297L116 303C94 306 72 302 64 296Z");
  } },
  { w: 20, path: [[104, 84], [120, 86], [134, 86], [150, 84], [127, 104], [114, 118], [140, 118], [98, 66], [126, 50], [156, 68], [94, 150], [126, 200], [160, 152], [172, 196], [84, 200], [96, 284], [150, 292], [160, 270]], draw: (g) => {
    g.lineCap = "round";
    for (const x of [113, 139]) { shape(g, "#fff3d6", `M${x - 8} 86Q${x} 79 ${x + 8} 86Q${x} 91 ${x - 8} 86Z`); g.fillStyle = "#2a1608"; g.beginPath(); g.arc(x + 1.5, 85.6, 3.3, 0, 7); g.fill(); pen(g, "#5a3315", 1.8, `M${x - 8.5} 86Q${x} 78 ${x + 8.5} 86`); pen(g, "#b67c40", 1.6, `M${x - 7} 93Q${x} 96 ${x + 7} 92`); pen(g, "#c58d4e", 2, `M${x - 9} 76Q${x} 71 ${x + 9} 76`); }
    pen(g, "#ad7238", 2, "M130 84Q131 98 133 103Q128 108 121 104"); pen(g, "#8c4526", 2.6, "M112 116Q126 122 142 113"); pen(g, "#b5653c", 2, "M118 121Q127 125 136 120");
    pen(g, "#1c0f07", 5, "M126 46C104 48 97 68 96 96Q92 130 86 160"); pen(g, "#1c0f07", 5, "M126 46C148 48 157 68 158 96Q162 130 168 160"); pen(g, "#6b4a2a", 1.6, "M100 58Q126 42 153 58");
    pen(g, "#c9973f", 3, "M86 181Q126 226 168 181"); for (let i = 0; i < 8; i++) pen(g, "#5b562f", 1.8, `M${74 + i * 15} ${196 + Math.abs(i - 3.5) * -3 + 22}Q${78 + i * 14} 232 ${76 + i * 14} 252`);
    for (let i = 0; i < 4; i++) { pen(g, "#a86f35", 1.7, `M${92 - i * 1} ${277 + i * 4}L${112 - i} ${274 + i * 4}`); pen(g, "#a86f35", 1.7, `M${136 + i * 2} ${284 + i * 4}L${160 - i} ${286 + i * 3}`); }
  } },
];
const SEG = (() => {
  const out: { l: number; a: number; b: number; p: XY; q: XY }[] = []; let at = 0;
  LAYERS.forEach(({ path }, l) => { for (let i = 0; i < path.length - 1; i++) { const d = Math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1]); out.push({ l, a: at, b: at + d, p: path[i], q: path[i + 1] }); at += d; } at += 60; });
  return { out, total: at };
})();

const CAN = { w: 0.5, h: 0.625, pos: new THREE.Vector3(0.42, 1.03, 0.14), yaw: -0.62, tilt: -0.1 };

function useEasel(yaw: number) {
  const tex = useCanvasTexture(512, 640);
  const face = useMemo(() => { const o = new THREE.Object3D(); o.position.copy(CAN.pos); o.rotation.set(CAN.tilt, CAN.yaw, 0, "YXZ"); o.updateMatrixWorld(); return o; }, []);
  const st = useRef({ at: SEG.total * 0.55, drawn: 0, tip: new THREE.Vector3(), k: 0 });
  // Each finished layer becomes the "paint" its strokes are drawn with.
  const paint = useMemo(() => LAYERS.map((l) => { const c = document.createElement("canvas"); c.width = 512; c.height = 640; const g = c.getContext("2d")!; g.scale(2, 2); l.draw(g); const p = g.createPattern(c, "no-repeat")!; p.setTransform(new DOMMatrix().scale(0.5)); return p; }), []);
  const reset = () => { tex.g.setTransform(2, 0, 0, 2, 0, 0); tex.g.fillStyle = "#fffdf6"; tex.g.fillRect(0, 0, 256, 320); st.current.drawn = 0; };
  useMemo(reset, [tex]);
  const step = (dt: number, still: boolean) => {
    const c = st.current;
    if (!still) c.at += Math.min(dt, 0.05) * 330;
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
        <Cyl ink={ink} r={0.009} h={0.22} position={[0, 0.03, 0]} color="#ffe600" />
        <Cyl ink={ink} r={0.013} h={0.03} position={[0, 0.15, 0]} color="#ddd" />
        <Cyl ink={ink} r={0.006} r2={0.015} h={0.04} position={[0, 0.18, 0]} color="#7a3b12" />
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
/** Fist to bristle tip, and wrist to fist. */
const BRUSH = 0.2, FIST = 0.075;

function Painter() {
  const still = useStill();
  const yaw = 1.0, e = useEasel(yaw);
  const brush = useRef<THREE.Group>(null), pal = useRef<THREE.Group>(null), tip = useRef(new THREE.Vector3()), dt = useRef(0.016);
  const tmp = useMemo(() => ({ a: new THREE.Vector3(), b: new THREE.Vector3(), d: new THREE.Vector3() }), []);
  useTick((_, d) => { dt.current = d; }, -1);
  return (
    <>
      <Dlm action="paint" look={0.35} still={still} rotation={[0, yaw, 0]} position={[-0.2, 0, 0]}
        tweak={(p, _t, m) => {
          tip.current.copy(e.step(dt.current, still));
          const h = m.parent!.worldToLocal(tmp.a.copy(tip.current));
          // Wrist, fist and brush make one straight reach from the shoulder to the paint.
          const s = tmp.b.set(-0.15, 1.12, 0.24), dir = tmp.d.copy(s).sub(h).normalize();
          h.addScaledVector(dir, BRUSH + FIST);
          // If that is further than his arm, he leans his hips over so the brush never leaves his hand.
          const far = h.distanceTo(s) - 0.36;
          if (far > 0) { const e = s.sub(h).normalize().multiplyScalar(-far); p.hip[0] += e.x; p.hip[2] += e.z; p.hip[1] += Math.min(0, e.y); }
          p.hR = [h.x, h.y, h.z];
          p.head[0] += (1.12 - h.y) * 0.45;
        }}
        onFrame={(rig: DlmRig, m) => {
          // The grip is fixed in the fist; only the brush's angle follows the canvas.
          const grip = rig.wrist("Right", tmp.a).add(tmp.d.set(-FIST, 0, 0).applyQuaternion(rig.forearm("Right")));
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
        {Array.from({ length: 12 }, (_, i) => <mesh key={i} position={[i < 6 ? -0.03 : 0.03, 0.045, 0.16 - (i % 6) * 0.026]} rotation-x={-Math.PI / 2}><planeGeometry args={[0.03, 0.017]} /><meshBasicMaterial ref={(m) => { if (m) leds.current[i] = m; }} toneMapped={false} /></mesh>)}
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
    <Stage className={className} label="DLM! painting a landscape on an easel" cam={{ from: [0.6, 2.7, 5.4], at: [0.17, 0.77, 0], fov: 20 }} focus={[0.2, 0.7, 0]} sun={[1.7, 5, 1.9]}>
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
