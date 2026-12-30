"use client";
import { useEffect, useState } from "react";
import { Stage, useStill } from "./Stage";
import { Dlm } from "./Dlm";

const MOVES = [["lunge", "Crouch"], ["wave", "Wave"], ["dance", "Dance"], ["spin", "Spin"], ["hype", "Hype"]] as const;
/** He mostly holds the crouch from the layout and breaks into a move now and then. */
const SHOW: [string, number][] = [["wave", 3200], ["lunge", 6000], ["dance", 5200], ["lunge", 5000], ["spin", 1550], ["hype", 3800], ["lunge", 7000]];

export function Hero() {
  const still = useStill();
  const [action, setAction] = useState("lunge");
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (still || !auto) return;
    let i = 0, id = setTimeout(next, 2600);
    function next() { const [a, ms] = SHOW[i++ % SHOW.length]; setAction(a); id = setTimeout(next, ms); }
    return () => clearTimeout(id);
  }, [auto, still]);
  // After a manual pick, let it play and then hand back to the show.
  useEffect(() => {
    if (auto) return;
    const id = setTimeout(() => { setAction("lunge"); setAuto(true); }, action === "spin" ? 1550 : 7000);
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
