/** Oversized word behind the page. Decorative: the real heading lives in the page. */
export function Ghost({ children, sequel }: { children: string; sequel?: boolean }) {
  const [a, b] = children.split(" ");
  return <div className={sequel ? "ghost sequel" : "ghost"} aria-hidden><span>{a}{b && <><i className="sp" />{b}</>}</span></div>;
}
