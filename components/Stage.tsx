"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useFrame, type RenderCallback } from "@react-three/fiber";

export function useStill() {
  const [still, set] = useState(false);
  useEffect(() => { const m = matchMedia("(prefers-reduced-motion: reduce)"); const f = () => set(m.matches); f(); m.addEventListener("change", f); return () => m.removeEventListener("change", f); }, []);
  return still;
}

export type Cam = { from: [number, number, number]; at: [number, number, number]; fov: number };
export type Entry = {
  id: number; canvas: HTMLCanvasElement | null; w: number; h: number; live: boolean; ready: boolean;
  cam: Cam; sun: [number, number, number]; focus: [number, number, number]; children: React.ReactNode;
};

/** Stages on the current page, drawn by the one renderer in <Studio>. */
export const stages = {
  list: [] as Entry[], subs: new Set<() => void>(), next: 1,
  set(list: Entry[]) { this.list = list; this.subs.forEach((f) => f()); },
  touch() { this.set([...this.list]); },
};
export const StageContext = createContext<{ live: boolean }>({ live: true });
/** useFrame that rests while its stage is off screen. */
export function useTick(fn: RenderCallback, priority = 0) {
  const s = useContext(StageContext);
  useFrame((a, b, c) => { if (s.live) fn(a, b, c); }, priority);
}

/** A spot on the page for a 3D scene. It is a plain 2D canvas the shared renderer copies into. */
export function Stage({ cam, sun = [2.6, 3.2, 1.2], focus = [0, 0.7, 0], className, children, label }: { cam: Cam; sun?: [number, number, number]; /** Middle of the area that casts shadows. */
  focus?: [number, number, number]; className?: string; children: React.ReactNode; label: string }) {
  const box = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), entry = useRef<Entry>(null);
  useEffect(() => {
    const e: Entry = (entry.current = { id: stages.next++, canvas: canvas.current, w: 0, h: 0, live: false, ready: false, cam, sun, focus, children });
    let added = false;
    const ro = new ResizeObserver(([r]) => { e.w = Math.round(r.contentRect.width); e.h = Math.round(r.contentRect.height); if (added) stages.touch(); });
    const io = new IntersectionObserver(([r]) => { e.live = r.isIntersecting; if (e.live && !added) { added = true; stages.set([...stages.list, e]); } else if (added) stages.touch(); }, { rootMargin: "120px" });
    ro.observe(box.current!); io.observe(box.current!);
    return () => { ro.disconnect(); io.disconnect(); e.live = false; stages.set(stages.list.filter((x) => x !== e)); };
    // The entry is created once; later prop changes are copied in below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { const e = entry.current!; if (e.children === children) return; Object.assign(e, { cam, sun, focus, children }); if (stages.list.includes(e)) stages.touch(); });
  return <div ref={box} className={className} role="img" aria-label={label}><canvas ref={canvas} style={{ width: "100%", height: "100%", display: "block", pointerEvents: "none" }} /></div>;
}
