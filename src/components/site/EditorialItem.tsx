import type { ReactNode } from "react";
import SiteLink from "@/components/site/SiteLink";
export function Card({
  href,
  className = "",
  children,
  dark = false,
}: {
  href?: string;
  className?: string;
  children: ReactNode;
  dark?: boolean;
}) {
  const c = `editorial-item group ${dark ? "editorial-item-inverse" : ""} ${className}`;
  return href ? (
    <SiteLink href={href} className={c}>
      {children}
    </SiteLink>
  ) : (
    <div className={c}>{children}</div>
  );
}
