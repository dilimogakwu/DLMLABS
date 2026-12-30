"use client";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Ink dock. The black pill is home; the current page's chip is flooded with ink from it and joins on.
 * Everything is one SVG redrawn from spring values, with real links laid over the top.
 */
const LINKS = [["/", "DLM!"], ["/software/", "Software"], ["/design/", "Design"], ["/music/", "Music"], ["/about/", "About"], ["/contact/", "Contact"]] as const;
const PAD = 22; // room around the shapes for wobble
type Chip = { x: number; v: number; w: number; p: number; dent: number; px: number; py: number; ripple: number; hover: boolean };
const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const useIsoLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Pill outline, pushed in or out along its normals. */
function blob(x: number, y: number, w: number, h: number, c: Chip, t: number) {
  const r = h / 2, flat = Math.max(0, w - h), per = 2 * flat + 2 * Math.PI * r, n = 84;
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    let d = (i / n) * per, a: number, cx: number, nx: number, ny: number, px: number, py: number;
    if (d < flat) { px = x + r + d; py = y; nx = 0; ny = -1; }
    else if ((d -= flat) < Math.PI * r) { a = -Math.PI / 2 + d / r; cx = x + r + flat; nx = Math.cos(a); ny = Math.sin(a); px = cx + nx * r; py = y + r + ny * r; }
    else if ((d -= Math.PI * r) < flat) { px = x + r + flat - d; py = y + h; nx = 0; ny = 1; }
    else { d -= flat; a = Math.PI / 2 + d / r; nx = Math.cos(a); ny = Math.sin(a); px = x + r + nx * r; py = y + r + ny * r; }
    const near = Math.exp(-((px - x - c.px) ** 2) / 260);
    const side = 0.55 + 0.45 * ny * Math.max(-1, Math.min(1, (c.py - h / 2) / 8)); // the wall nearest the cursor gives most
    const o = c.dent * (near * (4.6 * side + 1.4) - 1.5) * -1 + c.ripple * 1.9 * Math.sin((i / n) * Math.PI * 2 * 9 + t * 26);
    pts.push([px + nx * o, py + ny * o]);
  }
  let s = "";
  for (let i = 0; i < n; i++) {
    const p = pts[i], q = pts[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    s += i ? `Q${p[0].toFixed(2)} ${p[1].toFixed(2)} ${m[0].toFixed(2)} ${m[1].toFixed(2)}` : `M${m[0].toFixed(2)} ${m[1].toFixed(2)}`;
  }
  const p = pts[0], q = pts[1];
  return s + `Q${p[0].toFixed(2)} ${p[1].toFixed(2)} ${((p[0] + q[0]) / 2).toFixed(2)} ${((p[1] + q[1]) / 2).toFixed(2)}Z`;
}

/** Ink between the pill and a chip: two beads that reach for each other, then a neck that swells shut. */
function bridge(x0: number, x1: number, y: number, h: number, p: number) {
  const r = h / 2, m = y + r, g = x1 - x0;
  if (p <= 0.01) return "";
  if (g <= 1) return `M${x0 - r} ${y}H${x1 + r}V${y + h}H${x0 - r}Z`;
  const reach = smooth(0, 0.26, p);
  if (reach < 1) {
    const a = x0 + (g / 2) * reach, b = x1 - (g / 2) * reach, k = r * 0.62;
    return `M${x0 - 5} ${m - k}Q${x0 + 1} ${m - 3} ${a} ${m}Q${x0 + 1} ${m + 3} ${x0 - 5} ${m + k}ZM${x1 + 5} ${m - k}Q${x1 - 1} ${m - 3} ${b} ${m}Q${x1 - 1} ${m + 3} ${x1 + 5} ${m + k}Z`;
  }
  const n = Math.max(1.2, r * smooth(0.24, 0.72, p)), c = (x0 + x1) / 2, e = r * 0.75;
  return `M${x0 - e} ${y}C${x0} ${y} ${c - g * 0.3} ${m - n} ${c} ${m - n}S${x1} ${y} ${x1 + e} ${y}V${y + h}C${x1} ${y + h} ${c + g * 0.3} ${m + n} ${c} ${m + n}S${x0} ${y + h} ${x0 - e} ${y + h}Z`;
}

