import type { ButtonHTMLAttributes, ReactNode } from "react";
import SiteLink from "@/components/site/SiteLink";
import { Button as BaseButton } from "@/components/ui/button";
export function Button({
  href,
  variant = "primary",
  children,
  external,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: string;
  variant?: "primary" | "outline" | "ghost" | "light";
  external?: boolean;
  children: ReactNode;
}) {
  const v = variant === "primary" ? "default" : variant === "light" ? "inverse" : variant;
  if (href)
    return (
      <BaseButton variant={v} size="lg" asChild className={className}>
        <SiteLink
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
        </SiteLink>
      </BaseButton>
    );
  return (
    <BaseButton variant={v} size="lg" className={className} {...props}>
      {children}
    </BaseButton>
  );
}
