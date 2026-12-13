import { Reveal } from "@/components/common/Reveal";
type Content = { children: React.ReactNode };
export function Section({
  id,
  title,
  children,
}: Content & { id: string; title: string }) {
  return (
    <section id={id} className="block-section">
      <div className="wrap">
        <Reveal>
          <h2>
            {title}
            <span>.</span>
          </h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
export function Card({ children, index = 0 }: Content & { index?: number }) {
  return (
    <Reveal delay={(index % 3) * 0.06}>
      <article className="card">{children}</article>
    </Reveal>
  );
}
export function Badge({ children }: Content) {
  return <span className="badge">{children}</span>;
}
export function Timeline({ children }: Content) {
  return (
    <div className="timeline">
      <Reveal>{children}</Reveal>
    </div>
  );
}
export function Button({
  href,
  children,
  primary = false,
}: Content & { href: string; primary?: boolean }) {
  return (
    <a className={primary ? "btn primary" : "btn"} href={href}>
      {children}
    </a>
  );
}
