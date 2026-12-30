import type { Metadata } from "next";
import { About } from "@/components/About";
export const metadata: Metadata = { title: "About", description: "What DLM! LABS does: 3D, motion, games, software, design and music." };
export default function Page() {
  return (
    <main><About>
      <div className="bio">
        <section><h2>Picture</h2><p>Blender, Unreal Engine, Cinema 4D, Substance Painter and Octane. After Effects, Premiere, Photoshop, Illustrator and Figma.</p></section>
        <section><h2>Sound</h2><p>Ableton Live, Logic Pro, Serum and CDJ-3000s. Web Audio on the page, JUCE in the plugin folder.</p></section>
        <section><h2>Code</h2><p>TypeScript, React, Three.js, WebGL and GLSL. Python, C++, Node and Godot. AI audio when it earns its place.</p></section>
      </div>
    </About></main>
  );
}
