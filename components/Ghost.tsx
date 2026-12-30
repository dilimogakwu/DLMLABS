"use client";
import { useEffect, useState } from "react";
/** Oversized word pinned to the top of the window, behind the page. Decorative: the real heading lives in the page. */
export function Ghost({ children, sequel, hide }: { children: string; sequel?: boolean; hide?: boolean }) {
  const [a, b] = children.split(" ");
  return <div className={`ghost${sequel ? " sequel" : ""}${hide ? " hide" : ""}`} aria-hidden><span>{a}{b && <><i className="sp" />{b}</>}</span></div>;
}
/** One word for the whole home page. It changes to Sequel once the room picker arrives. */
export function HomeGhost() {
  const [pick, set] = useState(false);
  useEffect(() => { const o = new IntersectionObserver(([e]) => set(e.isIntersecting), { rootMargin: "0px 0px -55% 0px" }); o.observe(document.getElementById("pick")!); return () => o.disconnect(); }, []);
  return <><Ghost hide={pick}>DLM! LABS</Ghost><Ghost sequel hide={!pick}>DLM! LABS</Ghost></>;
}
