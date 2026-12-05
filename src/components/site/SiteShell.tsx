import { useState, useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X, MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteLink from "./SiteLink";
import Image from "./SiteImage";
import { SITE, whatsappLink } from "@/lib/site";
const primary = [
  ["/a-propos", "L’entreprise"],
  ["/services", "Nos expertises"],
  ["/realisations", "Réalisations"],
  ["/engagements-evenements", "Engagements & événements"],
  ["/partenaires", "Partenaires"],
] as const;
const more = [
  ["/direction", "La direction"],
  ["/equipe", "Notre équipe"],
  ["/secteurs", "Secteurs d’activité"],
  ["/blog", "Journal"],
  ["/carriere", "Carrières"],
  ["/devenir-partenaire", "Partenariats & sponsoring"],
  ["/faq", "Questions fréquentes"],
  ["/contact", "Contact"],
] as const;
export function SiteShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);
  return (
    <>
      <a className="skip-link" href="#main">
        Aller au contenu
      </a>
      <header className="site-header">
        <SiteLink href="/" className="brand" aria-label="KONFORTECH BÉNIN — accueil">
          <Image src={SITE.logo} alt={SITE.name} priority />
        </SiteLink>
        <nav className="desktop-nav" aria-label="Navigation principale">
          {primary.map(([href, label]) => (
            <SiteLink key={href} href={href} className={pathname.startsWith(href) ? "active" : ""}>
              {label}
            </SiteLink>
          ))}
        </nav>
        <div className="header-actions">
          <Button asChild className="header-contact" variant="outline">
            <SiteLink href="/contact">
              Parlons de votre projet <ArrowUpRight />
            </SiteLink>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </header>
      {open && (
        <nav className="expanded-menu" aria-label="Toutes les pages">
          <div className="container-page menu-layout">
            <div>
              {primary.map(([href, label], i) => (
                <SiteLink key={href} href={href}>
                  <span>0{i + 1}</span>
                  {label}
                  <ArrowUpRight />
                </SiteLink>
              ))}
            </div>
            <div>
              {more.map(([href, label]) => (
                <SiteLink key={href} href={href}>
                  {label}
                  <ArrowRight />
                </SiteLink>
              ))}
            </div>
          </div>
        </nav>
      )}
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div className="container-page footer-top">
          <div>
            <Image src={SITE.logo} alt={SITE.name} className="footer-logo" />
            <p>
              Le numérique et l’ingénierie.
              <br />
              Une même exigence.
            </p>
            <span className="eyebrow">Abomey · Bénin</span>
          </div>
          <div>
            <h3>Explorer</h3>
            {[...primary, ...more.slice(0, 4)].map(([h, l]) => (
              <SiteLink key={h} href={h}>
                {l}
              </SiteLink>
            ))}
          </div>
          <div>
            <h3>À vos côtés</h3>
            {more.slice(4).map(([h, l]) => (
              <SiteLink key={h} href={h}>
                {l}
              </SiteLink>
            ))}
            <SiteLink href="/demander-un-devis">Demander un devis</SiteLink>
          </div>
          <div>
            <h3>Faisons connaissance</h3>
            <a href={`tel:${SITE.phoneE164}`} className="footer-phone">
              <small>Principal</small> {SITE.phoneDisplay}
            </a>
            <a href={`tel:${SITE.phone2E164}`} className="footer-phone">
              <small>Secondaire</small> {SITE.phone2Display}
            </a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={SITE.social.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight />
            </a>
            <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer">
              Facebook <ArrowUpRight />
            </a>
            <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer">
              YouTube <ArrowUpRight />
            </a>
            <a href={SITE.ceoSite} target="_blank" rel="noopener noreferrer" className="footer-ceo">
              L’univers du fondateur <ArrowUpRight />
            </a>
          </div>
        </div>
        <div className="container-page footer-bottom">
          <span>© {new Date().getFullYear()} KONFORTECH BÉNIN</span>
          <SiteLink href="/mentions-legales">Mentions légales</SiteLink>
          <SiteLink href="/politique-confidentialite">Confidentialité</SiteLink>
          <span>Conçu pour durer.</span>
        </div>
      </footer>
      <Button asChild variant="secondary" size="icon" className="whatsapp-float">
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contacter KONFORTECH sur WhatsApp"
          title="WhatsApp"
        >
          <MessageCircle />
        </a>
      </Button>
    </>
  );
}
