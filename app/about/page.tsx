import type { Metadata } from "next";
import { Ghost } from "@/components/Ghost";
import { Skills } from "@/components/Skills";
import { Solo } from "@/components/Solo";
export const metadata: Metadata = { title: "About", description: "What DLM! LABS does: 3D, motion, games, software, design and music." };
export default function Page() {
  return (
    <main className="page about">
      <Ghost>DLM! LABS</Ghost>
      <h1>Services</h1>
      <Skills />
      <Solo label="DLM! holding his arms out" show={[["tpose", 5200], ["wave", 3000], ["tpose", 4200], ["spin", 1550], ["hype", 3000]]} cam={{ from: [-0.5, 1.7, 6.6], at: [0, 0.8, 0.1], fov: 17 }} />
      <div className="bio">
        <section><h2>Picture</h2><p>Blender, Unreal Engine, Cinema 4D, Substance Painter and Octane. After Effects, Premiere, Photoshop, Illustrator and Figma.</p></section>
        <section><h2>Sound</h2><p>Ableton Live, Logic Pro, Serum and CDJ-3000s. Web Audio on the page, JUCE in the plugin folder.</p></section>
        <section><h2>Code</h2><p>TypeScript, React, Three.js, WebGL and GLSL. Python, C++, Node and Godot. AI audio when it earns its place.</p></section>
      </div>
    </main>
  );
}
