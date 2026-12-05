import type { ReactNode } from "react";
export function PageHero({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-intro">
      <div className="container-page">
        <div className="eyebrow">
          KONFORTECH BÉNIN <span> / </span> {eyebrow}
        </div>
        <h1>{title}</h1>
        {lede && <p className="intro-lede">{lede}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
      <span className="intro-cross" aria-hidden>
        +
      </span>
    </section>
  );
}
