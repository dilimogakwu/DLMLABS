"use client";
import { useEffect, useState } from "react";
import { Stage, useStill } from "./Stage";
import { Dlm } from "./Dlm";

const MOVES = [["salsa", "Salsa"], ["moonwalk", "Moonwalk"], ["twirl", "Twirl"], ["dance", "Two-step"], ["hype", "Hype"], ["armwave", "Arm wave"], ["wave", "Wave"]] as const;
const SHOW: [string, number][] = [["salsa", 6400], ["moonwalk", 5260], ["idle", 2200], ["twirl", 4200], ["salsa", 6400], ["hype", 3600], ["dance", 4000], ["armwave", 7800], ["wave", 3000]];

export function Hero() {
  const still = useStill();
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
  return (
    <div className="hero">
      <Stage className="stage" label="DLM!, a cartoon character in a denim jacket, moving around" cam={{ from: [-2.1, 4.5, 5.2], at: [0.02, 0.56, 0.15], fov: 19.5 }} sun={[2.9, 5, 0.9]}>
        <Dlm action={action} still={still} rotation={[0, -0.3, 0]} ink={3} />
      </Stage>
      <div className="moves" role="group" aria-label="Make DLM! move">
        {MOVES.map(([a, t]) => <button key={a} aria-pressed={action === a} onClick={() => { setAuto(false); setAction(a); }}>{t}</button>)}
      </div>
    </div>
  );
}
