import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Code2,
  MapPin,
  Snowflake,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteLink from "./SiteLink";
import Image from "./SiteImage";
import architecture from "@/assets/architecture.asset.json";
import { services } from "@/data/services";
import { realizations } from "@/data/realizations";
import { sortedArticles } from "@/data/blog";
import { getGuideAssets } from "@/lib/guide-assets";
import { getExpertiseImage } from "@/lib/expertise-media";
import { CtaBand } from "@/components/sections/CtaBand";
import { PartnerRibbon } from "./PartnerRibbon";
import { TeamBand } from "./TeamBand";

const method = [
  ["Comprendre", "Écoute du besoin, visite technique ou audit digital, cahier des charges clair."],
  ["Concevoir", "Proposition technique et devis détaillé, avec les solutions les plus adaptées."],
  ["Installer", "Mise en œuvre rigoureuse, dans le respect des délais annoncés."],
  ["Maintenir", "Suivi, entretien préventif et support après la livraison."],
  ["Améliorer", "Performance, économie et évolutivité dans la durée."],
];

export function Home() {
  const selected = [realizations[2], realizations[0], realizations[4]].filter(
    (r) => r !== undefined,
  );
  const articles = sortedArticles().slice(0, 3);

  return (
    <>
      <section className="home-next-hero">
        <img
          className="home-next-hero-photo"
          src={architecture.url}
          alt="Illustration architecturale : bâtiment contemporain et installations techniques"
          fetchPriority="high"
        />
        <div className="home-next-hero-shade" />
        <div className="home-next-grid" aria-hidden="true" />
        <div className="container-page home-next-hero-inner">
          <div className="home-next-hero-copy">
            <div className="home-next-kicker">
              <span /> Abomey, Bénin · Digital & ingénierie technique
            </div>
            <h1>
              <span>KONFORTECH BÉNIN</span>
              Imaginer plus loin.
              <br />
              <em>Construire pour durer.</em>
            </h1>
            <p>
              Nous réunissons solutions digitales et expertise technique pour donner à votre projet
              une réponse claire, utile et durable.
            </p>
            <div className="home-next-actions">
              <Button asChild size="lg">
                <SiteLink href="/demander-un-devis">
                  Donnons vie à votre projet <ArrowUpRight />
                </SiteLink>
              </Button>
              <SiteLink href="/services" className="home-next-text-link">
                Explorer les 9 expertises <ArrowRight />
              </SiteLink>
            </div>
            <div className="home-next-facts" aria-label="KONFORTECH en bref">
              <div><strong>02</strong><span>Pôles<br />complémentaires</span></div>
              <div><strong>09</strong><span>Domaines<br />d’expertise</span></div>
              <div><MapPin /><span>Ancrage local<br />Vision durable</span></div>
            </div>
          </div>

          <div className="home-next-hero-visual" aria-hidden="true">
            <SiteLink href="/services/developpement-web" className="home-next-float-card is-digital" tabIndex={-1}>
              <Image src={getExpertiseImage("developpement-web")} alt="" priority />
              <span><Code2 /> Solutions digitales <ArrowUpRight /></span>
            </SiteLink>
            <SiteLink href="/services/energie-solaire" className="home-next-float-card is-technical" tabIndex={-1}>
              <Image src={getExpertiseImage("energie-solaire")} alt="" priority />
              <span><Snowflake /> Ingénierie technique <ArrowUpRight /></span>
            </SiteLink>
            <span className="home-next-orbit">CONCEVOIR · CONNECTER · DURER ·</span>
          </div>
        </div>
        <a className="home-next-scroll" href="#expertises">
          <span>Découvrir</span><ArrowDown />
        </a>
      </section>

      <div className="home-next-marquee" aria-hidden="true">
        <div>
          <span>Développement web</span><i>+</i><span>Applications métier</span><i>+</i>
          <span>Froid & climatisation</span><i>+</i><span>Énergie solaire</span><i>+</i>
          <span>Maintenance</span><i>+</i><span>Électricité</span><i>+</i>
          <span>Développement web</span><i>+</i><span>Applications métier</span><i>+</i>
          <span>Froid & climatisation</span><i>+</i><span>Énergie solaire</span><i>+</i>
          <span>Maintenance</span><i>+</i><span>Électricité</span><i>+</i>
        </div>
      </div>

      <section id="expertises" className="home-next-expertises">
        <div className="container-page">
          <div className="home-next-section-heading" data-reveal>
            <div>
              <span className="eyebrow">01 / Deux univers, une exigence</span>
              <h2>Un projet. <em>Neuf façons</em><br />de le faire avancer.</h2>
            </div>
            <div>
              <p>
                Du site qui vous rend visible à l’installation qui sécurise votre quotidien,
                chaque expertise répond à un besoin concret.
              </p>
              <SiteLink href="/services" className="text-link">Toutes nos expertises <ArrowUpRight /></SiteLink>
            </div>
          </div>
          <div className="home-next-service-grid">
            {services.map((service, index) => (
              <SiteLink
                href={`/services/${service.slug}`}
                className={`home-next-service-card ${service.pillar === "digital" ? "is-digital" : "is-technical"}`}
                key={service.slug}
                data-reveal
              >
                <div className="home-next-service-photo">
                  <Image src={getExpertiseImage(service.slug)} alt={`Illustration de l’expertise ${service.title}`} />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <i><ArrowUpRight /></i>
                </div>
                <div className="home-next-service-body">
                  <small>{service.pillar === "digital" ? "Pôle digital" : "Pôle technique"}</small>
                  <h3>{service.title}</h3>
                  <p>{service.excerpt}</p>
                  <strong>Découvrir l’expertise <ArrowRight /></strong>
                </div>
              </SiteLink>
            ))}
          </div>
          <p className="home-next-illustration-note">Photographies d’illustration des domaines d’intervention.</p>
        </div>
      </section>

      <section className="home-next-projects">
        <div className="container-page">
          <div className="home-next-section-heading" data-reveal>
            <div>
              <span className="eyebrow">02 / Du concret, pas des promesses</span>
              <h2>Les idées deviennent<br /><em>des réalisations.</em></h2>
            </div>
            <SiteLink href="/realisations" className="text-link">Explorer le portfolio <ArrowUpRight /></SiteLink>
          </div>
          <div className="home-next-project-grid">
            {selected.map((project, index) => (
              <SiteLink href={`/realisations/${project.slug}`} className="home-next-project" key={project.slug} data-reveal>
                <div className="home-next-project-frame">
                  <span className="home-next-browser-bar"><i /><i /><i /></span>
                  <Image src={project.image ?? ""} alt={`Site ${project.title} réalisé par KONFORTECH BÉNIN`} />
                  <span className="home-next-project-open"><ArrowUpRight /></span>
                </div>
                <div className="home-next-project-caption">
                  <div><small>{project.category}{project.status ? ` · ${project.status}` : ""}</small><h3>{project.title}</h3></div>
                  <span>0{index + 1}</span>
                </div>
              </SiteLink>
            ))}
          </div>
        </div>
      </section>

      <section className="home-next-method">
        <div className="container-page home-next-method-layout">
          <div className="home-next-method-intro" data-reveal>
            <span className="eyebrow">03 / Notre façon de faire</span>
            <h2>Bien penser.<br />Bien faire.<br /><em>Faire durer.</em></h2>
            <p>
              Un seul interlocuteur, du premier échange au suivi. Nous comprenons avant de proposer,
              concevons avec rigueur et restons disponibles.
            </p>
            <SiteLink href="/a-propos" className="home-next-text-link">L’esprit KONFORTECH <ArrowUpRight /></SiteLink>
          </div>
          <ol className="home-next-method-list">
            {method.map(([title, detail], index) => (
              <li key={title} data-reveal>
                <span>0{index + 1}</span>
                <div><h3>{title}</h3><p>{detail}</p></div>
                <Check />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-next-event">
        <div className="container-page home-next-event-layout">
          <div className="home-next-event-photo" data-reveal>
            <Image src="/meb-2026/hero-salle.webp" alt="Participants et panélistes du Business Summit MEB 2026 à Abomey" />
            <span>Archive · 21 novembre 2026</span>
          </div>
          <div data-reveal>
            <span className="eyebrow">04 / Au-delà de nos projets</span>
            <h2>Faire émerger<br /><em>les idées de demain.</em></h2>
            <h3>Business Summit — MEB 2026</h3>
            <p>
              De la compétence à l’entreprise : entrepreneuriat technique et innovation numérique.
              Une rencontre à Abomey, portée par KONFORTECH BÉNIN.
            </p>
            <Button asChild variant="outline" size="lg">
              <SiteLink href="/meb-2026">Retour sur le Business Summit <ArrowUpRight /></SiteLink>
            </Button>
            <SiteLink href="/engagements-evenements" className="text-link">Nos engagements & événements <ArrowUpRight /></SiteLink>
          </div>
        </div>
      </section>

      <section className="home-next-journal">
        <div className="container-page">
          <div className="home-next-section-heading" data-reveal>
            <div><span className="eyebrow">05 / Ressources</span><h2>Partager le <em>savoir-faire.</em></h2></div>
            <SiteLink className="text-link" href="/blog">Tous les guides <ArrowUpRight /></SiteLink>
          </div>
          <div className="home-next-journal-grid">
            {articles.map((article) => {
              const assets = getGuideAssets(article.slug);
              return (
                <SiteLink key={article.slug} href={`/blog/${article.slug}`} className="home-next-article" data-reveal>
                  <div>{assets ? <Image src={assets.image} alt={`Photographie illustrative du guide ${article.title}`} /> : null}<span><Clock3 /> {article.readingMinutes} min</span></div>
                  <small>{article.category}</small>
                  <h3>{article.title}</h3>
                  <strong>Lire le guide <ArrowUpRight /></strong>
                </SiteLink>
              );
            })}
          </div>
        </div>
      </section>
      <TeamBand />
      <PartnerRibbon />
      <CtaBand />
    </>
  );
}
