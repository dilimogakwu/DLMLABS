"use client";
import * as THREE from "three";
import { Component, Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";

export function useInView<T extends HTMLElement>(margin = "120px") {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  const [inView, setIn] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { setIn(e.isIntersecting); if (e.isIntersecting) setSeen(true); }, { rootMargin: margin });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, [margin]);
  return { ref, inView, seen };
}

export function useStill() {
  const [still, set] = useState(false);
  useEffect(() => { const m = matchMedia("(prefers-reduced-motion: reduce)"); const f = () => set(m.matches); f(); m.addEventListener("change", f); return () => m.removeEventListener("change", f); }, []);
  return still;
}

export type Cam = { from: [number, number, number]; at: [number, number, number]; fov: number };

function Aim({ from, at, fov }: Cam) {
  const { camera, size, invalidate } = useThree();
  useEffect(() => {
    const c = camera as THREE.PerspectiveCamera;
    c.position.set(...from); c.fov = fov; c.near = 0.5; c.far = 30; c.lookAt(...at); c.updateProjectionMatrix(); invalidate();
  }, [camera, size, invalidate, fov, ...from, ...at]);
  return null;
}

/** If WebGL or the model fails, leave the space empty instead of losing the page. */
class Guard extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

/** One transparent canvas that only mounts near the viewport and stops drawing when it leaves. */
export function Stage({ cam, sun = [2.6, 3.2, 1.2], shadow = 1, className, children, label }: { cam: Cam; sun?: [number, number, number]; shadow?: number; className?: string; children: React.ReactNode; label: string }) {
  const { ref, inView, seen } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={className} role="img" aria-label={label}>
      {seen && (
        <Guard><Canvas flat dpr={[1, 1.75]} shadows={{ type: THREE.PCFShadowMap }} frameloop={inView ? "always" : "never"} gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }} style={{ pointerEvents: "none" }}>
          <Aim {...cam} />
          <ambientLight intensity={1.5} />
          <directionalLight position={sun} intensity={2.4} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-2} shadow-camera-right={2} shadow-camera-top={2.4} shadow-camera-bottom={-2} shadow-camera-near={0.1} shadow-camera-far={9} shadow-bias={-0.0006} />
          <mesh rotation-x={-Math.PI / 2} receiveShadow><planeGeometry args={[14, 14]} /><shadowMaterial color="#000" opacity={shadow} toneMapped={false} /></mesh>
          <Suspense fallback={null}>{children}</Suspense>
        </Canvas></Guard>
      )}
    </div>
  );
}
