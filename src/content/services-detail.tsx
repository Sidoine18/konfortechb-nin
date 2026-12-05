import { notFound } from "@tanstack/react-router";
import Link from "@/components/site/SiteLink";
import Image from "@/components/site/SiteImage";
import { ArrowRight, ArrowUpRight, Check, ChevronRight, Plus } from "lucide-react";
import { getService, serviceSlugs, services } from "@/data/services";
import { getSector } from "@/data/sectors";
import { realizations } from "@/data/realizations";
import { pageMetadata } from "@/lib/seo";
import { getExpertiseImageAbsolute } from "@/lib/expertise-media";
import { serviceLd, faqLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button } from "@/components/site/Action";
import { getExpertiseImage } from "@/lib/expertise-media";

export function generateStaticParams() {
  return serviceSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  if (!service)
    return pageMetadata({
      title: "Service introuvable",
      description: "",
      path: "/services",
      noIndex: true,
    });
  return pageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
    image: getExpertiseImageAbsolute(service.slug),
  });
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  if (!service) throw notFound();

  const related = service.related.map(getService).filter((item) => item !== undefined);
  const linkedSectors = service.sectors.map(getSector).filter((item) => item !== undefined);
  const linkedProjects = realizations.filter((project) => project.relatedServices.includes(service.slug));
  const serviceIndex = services.findIndex((item) => item.slug === service.slug) + 1;
  const technical = service.pillar === "technique";

  return (
    <>
      <JsonLd
        data={[
          serviceLd({
            name: service.title,
            description: service.seoDescription,
            path: `/services/${service.slug}`,
          }),
          ...(service.faq.length ? [faqLd(service.faq)] : []),
        ]}
      />

      <section className={`xp-detail-hero ${technical ? "is-technical" : "is-digital"}`}>
        <div className="xp-detail-grid" aria-hidden="true" />
        <div className="container-page xp-detail-hero-layout">
          <div className="xp-detail-hero-copy">
            <span className="xp-detail-kicker">
              {technical ? "Ingénierie technique" : "Solutions digitales"}
              <i>/</i> Expertise {String(serviceIndex).padStart(2, "0")}
            </span>
            <h1>{service.title}</h1>
            <p className="xp-detail-lede">{service.excerpt}</p>
            <p className="xp-detail-description">{service.seoDescription}</p>
            <div className="xp-detail-actions">
              <Button href="/demander-un-devis" variant="light">Demander un devis <ArrowUpRight /></Button>
              <a href="#prestations">Voir les prestations <ArrowRight /></a>
            </div>
          </div>
          <div className="xp-detail-hero-visual">
            <div className="xp-detail-photo">
              <Image src={getExpertiseImage(service.slug)} alt={`Illustration de l’expertise ${service.title}`} priority />
            </div>
            <span className="xp-detail-photo-note">Photographie d’illustration</span>
            <span className="xp-detail-big-number" aria-hidden="true">{String(serviceIndex).padStart(2, "0")}</span>
          </div>
        </div>
      </section>

      <Breadcrumbs items={[{ name: "Nos expertises", path: "/services" }, { name: service.title, path: `/services/${service.slug}` }]} />

      <nav className="xp-detail-anchor-nav" aria-label="Sur cette page">
        <div className="container-page">
          <a href="#votre-besoin">Votre besoin</a>
          <a href="#prestations">Prestations</a>
          <a href="#methode">Notre méthode</a>
          {service.faq.length > 0 && <a href="#questions">Questions fréquentes</a>}
        </div>
      </nav>

      <section id="votre-besoin" className="xp-detail-needs">
        <div className="container-page">
          <div className="xp-detail-section-heading" data-reveal>
            <span className="eyebrow">01 / Comprendre avant d’agir</span>
            <h2>Partir de votre réalité.<br /><em>Construire la bonne réponse.</em></h2>
          </div>
          <div className="xp-detail-needs-grid">
            <article data-reveal><span>Le constat</span><h3>Votre besoin</h3><p>{service.problem}</p></article>
            <article data-reveal><span>Notre approche</span><h3>La réponse KONFORTECH</h3><p>{service.solution}</p></article>
          </div>
        </div>
      </section>

      <section id="prestations" className="xp-detail-offer">
        <div className="container-page xp-detail-offer-layout">
          <div className="xp-detail-offer-intro" data-reveal>
            <span className="eyebrow">02 / Ce que nous proposons</span>
            <h2>Des prestations<br /><em>clairement définies.</em></h2>
            <p>Chaque intervention est cadrée selon votre situation, vos priorités et l’usage attendu.</p>
            <Button href="/demander-un-devis" variant="light">Décrire mon besoin <ArrowUpRight /></Button>
          </div>
          <ul className="xp-detail-deliverables">
            {service.deliverables.map((deliverable, index) => (
              <li key={deliverable} data-reveal><span>{String(index + 1).padStart(2, "0")}</span><p>{deliverable}</p><Check /></li>
            ))}
          </ul>
        </div>
      </section>

      <section id="methode" className="xp-detail-method">
        <div className="container-page">
          <div className="xp-detail-section-heading" data-reveal>
            <span className="eyebrow">03 / Notre méthode</span>
            <h2>Un déroulé lisible,<br /><em>du diagnostic au suivi.</em></h2>
          </div>
          <ol className="xp-detail-process">
            {service.process.map((step, index) => (
              <li key={step.step} data-reveal>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{step.step}</h3><p>{step.detail}</p></div>
                {index < service.process.length - 1 && <ChevronRight aria-hidden="true" />}
              </li>
            ))}
          </ol>
          <div className="xp-detail-benefits" data-reveal>
            <div><span className="eyebrow">Les bénéfices</span><h3>Pourquoi nous confier ce projet</h3></div>
            <ul>{service.benefits.map((benefit) => <li key={benefit}><Check /><span>{benefit}</span></li>)}</ul>
          </div>
        </div>
      </section>

      {linkedSectors.length > 0 && (
        <section className="xp-detail-sectors">
          <div className="container-page">
            <div><span className="eyebrow">Secteurs concernés</span><h2>Qui fait appel à cette expertise ?</h2></div>
            <div>{linkedSectors.map((sector) => <Link key={sector.slug} href={`/secteurs/${sector.slug}`}>{sector.title}<ArrowUpRight /></Link>)}</div>
          </div>
        </section>
      )}

      {linkedProjects.length > 0 && (
        <section className="xp-detail-projects">
          <div className="container-page">
            <div className="xp-detail-section-heading" data-reveal><span className="eyebrow">Réalisations</span><h2>Cette expertise, <em>en pratique.</em></h2></div>
            <div>{linkedProjects.map((project) => (
              <Link key={project.slug} href={`/realisations/${project.slug}`} data-reveal>
                <div>{project.image && <Image src={project.image} alt={`Aperçu du projet ${project.title}`} />}</div>
                <span>{project.category}{project.status ? ` · ${project.status}` : ""}</span>
                <h3>{project.title}</h3><p>{project.excerpt}</p><strong>Voir la réalisation <ArrowUpRight /></strong>
              </Link>
            ))}</div>
          </div>
        </section>
      )}

      {service.faq.length > 0 && (
        <section id="questions" className="xp-detail-faq">
          <div className="container-page xp-detail-faq-layout">
            <div data-reveal><span className="eyebrow">Questions fréquentes</span><h2>Avant de<br /><em>nous confier votre projet.</em></h2><p>Les réponses aux questions que vous vous posez peut-être.</p></div>
            <div>{service.faq.map((item) => (
              <details key={item.question} className="group">
                <summary>{item.question}<Plus /></summary><p>{item.answer}</p>
              </details>
            ))}</div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="xp-detail-related">
          <div className="container-page">
            <div className="xp-detail-section-heading" data-reveal><span className="eyebrow">À découvrir aussi</span><h2>Des expertises <em>complémentaires.</em></h2></div>
            <div>{related.map((item) => (
              <Link key={item.slug} href={`/services/${item.slug}`} data-reveal>
                <div><Image src={getExpertiseImage(item.slug)} alt={`Illustration de l’expertise ${item.title}`} /><span><ArrowUpRight /></span></div>
                <small>{item.pillar === "digital" ? "Pôle digital" : "Pôle technique"}</small>
                <h3>{item.title}</h3><p>{item.excerpt}</p><strong>Découvrir <ArrowRight /></strong>
              </Link>
            ))}</div>
          </div>
        </section>
      )}

      <CtaBand title={`Parlons de votre projet ${service.title.toLowerCase()}.`} text="Décrivez votre besoin : nous vous répondrons avec une approche adaptée et un devis détaillé." />
    </>
  );
}