export function Nav() {
  const path = usePathname().replace(/\/?$/, "/");
  const at = Math.max(0, LINKS.findIndex(([h]) => h === path));
  const [ready, setReady] = useState(false);
  const root = useRef<HTMLUListElement>(null), svg = useRef<SVGSVGElement>(null);
  const api = useRef<{ select: (i: number) => void; wake: () => void; chips: Chip[] } | null>(null);
  const first = useRef(at);

  useIsoLayout(() => {
    const ul = root.current!, S = svg.current!;
    const links = [...ul.querySelectorAll("a")];
    const q = <T extends Element>(s: string) => [...S.querySelectorAll<T>(s)];
    const line = q<SVGPathElement>(".line"), ink = q<SVGPathElement>(".ink"), neck = q<SVGPathElement>(".neck"), front = q<SVGPathElement>(".front"), dark = q<SVGTextElement>(".dark"), light = q<SVGTextElement>(".light"), rule = S.querySelector<SVGPathElement>(".rule")!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let sel = first.current, H = 44, gap = 8, total = 0, off = 0, offV = 0, raf = 0, last = 0, snap = true;
    const chips: Chip[] = LINKS.map(() => ({ x: 0, v: 0, w: 60, p: 0, dent: 0, px: 0, py: 0, ripple: 0, hover: false }));

    const measure = () => {
      const small = innerWidth < 760; H = small ? 42 : 44; gap = small ? 4 : 8;
      links.forEach((a, i) => { chips[i].w = a.offsetWidth; });
      total = chips.reduce((s, c) => s + c.w, 0) + gap * (chips.length - 1);
      ul.style.width = S.style.width = `${total}px`; S.style.height = `${H + PAD * 2}px`; S.style.top = `${-PAD}px`;
      snap = true; wake();
    };
    const target = () => {
      const x: number[] = [0]; let cur = chips[0].w + gap;
      if (sel) { const c = chips[sel]; const joined = c.p > 0.62; x[sel] = joined ? chips[0].w - H * 0.32 : cur; cur = x[sel] + c.w + gap; }
      for (let i = 1; i < chips.length; i++) if (i !== sel) { x[i] = cur; cur += chips[i].w + gap; }
      return { x, off: (total - (cur - gap)) / 2 };
    };
    const draw = (t: number) => {
      const base = chips[0], y = PAD;
      chips.forEach((c, i) => {
        const x = c.x + off, d = blob(x, y, c.w, H, c, t);
        line[i].setAttribute("d", d); ink[i].setAttribute("d", d);
        links[i].style.transform = `translateX(${x}px)`;
        dark[i].setAttribute("x", `${x + c.w / 2}`); light[i].setAttribute("x", `${x + c.w / 2}`);
        if (!i) return;
        // Ink runs ahead along the walls and lags in the middle.
        const f = smooth(0.16, 1, c.p), lead = H * 0.42 * (1 - smooth(0.8, 1, f)), X = x - H * 0.42 + f * (c.w + H * 0.5), T = y - 8, B = y + H + 8, M = y + H / 2;
        front[i - 1].setAttribute("d", c.p < 0.01 ? "" : `M${x - 12} ${T}H${X + lead}Q${X + lead * 0.35} ${y + H * 0.2} ${X} ${M}Q${X + lead * 0.35} ${y + H * 0.8} ${X + lead} ${B}H${x - 12}Z`);
        // Only the chip beside the pill can hold a bridge.
        const near = c.x < base.w + gap + 26;
        neck[i - 1].setAttribute("d", near ? bridge(base.w + off, x, y, H, c.p) : "");
      });
      const s = chips[sel];
      rule.setAttribute("d", `M${base.w + off - 1} ${y + 13}V${y + H - 13}`);
      rule.style.opacity = sel ? `${smooth(0.8, 1, s.p) * 0.4}` : "0";
    };
    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000 || 0.016); last = now;
      const g = target(); let busy = false;
      // The old chip drains back into the pill before anything moves.
      if (chips.some((c, i) => i > 0 && i !== sel && c.p > 0.22)) g.x = chips.map((c) => c.x);
      const jump = snap || calm.matches;
      const spring = (x: number, v: number, to: number, k: number, d: number) => { v += ((to - x) * k - v * d) * dt; return [x + v * dt, v]; };
      if (jump) { chips.forEach((c, i) => { c.p = i && i === sel ? 1 : 0; }); const z = target(); chips.forEach((c, i) => { c.x = z.x[i]; c.v = 0; }); off = z.off; offV = 0; snap = false; }
      else {
        chips.forEach((c, i) => {
          [c.x, c.v] = spring(c.x, c.v, g.x[i], 260, 27);
          const on = i === sel && i > 0, close = c.x < chips[0].w + gap + 14;
          const free = !chips.some((o, k) => k > 0 && k !== sel && o.p > 0.22);
          const to = on && close && free ? 1 : on ? c.p : 0;
          c.p = to > c.p ? Math.min(1, c.p + dt / 0.42) : Math.max(to, c.p - dt / 0.26);
          if (Math.abs(c.x - g.x[i]) + Math.abs(c.v) > 0.3 || c.p !== (on ? 1 : 0)) busy = true;
        });
        [off, offV] = spring(off, offV, g.off, 260, 30);
        if (Math.abs(off - g.off) + Math.abs(offV) > 0.3) busy = true;
      }
      for (const c of chips) {
        c.dent += ((c.hover && !calm.matches ? 1 : 0) - c.dent) * (1 - Math.exp(-dt * 11)); c.ripple *= Math.exp(-dt * 5);
        if (c.ripple < 0.02) c.ripple = 0;
        if (c.ripple || (c.dent > 0.01 && !c.hover) || (c.hover && c.dent < 0.99)) busy = true;
      }
      draw(now / 1000);
      raf = busy ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    api.current = { chips, wake, select: (i) => { if (i === sel) return; for (const k of [i, sel]) if (!calm.matches) chips[k].ripple = 1; sel = i; wake(); } };
    measure(); setReady(true);
    document.fonts?.ready.then(measure);
    addEventListener("resize", measure);
    return () => { removeEventListener("resize", measure); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => { api.current?.select(at); }, [at]);

  const over = (i: number, on: boolean) => (e: React.PointerEvent<HTMLAnchorElement>) => {
    const a = api.current; if (!a || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect(), c = a.chips[i];
    c.hover = on; if (on) { c.px = e.clientX - r.left; c.py = e.clientY - r.top; }
    a.wake();
  };
  const each = LINKS.slice(1);
  return (
    <nav className={ready ? "nav ready" : "nav"} aria-label="Main">
      <ul ref={root}>
        <svg ref={svg} aria-hidden>
          <defs>{each.map(([h], i) => <clipPath key={h} id={`ink${i}`}><path className="front" /></clipPath>)}</defs>
          {LINKS.map(([h]) => <path key={h} className="line" />)}
          {LINKS.map(([h, t]) => <text key={h} className="dark" y={PAD + 22}>{t}</text>)}
          {each.map(([h]) => <path key={h} className="neck" />)}
          {LINKS.map(([h, t], i) => <g key={h} clipPath={i ? `url(#ink${i - 1})` : undefined}><path className="ink" /><text className="light" y={PAD + 22}>{t}</text></g>)}
          <path className="rule" />
        </svg>
        {LINKS.map(([h, t], i) => (
          <li key={h}><Link href={h} aria-label={i ? undefined : "DLM! home"} aria-current={i === at ? "page" : undefined} onClick={(e) => { if (!e.ctrlKey && !e.metaKey && !e.shiftKey) api.current?.select(i); }} onPointerEnter={over(i, true)} onPointerMove={over(i, true)} onPointerLeave={over(i, false)}>{t}</Link></li>
        ))}
      </ul>
    </nav>
  );
}
