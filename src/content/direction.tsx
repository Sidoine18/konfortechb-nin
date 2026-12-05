import { ArrowUpRight, Quote } from "lucide-react";
import Image from "@/components/site/SiteImage";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { ceo } from "@/data/ceo";
import { directors } from "@/data/team";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata = pageMetadata({
  title: "Direction — Sidoine Ahizigbe, fondateur & CEO",
  description: `Sidoine Ahizigbe, fondateur et CEO de ${SITE.name} : vision, philosophie et message, entre froid, climatisation, numérique et entrepreneuriat.`,
  path: "/direction",
  image: "/gallery/team/sidoine-ahizigbe.jpg",
});

export default function DirectionPage() {
  const director = directors()[0];
  const photo = director?.photo ?? "/gallery/team/sidoine-ahizigbe.jpg";

  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: ceo.name,
    jobTitle: "Fondateur & CEO",
    worksFor: { "@id": `${SITE.url}/#organization` },
    url: `${SITE.url}/direction`,
    image: `${SITE.url}${photo}`,
    sameAs: [ceo.site, ...(director?.linkedin ? [director.linkedin] : [])],
  };

  return (
    <>
      <JsonLd data={personLd} />

      {/* 01 — Présentation */}
      <section className="ceo-hero ceo-animated">
        <div className="container-page ceo-hero-grid">
          <div className="ceo-hero-text">
            <span className="eyebrow">01 — La direction</span>
            <h1>
              Sidoine
              <br />
              <span>Ahizigbe</span>
            </h1>
            <p className="ceo-role">{ceo.title}</p>
            <p className="ceo-lede">{ceo.intro}</p>
            <a className="ceo-link" href={ceo.site} target="_blank" rel="noopener noreferrer">
              Découvrir mon univers et mon parcours <ArrowUpRight aria-hidden />
            </a>
          </div>
          <figure className="ceo-portrait">
            <Image
              src={photo}
              alt={director?.photoAlt ?? `${ceo.name}, fondateur de ${SITE.name}`}
              priority
            />
            <figcaption>Abomey · Bénin</figcaption>
          </figure>
        </div>
      </section>
      <Breadcrumbs items={[{ name: "Direction", path: "/direction" }]} />

      <section className="container-page ceo-quote" data-reveal>
        <Quote aria-hidden />
        <blockquote>« {ceo.quote} »</blockquote>
        <cite>— {ceo.name}, sur son site officiel</cite>
      </section>

      <div className="ceo-marquee" aria-hidden>
        <div>
          {[0, 1].map((k) =>
            ceo.expertises.map((e) => <span key={k + e.title}>{e.title} ✦</span>),
          )}
        </div>
      </div>

      {/* 02 — Vision / 03 — Philosophie */}
      <section className="ceo-dark">
        <div className="container-page ceo-split">
          <div data-reveal>
            <span className="eyebrow">02 — Vision</span>
            <p className="ceo-big">{ceo.vision}</p>
          </div>
          <div data-reveal>
            <span className="eyebrow">03 — Philosophie</span>
            <p>
              L’énergie et le digital, réunis dans une même exigence technique. Comprendre le
              terrain avant de proposer, relier le froid, la technologie et la communication, et
              transformer des idées en solutions concrètes et durables.
            </p>
            <ul className="ceo-expertises">
              {ceo.expertises.map((e, i) => (
                <li key={e.title} style={{ animationDelay: `${i * 90}ms` }}>
                  <strong>{e.title}</strong>
                  <span>{e.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 06 — Direction de KONFORTECH */}
      <section className="ceo-band">
        <div className="container-page ceo-split">
          <div data-reveal>
            <span className="eyebrow">04 — Diriger KONFORTECH</span>
            <h2>Une même exigence pour le numérique et l’ingénierie.</h2>
          </div>
          <div data-reveal>
            <p>{ceo.ambitions}</p>
            <p>
              Ces ambitions guident {SITE.name} : des installations qui continuent de fonctionner
              des années après leur mise en service, et des outils numériques adaptés aux réalités
              des entreprises béninoises.
            </p>
          </div>
        </div>
      </section>

      {/* 05 — Message */}
      <section className="container-page ceo-message" data-reveal>
        <span className="eyebrow">05 — Message du dirigeant</span>
        <p>
          « De l’UNSTIM aux projets numériques, du terrain aux engagements associatifs : je
          construis des solutions utiles et je fais grandir les idées avec les autres.
          Construisons le futur, ensemble. »
        </p>
        <cite>— {ceo.name}</cite>
      </section>

    </>
  );
}
