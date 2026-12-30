"use client";
import { Fragment, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { skills } from "@/lib/skills";
import { projectById } from "@/lib/projects";
import { asset } from "@/lib/asset";
import { Clip } from "./Clip";
import { useStill } from "./Stage";

export function Skills() {
  const still = useStill();
  const box = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState<number | null>(null);
  const [at, setAt] = useState({ x: 0, y: 0 });
  const place = (x: number, y: number) => setAt({ x: Math.max(12, Math.min(x + 22, innerWidth - 292)), y: Math.max(12, Math.min(y + 22, innerHeight - 360)) });
  const p = on == null ? null : projectById(skills[on].work!);
  return (
    <div className="skills" ref={box}>
      {skills.map((s, i) => (
        <Fragment key={s.text}><span className="skw">
          <button className={`skill${s.serif ? " serif" : ""}${on === i ? " on" : ""}`} aria-label={s.text}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") { place(e.clientX, e.clientY); setOn(i); } }}
            onPointerMove={(e) => { if (e.pointerType === "mouse") place(e.clientX, e.clientY); }}
            onPointerLeave={(e) => { if (e.pointerType === "mouse") setOn(null); }}
            onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) { const r = e.currentTarget.getBoundingClientRect(); place(r.left, r.bottom); setOn(i); } }}
            onBlur={() => setOn(null)}
            onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); if (matchMedia("(pointer: coarse)").matches) { place(r.left, r.bottom); setOn(on === i ? null : i); } }}>
            <motion.span aria-hidden style={{ display: "inline-block" }} initial={still ? false : "off"} whileInView="on" viewport={{ once: true }} transition={{ staggerChildren: 0.022, delayChildren: i * 0.09 }}>
              {[...s.text].map((c, k) => (
                <motion.span key={k} style={{ display: "inline-block" }} variants={{ off: { opacity: 0, y: "0.7em", rotate: s.serif ? 14 : -10 }, on: { opacity: 1, y: 0, rotate: 0, transition: { type: "spring", stiffness: 420, damping: 24 } } }}>
                  <span className="ch" style={{ "--i": k } as React.CSSProperties}>{c === " " ? "\u00a0" : c}</span>
                </motion.span>
              ))}
            </motion.span>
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
          <motion.div className="peek" key={p.id} style={{ x: at.x, y: at.y }} initial={{ opacity: 0, scale: 0.7, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: -3 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.18 }}>
            <Clip file={p.file} type={p.type} /><span>{p.title}</span>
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
