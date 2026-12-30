"use client";
import { useEffect, useState } from "react";
import { Stage, useStill } from "./Stage";
import { Dlm } from "./Dlm";
import type { Pose } from "./rig";

const MOVES = [["salsa", "Salsa"], ["moonwalk", "Moonwalk"], ["twirl", "Twirl"], ["dance", "Two-step"], ["hype", "Hype"], ["armwave", "Arm wave"], ["wave", "Wave"]] as const;
const SHOW: [string, number][] = [["salsa", 6400], ["moonwalk", 5260], ["idle", 2200], ["twirl", 6800], ["salsa", 6400], ["hype", 3600], ["dance", 4000], ["armwave", 7800], ["wave", 3000]];

/** The hero camera looks down on him, so he lifts his face to it when he is greeting or hyping the crowd. */
const FACE_UP: Record<string, number> = { hype: 0.42, wave: 0.42 };

export function Hero() {
  const still = useStill();
  // Closer camera when the page is taller than it is wide.
  const [tall, setTall] = useState(false);
  useEffect(() => { const m = matchMedia("(max-width:760px),(orientation:portrait)"), f = () => setTall(m.matches); f(); m.addEventListener("change", f); return () => m.removeEventListener("change", f); }, []);
  const [action, setAction] = useState("wave");
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (still || !auto) return;
    let i = 0, id = setTimeout(next, 2800);
    function next() { const [a, ms] = SHOW[i++ % SHOW.length]; setAction(a); id = setTimeout(next, ms); }
    return () => clearTimeout(id);
  }, [auto, still]);
  // After a manual pick, let it play and then hand back to the show.
  useEffect(() => {
    if (auto) return;
    const id = setTimeout(() => { setAction("salsa"); setAuto(true); }, 9000);
    return () => clearTimeout(id);
  }, [auto, action]);
  const tweak = (p: Pose) => {
    p.head[0] -= FACE_UP[action] ?? 0;
    if (tall) p.root[0] *= 0.35; // Shorter glide on narrow screens, so the moonwalk stays in frame.
  };
  return (
    <div className="hero">
      <Stage className="stage" label="DLM!, a cartoon character in a denim jacket, moving around" cam={{ from: [-2.1, 4.5, 5.2], at: tall ? [0, 0.475, 0.1] : [0.02, 0.56, 0.15], fov: tall ? 17.6 : 19.5 }} sun={[2.9, 5, 0.9]}>
        <Dlm tweak={tweak} action={action} still={still} rotation={[0, -0.3, 0]} ink={3} />
      </Stage>
      <div className="moves" role="group" aria-label="Make DLM! move">
        {MOVES.map(([a, t]) => <button key={a} aria-pressed={action === a} onClick={() => { setAuto(false); setAction(a); }}>{t}</button>)}
      </div>
    </div>
  );
}
