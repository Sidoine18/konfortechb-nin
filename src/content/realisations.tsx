import { useState } from "react";
import { ArrowUpRight, Camera, ExternalLink } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import {
  realizationDomains,
  realizationsByDomain,
  type Realization,
  type RealizationDomain,
} from "@/data/realizations";
import { PageHero } from "@/components/sections/PageHero";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { CtaBand } from "@/components/sections/CtaBand";
import SiteLink from "@/components/site/SiteLink";
import Image from "@/components/site/SiteImage";

export const metadata = pageMetadata({
  title: "Réalisations",
  description:
    "Portfolio de KONFORTECH BÉNIN : sites web, solutions numériques et réalisations techniques menés au Bénin, présentés avec leurs captures réelles.",
  path: "/realisations",
});

function hostOf(url?: string) {
  if (!url) return "";
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

function ProjectShowcase({ r, index }: { r: Realization; index: number }) {
  const layout = ["pf-wide", "pf-tall", "pf-half", "pf-half", "pf-wide"][index % 5];
  return (
    <article className={`pf-project ${layout}`} data-reveal>
      <SiteLink href={`/realisations/${r.slug}`} className="pf-stage" aria-label={`Voir le projet ${r.title}`}>
        <div className="pf-browser">
          <div className="pf-browser-bar" aria-hidden>
            <i />
            <i />
            <i />
            <span>{hostOf(r.externalUrl) || r.title}</span>
          </div>
          {r.image && (
            <Image
              src={r.image}
              alt={`Capture d’écran du projet ${r.title}, réalisé par KONFORTECH BÉNIN`}
              className="pf-shot"
            />
          )}
        </div>
        {r.mobileImage && (
          <div className="pf-phone">
            <Image src={r.mobileImage} alt={`Version mobile de ${r.title}`} />
          </div>
        )}
      </SiteLink>
      <div className="pf-caption">
        <span className="pf-index">{String(index + 1).padStart(2, "0")}</span>
        <div className="min-w-0">
          <span className="pf-meta">
            {realizationDomains.find((d) => d.id === r.domain)?.label}
            {r.status && <em className="pf-status">{r.status}</em>}
          </span>
          <h2>
            <SiteLink href={`/realisations/${r.slug}`}>{r.title}</SiteLink>
          </h2>
          <p>{r.excerpt}</p>
          <div className="pf-links">
            <SiteLink href={`/realisations/${r.slug}`}>
              Étude du projet <ArrowUpRight aria-hidden />
            </SiteLink>
            {r.externalUrl && (
              <a href={r.externalUrl} target="_blank" rel="noopener noreferrer">
                Visiter le site <ExternalLink aria-hidden />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function RealizationsPage() {
  const [domain, setDomain] = useState<"all" | RealizationDomain>("all");
  const items = realizationsByDomain(domain);
  const current = realizationDomains.find((d) => d.id === domain);

  return (
    <>
      <PageHero
        eyebrow="Réalisations"
        title="Des projets réels, montrés tels qu’ils sont."
        lede="Sites web, solutions numériques et ingénierie technique : chaque réalisation publiée ici a été menée par KONFORTECH BÉNIN."
      />
      <Breadcrumbs items={[{ name: "Réalisations", path: "/realisations" }]} />

      <section className="container-page pf-section">
        <div className="pf-filters" role="group" aria-label="Filtrer les réalisations par domaine">
          {[{ id: "all" as const, label: "Tout voir" }, ...realizationDomains].map((d) => (
            <button
              key={d.id}
              type="button"
              aria-pressed={domain === d.id}
              className="pf-filter"
              onClick={() => setDomain(d.id)}
            >
              {d.label}
              <small>{realizationsByDomain(d.id).length}</small>
            </button>
          ))}
        </div>

        {items.length > 0 ? (
          <div className="pf-grid" key={domain}>
            {items.map((r, i) => (
              <ProjectShowcase key={r.slug} r={r} index={i} />
            ))}
          </div>
        ) : (
          <div className="pf-placeholder" data-reveal>
            <Camera aria-hidden />
            <span className="eyebrow">{current?.label}</span>
            <h2>Reportage photographique en préparation.</h2>
            <p>
              Les interventions de ce domaine seront publiées ici avec leurs photographies
              authentiques, le besoin du client et la solution technique apportée. Nous ne
              publions que des réalisations documentées.
            </p>
            <SiteLink href="/demander-un-devis" className="pf-placeholder-link">
              Parler d’un projet technique <ArrowUpRight aria-hidden />
            </SiteLink>
          </div>
        )}
      </section>

      <CtaBand
        title="Votre projet pourrait être le prochain ici."
        text="Parlons de ce que vous voulez construire ou installer."
      />
    </>
  );
}
