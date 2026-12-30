"use client";
import { useEffect, useState } from "react";
import { Stage, useStill, type Cam } from "./Stage";
import { Dlm } from "./Dlm";
/** DLM! on his own, moving through a list of [action, milliseconds]. */
export function Solo({ show, cam, label, turn = 0 }: { show: [string, number][]; cam: Cam; label: string; turn?: number }) {
  const still = useStill();
  const [i, set] = useState(0);
  const [action, ms] = show[i % show.length];
  useEffect(() => { if (still || show.length < 2) return; const id = setTimeout(() => set(i + 1), ms); return () => clearTimeout(id); }, [i, ms, still, show.length]);
  return <Stage className="stage" label={label} cam={cam} sun={[1.7, 5, 1.7]}><Dlm action={action} still={still} rotation={[0, turn, 0]} ink={3} /></Stage>;
}
