import type { Metadata } from "next";
import { Ghost } from "@/components/Ghost";
import { Shelf } from "@/components/Shelf";
export const metadata: Metadata = { title: "Software and games", description: "Music tools, audio plugins and games made by DLM! LABS." };
export default function Page() {
  return <main className="page"><Ghost>SOFTWARE</Ghost><h1 className="sr">Software and games</h1><Shelf /></main>;
}
