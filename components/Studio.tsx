"use client";
import * as THREE from "three";
import { Component, Suspense, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { Canvas, createPortal, useFrame, useThree } from "@react-three/fiber";
import { stages, StageContext, type Entry } from "./Stage";
import { Box, Cyl, useInkMaterial } from "./ink";
import { Dlm } from "./Dlm";

/**
 * One WebGL renderer for the whole site. It lives in the layout, so changing page never rebuilds the context,
 * re-uploads DLM! or recompiles shaders. Each visible Stage is drawn here, then copied to its own canvas.
 */
const EMPTY: Entry[] = [];
const useStages = () => useSyncExternalStore((f) => { stages.subs.add(f); return () => stages.subs.delete(f); }, () => stages.list, () => EMPTY);

class Guard extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

/** Mounted once a scene's assets are in: compile off the main path, then allow drawing. */
function Ready({ e, scene, camera }: { e: Entry; scene: THREE.Scene; camera: THREE.Camera }) {
  const gl = useThree((s) => s.gl);
  useEffect(() => { let on = true; gl.compileAsync(scene, camera).catch(() => {}).then(() => { if (on) e.ready = true; }); return () => { on = false; }; }, [e, gl, scene, camera]);
  return null;
}

/** Solid black shadow whose blurred edge is cut to a clean one-pixel line, so it stays sharp at any size. */
const floor = new THREE.ShadowMaterial({ color: "#000", opacity: 1, toneMapped: false });
floor.onBeforeCompile = (s) => {
  const line = "gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );";
  if (!s.fragmentShader.includes(line)) console.warn("shadow edge patch no longer matches three.js");
  s.fragmentShader = s.fragmentShader.replace(line, "float m = 1.0 - getShadowMask(); float e = fwidth( m ) * 0.75 + 1e-4; gl_FragColor = vec4( color, opacity * smoothstep( 0.5 - e, 0.5 + e, m ) );");
};

/** The shadow map covers only the performer and props, so none of it is wasted on empty floor. */
const REACH = 1.2;
function Sun({ sun, focus, w }: { sun: Entry["sun"]; focus: Entry["focus"]; w: number }) {
  const target = useMemo(() => new THREE.Object3D(), []);
  target.position.set(...focus); target.updateMatrixWorld();
  // Small scenes and phones do not need the big map, and three of them can be on screen at once.
  const map = w < 760 ? 1024 : 2048;
  return <directionalLight key={map} target={target} position={[focus[0] + sun[0], focus[1] + sun[1], focus[2] + sun[2]]} intensity={2.4} castShadow shadow-mapSize={[map, map]} shadow-radius={1.6} shadow-camera-left={-REACH} shadow-camera-right={REACH} shadow-camera-top={REACH} shadow-camera-bottom={-REACH} shadow-camera-near={0.1} shadow-camera-far={9} shadow-bias={-0.0004} />;
}

const buffer = { w: 0, h: 0 };
function View({ e, once }: { e: Entry; once?: boolean }) {
  const [scene] = useState(() => new THREE.Scene());
  const [camera] = useState(() => new THREE.PerspectiveCamera());
  const { cam, w, h } = e;
  useEffect(() => { camera.position.set(...cam.from); camera.fov = cam.fov; camera.near = 0.5; camera.far = 30; camera.aspect = w / Math.max(1, h); camera.lookAt(...cam.at); camera.updateProjectionMatrix(); }, [camera, w, h, cam.fov, ...cam.from, ...cam.at]);
  useFrame(({ gl }) => {
    if (!e.live || !e.ready || !w || !h) return;
    const k = Math.min(devicePixelRatio || 1, 1.75), W = Math.round(w * k), H = Math.round(h * k);
    // The drawing buffer only ever grows, so switching between stages never reallocates it.
    if (W > buffer.w || H > buffer.h) { buffer.w = Math.max(buffer.w, W); buffer.h = Math.max(buffer.h, H); gl.setPixelRatio(1); gl.setSize(buffer.w, buffer.h, false); }
    gl.setViewport(0, 0, W, H); gl.setScissor(0, 0, W, H); gl.setScissorTest(true);
    gl.render(scene, camera);
    if (once) e.live = false;
    const c = e.canvas;
    if (!c) return;
    if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
    const g = c.getContext("2d")!;
    g.globalCompositeOperation = "copy";
    g.drawImage(gl.domElement, 0, buffer.h - H, W, H, 0, 0, W, H);
  }, 1);
  const size = useMemo(() => ({ width: w || 1, height: h || 1, top: 0, left: 0 }), [w, h]);
  return createPortal(
    <StageContext.Provider value={e}>
      <ambientLight intensity={1.5} />
      <Sun sun={e.sun} focus={e.focus} w={w} />
      <mesh rotation-x={-Math.PI / 2} receiveShadow material={floor}><planeGeometry args={[14, 14]} /></mesh>
      <Suspense fallback={null}>{e.children}<Ready e={e} scene={scene} camera={camera} /></Suspense>
    </StageContext.Provider>, scene, { camera, size });
}

/** Draws one tiny frame with every kind of material, then stays mounted so the shaders are never thrown away. */
function Kit() {
  const ink = useInkMaterial(2);
  const map = useMemo(() => { const t = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; }, []);
  return <><Dlm action="idle" /><Box ink={ink} size={[0.1, 0.1, 0.1]} /><Cyl ink={ink} r={0.1} h={0.1} /><mesh><planeGeometry /><meshBasicMaterial map={map} transparent toneMapped={false} /></mesh><mesh><planeGeometry /><meshBasicMaterial map={map} toneMapped={false} /></mesh><mesh><planeGeometry /><meshBasicMaterial toneMapped={false} /></mesh></>;
}
const kit: Entry = { id: 0, canvas: null, w: 64, h: 64, live: true, ready: false, cam: { from: [0, 1, 5], at: [0, 0.7, 0], fov: 20 }, sun: [1, 3, 1], focus: [0, 0.7, 0], children: <Kit /> };

export function Studio() {
  const list = useStages();
  const [on, setOn] = useState(false);
  // Pages without 3D still warm it up once they are idle, so the next page is ready.
  useEffect(() => { if (list.length) { setOn(true); return; } const id = setTimeout(() => setOn(true), 1800); return () => clearTimeout(id); }, [list.length]);
  const [warm, setWarm] = useState(true);
  useEffect(() => { if (!on) return; const id = setTimeout(() => setWarm(false), 6000); return () => clearTimeout(id); }, [on]);
  if (!on) return null;
  const busy = warm || list.some((e) => e.live);
  return (
    <Guard>
      <div aria-hidden style={{ position: "fixed", left: -8, top: 0, width: 4, height: 4, opacity: 0, pointerEvents: "none" }}>
        <Canvas flat dpr={1} shadows={{ type: THREE.PCFShadowMap }} frameloop={busy ? "always" : "never"} gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}>
          <View e={kit} once />
          {list.map((e) => <View key={e.id} e={e} />)}
        </Canvas>
      </div>
    </Guard>
  );
}
