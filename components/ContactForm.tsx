"use client";
import { EMAIL } from "@/lib/contact";
/** No server: opens the visitor's own mail app with the message filled in. */
export function ContactForm() {
  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      const d = new FormData(e.currentTarget);
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`${d.get("about")} from ${d.get("name")}`)}&body=${encodeURIComponent(String(d.get("message")))}`;
    }}>
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>What is it about?<select name="about"><option>Working together</option><option>3D or motion</option><option>Stage visuals</option><option>DJ booking</option><option>Software or games</option></select></label>
      <label>Message<textarea name="message" required /></label>
      <button className="btn">Open in my mail app</button>
    </form>
  );
}
