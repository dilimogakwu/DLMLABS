import { Ghost } from "./Ghost";
import { Skills } from "./Skills";
import { Solo } from "./Solo";
/** Skills wall with DLM! beside it. Used on the home page and on /about. */
export function About({ as: H = "h1", ghost = true, children }: { as?: "h1" | "h2"; ghost?: boolean; children?: React.ReactNode }) {
  return (
    <div className="page about">
      {ghost && <Ghost>DLM! LABS</Ghost>}
      <H className="services">Services</H>
      <Skills />
      <Solo label="DLM! doing the arm wave" show={[["armwave", 11600], ["salsa", 6400]]} cam={{ from: [-0.7, 2.1, 6.6], at: [0, 0.78, 0.1], fov: 18.5 }} />
      {children}
    </div>
  );
}
