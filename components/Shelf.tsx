"use client";
import { useState } from "react";
import { apps, games, type App, type Game } from "@/lib/software";
import { asset } from "@/lib/asset";
import { tiltRef } from "./Tilt";
import { Sheet } from "./Sheet";

type Css = React.CSSProperties;

function Floppy({ a }: { a: App }) {
  const css = { "--body": a.body, "--label": a.label, "--ink": a.ink, "--fs": `${Math.min(21, 118 / a.title.length)}cqw` } as Css;
  return (
    <div className={`floppy tilt ${a.look}${a.id === "bassface" ? " pinkish" : ""}`} style={css} aria-hidden>
      <div className="slab" />
      <div className="face"><i className="hole" /><i className="hole" /><i className="arrow" /></div>
      <div className="shutter"><b>DLM! LABS</b><i>2HD</i></div>
      <div className="label">
        {a.look === "lined" && <><strong>{a.title}</strong><div className="row"><span>{a.kind}</span></div><div className="row"><span>{a.platform}</span></div><div className="band">Disk {a.no}</div></>}
        {a.look === "number" && <><div className="big">{a.no}</div><div className="stick"><strong>{a.title}</strong><span>{a.kind}</span></div></>}
        {a.look === "dark" && <><strong>{a.title}</strong><span>{a.kind}<br />{a.platform}</span></>}
        {a.look === "index" && <><header><span style={{ padding: 0, border: 0 }}>Disk</span>{a.no}</header><strong>{a.title}</strong><span>{a.kind}</span><span>{a.platform}</span></>}
      </div>
    </div>
  );
}

function Case({ g, tilt = true }: { g: Game; tilt?: boolean }) {
  return (
    <div className={tilt ? "case tilt" : "case"} style={{ "--spine": g.spine, "--sink": g.ink, "--z": g.zoom ?? 1 } as Css} aria-hidden>
      <div className="back" />
      <div className="rside" /><div className="top" />
      <div className="side">{g.title}</div>
      <div className="front">
        <div className="hinge" />
        <div className="art"><img src={asset(`/games/${g.art}.webp`)} alt="" loading="lazy" decoding="async" />{g.caption && <span className="cap">{g.title}</span>}</div>
        <div className="gloss" />
      </div>
    </div>
  );
}

/** One thing on the shelf. With a link it opens straight away in a new tab; the details open here either way. */
function Item({ it, onPick, children }: { it: App | Game; onPick: () => void; children: React.ReactNode }) {
  const inside = <>{children}<span className="name">{it.title}<small>{it.kind}</small></span></>;
  return it.link
    ? <a ref={tiltRef} className="item" href={it.link.href} target="_blank" rel="noreferrer" onClick={onPick}>{inside}<span className="sr">{it.link.label}, opens in a new tab</span></a>
    : <button ref={tiltRef} className="item" onClick={onPick}>{inside}</button>;
}

export function Shelf() {
  const [app, setApp] = useState<App | null>(null);
  const [game, setGame] = useState<Game | null>(null);
  const cur = app ?? game;
  return (
    <>
      <h2 className="sr">Software</h2>
      <div className="shelf">
        {apps.map((a) => <Item key={a.id} it={a} onPick={() => setApp(a)}><Floppy a={a} /></Item>)}
      </div>
      <h2 className="sr">Games</h2>
      <div className="shelf">
        {games.map((g) => <Item key={g.id} it={g} onPick={() => setGame(g)}><Case g={g} /></Item>)}
      </div>
      <Sheet open={!!cur} label={cur?.title ?? ""} onClose={() => { setApp(null); setGame(null); }}>
        <div className="show" ref={tiltRef}>
          {app && <Floppy a={app} />}
          {game && (
            <div className="open">
              <div className="tray"><div className="cd" style={{ backgroundImage: `url("${asset(`/games/${game.art}.webp`)}")` }} /></div>
              <div className="lid"><Case g={game} tilt={false} /></div>
            </div>
          )}
        </div>
        {cur && <div><h2>{cur.title}</h2><p className="meta">{cur.kind}{app && `, ${app.platform}`}</p><p>{cur.description}</p>{cur.link && <a className="btn go" href={cur.link.href} target="_blank" rel="noreferrer">{cur.link.label} &#8599;</a>}</div>}
      </Sheet>
    </>
  );
}
