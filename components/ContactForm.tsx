"use client";
import { useState } from "react";
import { EMAIL } from "@/lib/contact";

const TOPICS = ["Working together", "3D or motion", "Stage visuals", "DJ booking", "Software or games"];
const q = encodeURIComponent;

/** No server: every route opens a draft in the visitor's own mail, already written from whatever is in the form. */
export function ContactForm() {
  const [name, setName] = useState(""), [about, setAbout] = useState(TOPICS[0]), [message, setMessage] = useState("");
  const who = name.trim(), text = message.trim();
  const subject = who ? `${about} from ${who}` : about;
  const body = `Hi DLM!,\r\n\r\n${text || `I found your site and I'd like to talk about ${about === TOPICS[0] ? "working together" : about}.`}\r\n\r\n${who}`.trimEnd();
  const mail = `mailto:${EMAIL}?subject=${q(subject)}&body=${q(body)}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${q(EMAIL)}&su=${q(subject)}&body=${q(body)}`;
  return (
    <>
      <a className="mail" href={mail}>{EMAIL}</a>
      <form onSubmit={(e) => { e.preventDefault(); location.href = mail; }}>
        <label>Your name<input name="name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label>What is it about?<select name="about" value={about} onChange={(e) => setAbout(e.target.value)}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select></label>
        <label>Message<textarea name="message" required value={message} onChange={(e) => setMessage(e.target.value)} /></label>
        <div className="send"><button className="btn">Open in my mail app</button><a href={gmail} target="_blank" rel="noreferrer">Write in Gmail &#8599;</a></div>
      </form>
    </>
  );
}
