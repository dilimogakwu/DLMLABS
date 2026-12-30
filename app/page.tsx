import Link from "next/link";
import { HomeGhost } from "@/components/Ghost";
import { About } from "@/components/About";
import { Hero } from "@/components/Hero";
import { DesignScene, MusicScene, SoftwareScene } from "@/components/scenes";
import { asset } from "@/lib/asset";

export default function Home() {
  return (
    <main className="home">
      <HomeGhost />
      <section className="screen welcome">
        <div className="hello">
          <h1 className="sr">Welcome to DLM! LABS</h1>
          <p aria-hidden>Welcome<em>to</em></p>
          <img src={asset("/art/logo.webp")} alt="" fetchPriority="high" />
        </div>
        <Hero />
        <a className="down" href="#about">Scroll &darr;</a>
      </section>
      <section id="about" className="home-about"><About as="h2" ghost={false} /></section>
      <section className="screen" id="pick">
        <div className="picks">
          <Link className="pick" href="/software/"><div className="frame"><SoftwareScene className="stage" /></div><h2>Software</h2></Link>
          <Link className="pick" href="/design/"><div className="frame"><DesignScene className="stage" /></div><h2>Design</h2></Link>
          <Link className="pick" href="/music/"><div className="frame"><MusicScene className="stage" /></div><h2>Music</h2></Link>
        </div>
      </section>
    </main>
  );
}
