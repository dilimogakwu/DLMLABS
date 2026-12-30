import type { Metadata } from "next";
import { Ghost } from "@/components/Ghost";
import { ContactForm } from "@/components/ContactForm";
import { Solo } from "@/components/Solo";
import { EMAIL } from "@/lib/contact";
export const metadata: Metadata = { title: "Contact", description: "Get in touch with DLM! LABS." };
export default function Page() {
  return (
    <main className="page contact">
      <Ghost>CONTACT</Ghost>
      <div><h1 className="sr">Contact</h1><a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a><ContactForm /></div>
      <Solo label="DLM! waving" show={[["wave", 5000], ["idle", 3500], ["dance", 4000]]} cam={{ from: [-1.2, 2.6, 6], at: [0, 0.76, 0.1], fov: 18 }} turn={-0.25} />
    </main>
  );
}
