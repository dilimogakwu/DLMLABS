"use client";
import { useEffect, useState } from "react";

type IOSOrientation = { requestPermission?: () => Promise<string> };
const listeners = new Set<() => void>();

/** Things that lean with the pointer. Only the ones on screen are updated, so a mouse move never restyles the page. */
const seen = new Set<HTMLElement>();
let watch: IntersectionObserver | undefined;
export const tiltRef = (el: HTMLElement | null) => {
  if (!el) return;
  watch ??= new IntersectionObserver((l) => l.forEach((e) => { const t = e.target as HTMLElement; t.classList.toggle("live", e.isIntersecting); if (e.isIntersecting) seen.add(t); else seen.delete(t); }), { rootMargin: "80px" });
  watch.observe(el);
  return () => { watch!.unobserve(el); seen.delete(el); };
};

/** Feeds --rx / --ry (-1..1) from the mouse, or from the gyroscope on phones. */
export function Tilt() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, b0: number | null = null;
    const tick = () => {
      x += (tx - x) * 0.12; y += (ty - y) * 0.12;
      for (const e of seen) { e.style.setProperty("--rx", x.toFixed(3)); e.style.setProperty("--ry", y.toFixed(3)); }
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.004 ? requestAnimationFrame(tick) : 0;
    };
    const go = (nx: number, ny: number) => { tx = Math.max(-1, Math.min(1, nx)); ty = Math.max(-1, Math.min(1, ny)); if (!raf) raf = requestAnimationFrame(tick); };
    const move = (e: PointerEvent) => { if (e.pointerType === "mouse") go((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1); };
    const gyro = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      b0 ??= e.beta; b0 += (e.beta - b0) * 0.01; // re-centre slowly on however the phone is held
      go(e.gamma / 24, (e.beta - b0) / 20);
    };
    const on = () => window.addEventListener("deviceorientation", gyro);
    addEventListener("pointermove", move, { passive: true });
    if (!(window.DeviceOrientationEvent as unknown as IOSOrientation)?.requestPermission) on();
    listeners.add(on);
    return () => { removeEventListener("pointermove", move); removeEventListener("deviceorientation", gyro); listeners.delete(on); cancelAnimationFrame(raf); };
  }, []);
  return null;
}

/** iOS only shows motion data after a tap. */
export function GyroButton() {
  const [show, set] = useState(false);
  useEffect(() => set(!!(window.DeviceOrientationEvent as unknown as IOSOrientation)?.requestPermission && matchMedia("(pointer: coarse)").matches), []);
  if (!show) return null;
  return <button className="btn gyro" onClick={async () => { const r = await (window.DeviceOrientationEvent as unknown as IOSOrientation).requestPermission!().catch(() => "denied"); if (r === "granted") listeners.forEach((f) => f()); set(false); }}>Tilt with my phone</button>;
}
