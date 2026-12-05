import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Snowflake } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { servicesByPillar, services, type Service } from "@/data/services";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button } from "@/components/site/Action";
import SiteLink from "@/components/site/SiteLink";
import Image from "@/components/site/SiteImage";
import { getExpertiseImage } from "@/lib/expertise-media";

export const metadata = pageMetadata({
  title: "Nos expertises",
  description:
    "Développement web, applications, SEO, climatisation, froid industriel, électricité, énergie solaire, plomberie et vidéosurveillance : découvrez les 9 expertises de KONFORTECH BÉNIN.",
  path: "/services",
});

export default function ServicesPage() {
  const digital = servicesByPillar("digital");
  const technique = servicesByPillar("technique");

  return (
    <>
      <section className="xp-index-hero">
        <div className="xp-index-grid" aria-hidden="true" />
        <div className="container-page xp-index-hero-layout">
          <div className="xp-index-hero-copy">
            <span className="xp-index-kicker">Nos expertises · Abomey, Bénin</span>
            <h1>Deux pôles.<br /><em>Neuf expertises.</em><br />Une même exigence.</h1>
            <p>
              Des solutions digitales qui vous font avancer et des installations techniques qui
              vous simplifient la vie. Explorez chaque domaine pour trouver la réponse adaptée.
            </p>
            <div className="xp-index-hero-actions">
              <Button href="/demander-un-devis">Parler de votre projet <ArrowUpRight /></Button>
              <a href="#expertises-digitales">Explorer les expertises <ArrowDown /></a>
            </div>
          </div>
          <div className="xp-index-hero-collage" aria-hidden="true">
            <div className="xp-index-photo is-main"><Image src={getExpertiseImage("froid-climatisation")} alt="" priority /></div>
            <div className="xp-index-photo is-small"><Image src={getExpertiseImage("developpement-web")} alt="" priority /></div>
            <span>09<br /><small>expertises</small></span>
          </div>
        </div>
      </section>

      <Breadcrumbs items={[{ name: "Nos expertises", path: "/services" }]} />

      <nav className="xp-index-poles" aria-label="Accès rapide aux pôles">
        <a href="#expertises-digitales"><Code2 /><span><small>01 / Pôle digital</small>Créer, connecter, être visible</span><strong>03 expertises</strong><ArrowDown /></a>
        <a href="#expertises-techniques"><Snowflake /><span><small>02 / Pôle technique</small>Installer, sécuriser, maintenir</span><strong>06 expertises</strong><ArrowDown /></a>
      </nav>

      <ServiceGroup
        id="expertises-digitales"
        index="01"
        eyebrow="Pôle Technologie"
        title="Le digital qui travaille pour vous."
        description="Des outils rapides, clairs et pensés pour vos usages réels — de votre présence en ligne à vos processus internes."
        items={digital}
      />
      <ServiceGroup
        id="expertises-techniques"
        index="02"
        eyebrow="Pôle Confort technique"
        title="La technique au service de votre quotidien."
        description="Du diagnostic à la maintenance, des interventions pensées pour le confort, la sécurité et la performance dans la durée."
        items={technique}
        technical
      />
      <div className="container-page xp-index-note">Les photographies illustrent les domaines d’intervention ; elles ne présentent pas des réalisations clients.</div>
      <CtaBand
        title="Vous ne savez pas par où commencer ?"
        text="Décrivez-nous simplement votre besoin — nous identifions ensemble le bon service."
      />
    </>
  );
}

function ServiceGroup({
  id,
  index,
  eyebrow,
  title,
  description,
  items,
  technical = false,
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  items: Service[];
  technical?: boolean;
}) {
  return (
    <section id={id} className={`xp-index-group ${technical ? "is-technical" : "is-digital"}`}>
      <div className="container-page">
        <div className="xp-index-group-heading" data-reveal>
          <span className="xp-index-group-number">{index}</span>
          <div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>
          <p>{description}</p>
        </div>
        <div className="xp-index-service-grid">
          {items.map((service, itemIndex) => (
            <SiteLink href={`/services/${service.slug}`} className="xp-index-service" key={service.slug} data-reveal>
              <div className="xp-index-service-photo">
                <Image src={getExpertiseImage(service.slug)} alt={`Illustration de l’expertise ${service.title}`} />
                <span>{index}.{String(itemIndex + 1).padStart(2, "0")}</span>
                <i><ArrowUpRight /></i>
              </div>
              <div className="xp-index-service-content">
                <small>{service.pillar === "digital" ? "Solutions digitales" : "Ingénierie technique"}</small>
                <h3>{service.title}</h3>
                <p>{service.excerpt}</p>
                <strong>Explorer cette expertise <ArrowRight /></strong>
              </div>
            </SiteLink>
          ))}
        </div>
        <div className="xp-index-group-footer"><span>{String(items.length).padStart(2, "0")} domaines d’intervention</span><span>KONFORTECH BÉNIN</span></div>
      </div>
    </section>
  );
}
