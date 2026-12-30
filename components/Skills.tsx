"use client";
import { Fragment, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue } from "motion/react";
import { skills } from "@/lib/skills";
import { projectById } from "@/lib/projects";
import { asset } from "@/lib/asset";
import { Clip } from "./Clip";
import { useStill } from "./Stage";

export function Skills() {
  const box = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState<number | null>(null);
  // Follows the cursor without re-rendering the words.
  const x = useMotionValue(0), y = useMotionValue(0);
  const place = (px: number, py: number) => { x.set(Math.max(12, Math.min(px + 22, innerWidth - 292))); y.set(Math.max(12, Math.min(py + 22, innerHeight - 360))); };
  const [shown, setShown] = useState(false);
  useEffect(() => { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); o.disconnect(); } }, { threshold: 0.15 }); o.observe(box.current!); return () => o.disconnect(); }, []);
  const p = on == null ? null : projectById(skills[on].work!);
  return (
    <div className={shown ? "skills in" : "skills"} ref={box}>
      {skills.map((s, i) => (
        <Fragment key={s.text}><span className="skw">
          <button className={`skill${s.serif ? " serif" : ""}${on === i ? " on" : ""}`} aria-label={s.text}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") { place(e.clientX, e.clientY); setOn(i); } }}
            onPointerMove={(e) => { if (e.pointerType === "mouse") place(e.clientX, e.clientY); }}
            onPointerLeave={(e) => { if (e.pointerType === "mouse") setOn(null); }}
            onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) { const r = e.currentTarget.getBoundingClientRect(); place(r.left, r.bottom); setOn(i); } }}
            onBlur={() => setOn(null)}
            onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); if (matchMedia("(pointer: coarse)").matches) { place(r.left, r.bottom); setOn(on === i ? null : i); } }}>
            <span aria-hidden className="word" style={{ "--n": i } as React.CSSProperties}>{[...s.text].map((c, k) => <span key={k} className="ch" style={{ "--i": k } as React.CSSProperties}>{c === " " ? "\u00a0" : c}</span>)}</span>
          </button>
          {i < skills.length - 1 ? "," : "."}</span>{" "}
        </Fragment>
      ))}
      <Snip c="r" w="14%" l="100%" t="-24%" r={7} box={box} d={0.5}><Clip file="Phone Spread 1080 by 1350" /></Snip>
      <Snip w="13%" l="87%" t="25%" r={-6} box={box} d={0.8}><img src={asset("/art/disc.webp")} alt="DOOMSCROLLERS disc" /></Snip>
      <Snip w="205px" l="84%" t="67%" r={4} box={box} d={1.1}><div className="note">I&rsquo;m Dilim. I make the picture, the sound and the code, so everything here comes out of one head. Drag me around.</div></Snip>
      <Snip w="12%" l="68%" t="80%" r={-9} box={box} d={1.3}><img src={asset("/art/pinky.webp")} alt="Pink character sticker" /></Snip>
      <AnimatePresence>
        {p && (
          <motion.div className="peek" key={p.id} style={{ x, y }} initial={{ opacity: 0, scale: 0.7, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: -3 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.18 }}>
            <Clip file={p.file} type={p.type} wait={120} /><span>{p.title}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Snip({ children, w, l, t, r, c = "", box, d }: { children: React.ReactNode; w: string; l: string; t: string; r: number; c?: string; box: React.RefObject<HTMLDivElement | null>; d: number }) {
  const still = useStill();
  return (
    <motion.div className={"snip " + c} style={{ width: w, left: l, top: t, rotate: r }} drag dragConstraints={box} dragElastic={0.2} dragMomentum={false} initial={still ? false : { opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16, delay: d }} whileHover={{ scale: 1.08, rotate: r * -0.6 }} whileDrag={{ scale: 1.12 }}>
      {children}
    </motion.div>
  );
}
