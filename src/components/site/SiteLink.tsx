import { Link } from "@tanstack/react-router";
import type { AnchorHTMLAttributes } from "react";
type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
const staticPaths = [
  "/",
  "/a-propos",
  "/direction",
  "/equipe",
  "/services",
  "/realisations",
  "/secteurs",
  "/blog",
  "/carriere",
  "/contact",
  "/demander-un-devis",
  "/faq",
  "/partenaires",
  "/devenir-partenaire",
  "/devenir-partenaire/confirmation",
  "/mentions-legales",
  "/politique-confidentialite",
  "/meb-2026",
  "/meb-2026/confidentialite",
  "/meb-2026/confirmation",
  "/engagements-evenements",
] as const;
export default function SiteLink({ href, children, target, ...rest }: Props) {
  const props = { ...rest, ...(target ? { target } : {}) };
  if (href.startsWith("/devenir-partenaire?")) {
    const kind = new URLSearchParams(href.split("?")[1]).get("demarche");
    const demarche = kind === "sponsoring" || kind === "mixte" ? kind : "partenariat";
    return <Link to="/devenir-partenaire" search={{ demarche }} {...props}>{children}</Link>;
  }
  if (/^(https?:|mailto:|tel:|#)/.test(href))
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  const path = staticPaths.find((p) => p === href);
  if (path)
    return (
      <Link to={path} {...props}>
        {children}
      </Link>
    );
  const parts = href.split("/");
  const group = parts[1];
  const slug = parts[2];
  if (slug) {
    const params = { slug };
    if (group === "services")
      return (
        <Link to="/services/$slug" params={params} {...props}>
          {children}
        </Link>
      );
    if (group === "realisations")
      return (
        <Link to="/realisations/$slug" params={params} {...props}>
          {children}
        </Link>
      );
    if (group === "secteurs")
      return (
        <Link to="/secteurs/$slug" params={params} {...props}>
          {children}
        </Link>
      );
    if (group === "blog")
      return (
        <Link to="/blog/$slug" params={params} {...props}>
          {children}
        </Link>
      );
    if (group === "carriere")
      return (
        <Link to="/carriere/$slug" params={params} {...props}>
          {children}
        </Link>
      );
    if (group === "engagements-evenements")
      return (
        <Link to="/engagements-evenements/$slug" params={params} {...props}>
          {children}
        </Link>
      );
  }
  return (
    <Link to="/" {...props}>
      {children}
    </Link>
  );
}
