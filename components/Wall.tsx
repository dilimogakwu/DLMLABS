"use client";
import { useMemo, useState } from "react";
import { projects, type Project } from "@/lib/projects";
import { asset, poster } from "@/lib/asset";
import { Clip } from "./Clip";
import { GyroButton, tiltRef } from "./Tilt";
import { Sheet } from "./Sheet";

const TAGS = ["#ff2f92", "#d7ff1f", "#ffe600", "#5cc8ff"];
const STAR = "M52 4 58 36 86 14 68 44 98 50 67 58 84 88 55 67 47 97 41 66 12 84 31 56 2 47 33 40 17 11 43 33Z";

function Poster({ p, i, open }: { p: Project; i: number; open: () => void }) {
  // Extra tilt towards the cursor while it is over this card.
  const move = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--hx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(2));
    e.currentTarget.style.setProperty("--hy", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(2));
  };
  const leave = (e: React.PointerEvent<HTMLButtonElement>) => { e.currentTarget.style.setProperty("--hx", "0"); e.currentTarget.style.setProperty("--hy", "0"); };
  const long = (l: string[]) => (Math.max(...l.map((s) => s.length)) > 8 ? " long" : "");
  return (
    <button ref={tiltRef} className="poster" onClick={open} onPointerMove={move} onPointerLeave={leave} aria-label={`${p.title}, ${p.category}`} style={{ "--tag": TAGS[i % TAGS.length] } as React.CSSProperties}>
      <span className="p" style={{ display: "block" }}>
        <span className="m"><Clip file={p.file} type={p.type} wait={450 + (i % 6) * 120} /></span>
        <span className="oval">@dlmlabs</span><span className="oval o2">@dlmlabs</span>
        <span className={"cut t" + long(p.top)}>{p.top.map((l) => <b key={l}>{l}</b>)}</span>
        <span className={"cut b" + long(p.bottom)}>{p.bottom.map((l) => <b key={l}>{l}</b>)}</span>
        <span className="tag one">{p.tags[0]}</span><span className="tag two">{p.tags[1]}</span>
        <svg className="star" viewBox="-8 -8 116 116" aria-hidden><path d={STAR} /></svg>
      </span>
    </button>
  );
}

const FILTERS = { All: () => true, "3D": (p: Project) => /3d|blender|anim|environment|character|digital/i.test(p.category + p.tags.join()), Motion: (p: Project) => p.type === "video", Stills: (p: Project) => p.type === "image" };

export function Wall() {
  const [f, setF] = useState<keyof typeof FILTERS>("All");
  const [cur, setCur] = useState<Project | null>(null);
  const list = useMemo(() => projects.filter(FILTERS[f]), [f]);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter work">{(Object.keys(FILTERS) as (keyof typeof FILTERS)[]).map((k) => <button key={k} aria-pressed={f === k} onClick={() => setF(k)}>{k}</button>)}</div>
      <GyroButton />
      <div className="wall">{list.map((p) => <Poster key={p.id} p={p} i={p.id} open={() => setCur(p)} />)}</div>
      <Sheet open={!!cur} label={cur?.title ?? ""} onClose={() => setCur(null)}>
        {cur && <>
          {cur.type === "video"
            ? <video className="media" src={asset(cur.src)} poster={poster(cur.file)} controls autoPlay loop playsInline />
            : <img className="media" src={asset(cur.src)} alt={cur.title} />}
          <div><h2>{cur.title}</h2><p className="meta">{cur.category}</p><p>{cur.description}</p></div>
        </>}
      </Sheet>
    </>
  );
}
