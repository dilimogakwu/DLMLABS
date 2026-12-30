"use client";
import { useEffect, useRef } from "react";
import { useStill } from "./Stage";
import { poster, preview } from "@/lib/asset";

/** Poster first; the video only downloads and plays while it is on screen, and never during a page change. */
export function Clip({ file, type = "video", alt = "", wait = 450 }: { file: string; type?: "video" | "image"; alt?: string; wait?: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const still = useStill();
  useEffect(() => {
    const e = ref.current;
    if (!e || still) return;
    let id = 0;
    const o = new IntersectionObserver(([x]) => { clearTimeout(id); if (x.isIntersecting) id = window.setTimeout(() => e.play().catch(() => {}), wait); else e.pause(); }, { threshold: 0.25 });
    o.observe(e);
    return () => { clearTimeout(id); o.disconnect(); e.pause(); };
  }, [still, wait]);
  if (type === "image") return <img src={poster(file)} alt={alt} loading="lazy" decoding="async" draggable={false} />;
  return <video ref={ref} src={preview(file)} poster={poster(file)} muted loop playsInline preload="none" aria-label={alt} />;
}
