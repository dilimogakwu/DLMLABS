import Link from "next/link";
import { Ghost } from "@/components/Ghost";
import { Hero } from "@/components/Hero";
import { DesignScene, MusicScene, SoftwareScene } from "@/components/scenes";
import { asset } from "@/lib/asset";

export default function Home() {
  return (
    <main>
      <section className="screen welcome">
        <Ghost>DLM! LABS</Ghost>
        <div className="hello">
          <h1 className="sr">Welcome to DLM! LABS</h1>
          <p aria-hidden>Welcome<em>to</em></p>
          <img src={asset("/art/logo.webp")} alt="" fetchPriority="high" />
        </div>
        <Hero />
        <a className="down" href="#pick">Pick a room &darr;</a>
      </section>
      <section className="screen" id="pick">
        <Ghost sequel>DLM! LABS</Ghost>
        <div className="picks">
          <Link className="pick" href="/software/" style={{ "--c": "#ffe600" } as React.CSSProperties}><div className="frame"><SoftwareScene className="stage" /></div><h2>Software</h2></Link>
          <Link className="pick" href="/design/" style={{ "--c": "#ff8fcb" } as React.CSSProperties}><div className="frame"><DesignScene className="stage" /></div><h2>Design</h2></Link>
          <Link className="pick" href="/music/" style={{ "--c": "#d7ff1f" } as React.CSSProperties}><div className="frame"><MusicScene className="stage" /></div><h2>Music</h2></Link>
        </div>
      </section>
    </main>
  );
}
