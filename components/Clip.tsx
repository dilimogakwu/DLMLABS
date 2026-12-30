"use client";
import { useEffect, useRef } from "react";
import { useStill } from "./Stage";
import { poster, preview } from "@/lib/asset";

/** Poster first; the video only downloads and plays while it is on screen. */
export function Clip({ file, type = "video", alt = "" }: { file: string; type?: "video" | "image"; alt?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const still = useStill();
  useEffect(() => {
    const e = ref.current;
    if (!e || still) return;
    const o = new IntersectionObserver(([x]) => { if (x.isIntersecting) e.play().catch(() => {}); else e.pause(); }, { threshold: 0.25 });
    o.observe(e);
    return () => { o.disconnect(); e.pause(); };
  }, [still]);
  if (type === "image") return <img src={poster(file)} alt={alt} loading="lazy" draggable={false} />;
  return <video ref={ref} src={preview(file)} poster={poster(file)} muted loop playsInline preload="none" aria-label={alt} />;
}
