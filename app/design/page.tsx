import type { Metadata } from "next";
import { Ghost } from "@/components/Ghost";
import { Wall } from "@/components/Wall";
export const metadata: Metadata = { title: "Design", description: "3D, motion, stage visuals and graphics by DLM! LABS." };
export default function Page() {
  return <main className="page"><Ghost>DESIGN</Ghost><h1 className="sr">Design work</h1><Wall /></main>;
}
