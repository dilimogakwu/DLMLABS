import type { Metadata } from "next";
import { Ghost } from "@/components/Ghost";
import { MusicScene } from "@/components/scenes";
import { Clip } from "@/components/Clip";
export const metadata: Metadata = { title: "Music", description: "DLM! on the decks: mixes, visualizers and productions." };
export default function Page() {
  return (
    <main className="page">
      <Ghost>MUSIC</Ghost>
      <div className="music">
        <MusicScene className="stage" wide />
        <div><h1>DJ and producer</h1><p className="lead">Afrobeats, amapiano and whatever makes the room move. Same hands that draw the visuals.</p></div>
      </div>
      <div className="tracks">
        <div className="track"><div className="v"><iframe src="https://www.youtube-nocookie.com/embed/jNQGLAcmBiE" title="FLAME ON! DJ set by DLM! on YouTube" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" /></div><h2>FLAME ON!</h2><p>A full DJ set: Travis Scott, Kendrick Lamar, Odunsi, Don Toliver, Fetty Wap and Cruel Santino.</p></div>
        <div className="track"><div className="v"><Clip file="These Days Visualizer" alt="These Days visualizer" /></div><h2>Visualizers</h2><p>Every release gets its own moving picture, built to loop.</p></div>
        <div className="track"><div className="v"><Clip file="DJ scene13mb" alt="Animated DLM! playing a party" /></div><h2>On deck</h2><p>DLM! playing the party, modelled and animated in Blender.</p></div>
      </div>
    </main>
  );
}
