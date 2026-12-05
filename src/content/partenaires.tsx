import { ArrowUpRight, ArrowDown, Plus } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { activePartners } from "@/data/partners";
import { Button } from "@/components/site/Action";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = pageMetadata({
  title: "Partenaires — Notre écosystème",
  description: "Solution Now (SNOW), Les Fruits de l’Iroko et JS TECH BÉNIN : découvrez les trois partenaires officiels de KONFORTECH BÉNIN et proposez une collaboration.",
  path: "/partenaires",
});

export default function PartnersPage() {
  const partners = activePartners();
  return <>
    <section className="partners-intro">
      <div className="container-page">
        <div className="partners-kicker"><span className="eyebrow">KONFORTECH BÉNIN / Partenaires</span><span className="eyebrow">03 partenaires · Une ambition commune</span></div>
        <h1>Ensemble,<br />nous allons <em>plus loin.</em></h1>
        <div className="partners-intro-bottom">
          <p>Chez KONFORTECH BÉNIN, nous croyons que les collaborations solides contribuent à faire émerger des solutions plus ambitieuses. Nous construisons notre développement avec des partenaires qui partagent notre volonté d’avancer, d’innover et de créer de la valeur.</p>
          <a href="#ecosysteme" className="text-link">Découvrir notre écosystème <ArrowDown aria-hidden /></a>
        </div>
        <div className="partners-constellation" aria-label="Nos trois partenaires officiels">
          {partners.map((p, i) => <a href={`#partenaire-${i + 1}`} key={p.name} className="partner-intro-logo"><img src={p.logo} alt={`Logo officiel ${p.name}`} /><span>{p.shortName ?? p.name}</span></a>)}
          <span className="partner-plus" aria-hidden><Plus /></span>
        </div>
      </div>
    </section>
    <Breadcrumbs items={[{ name: "Partenaires", path: "/partenaires" }]} />
    <div id="ecosysteme">
      {partners.map((p, i) => <section id={`partenaire-${i + 1}`} key={p.name} className={`partner-band partner-band-${i + 1}`}>
        <div className="container-page partner-presentation" data-reveal>
          <div className="partner-logo-stage"><span className="partner-corner" aria-hidden>+</span><img src={p.logo} alt={`Logo officiel de ${p.name}`} loading="lazy" /><span className="partner-logo-caption">Identité officielle / {p.shortName ?? p.name}</span></div>
          <div className="partner-editorial"><span className="eyebrow">Partenaire 0{i + 1} / KONFORTECH BÉNIN</span><h2>{p.name}</h2><div className="partner-rule" /><p>{p.description ?? "Un partenaire de notre écosystème. Une collaboration qui s’inscrit dans notre volonté de construire ensemble et d’avancer durablement."}</p>{p.url && <Button href={p.url} external variant={i === 1 ? "light" : "outline"}>Découvrir {p.name} <ArrowUpRight aria-hidden /></Button>}</div>
        </div>
      </section>)}
    </div>
    <section className="partners-closing"><div className="container-page"><span className="eyebrow">La prochaine collaboration commence ici</span><h2>Les grandes ambitions<br />se construisent ensemble.</h2><p>Vous souhaitez collaborer avec KONFORTECH BÉNIN, développer des synergies ou explorer une opportunité de partenariat ? Nous serions heureux d’échanger avec vous.</p><div className="collab-actions"><Button href="/devenir-partenaire">Devenir partenaire <ArrowUpRight /></Button><Button href="/devenir-partenaire?demarche=sponsoring" variant="outline">Devenir sponsor <ArrowUpRight /></Button></div></div></section>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "Partenaires officiels de KONFORTECH BÉNIN", itemListElement: partners.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Organization", name: p.name, ...(p.url ? { url: p.url } : {}) } })) }} />
  </>;
}