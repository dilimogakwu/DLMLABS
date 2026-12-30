"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const links = [["/", "Home"], ["/software/", "Software"], ["/design/", "Design"], ["/music/", "Music"], ["/about/", "About"], ["/contact/", "Contact"]];
export function Nav() {
  const path = usePathname().replace(/\/?$/, "/");
  return <nav className="nav" aria-label="Main"><ul>{links.map(([h, t]) => <li key={h}><Link href={h} aria-current={path === h ? "page" : undefined}>{t}</Link></li>)}</ul></nav>;
}
