import type { ReactNode } from "react";
import { SiteMotion } from "./site-motion";

export function PageIntro({ eyebrow, title, description, children }: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-border bg-secondary/60">
      <SiteMotion />
      <div className="container-x py-16 md:py-24">
        <p className="eyebrow text-accent">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-5xl leading-[1.02] md:text-7xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">{description}</p>
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}
