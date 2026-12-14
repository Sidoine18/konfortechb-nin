import { ArrowDown, ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { mediaUrl } from "@/lib/media";
import { directors, sortedTeam, staff } from "@/data/team";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { MemberCard } from "@/components/team/MemberCard";
import { Button } from "@/components/site/Action";

const shortName = (name: string) => name.split(" ").slice(0, 2).join(" ");

export const metadata = pageMetadata({
  title: "L’équipe KONFORTECH BÉNIN — Direction, techniciens, développeurs et partenariats",
  description: `Rencontrez les ${sortedTeam().length} membres de l’équipe KONFORTECH BÉNIN à Abomey : ${sortedTeam().map((m) => shortName(m.name)).join(", ")}. Direction, commerce, développement web, énergie, électricité, administration et partenariats.`,
  path: "/equipe",
});

export default function TeamPage() {
  const members = sortedTeam();
  const absolute = (path: string) => (path.startsWith("http") ? path : `${SITE.url}${mediaUrl(path)}`);
  const teamLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Équipe KONFORTECH BÉNIN",
    url: `${SITE.url}/equipe`,
    itemListElement: members.map((m, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Person",
        "@id": `${SITE.url}/equipe#${m.slug}`,
        name: m.name,
        jobTitle: m.role,
        url: `${SITE.url}/equipe#${m.slug}`,
        worksFor: { "@id": `${SITE.url}/#organization` },
        ...(m.photo ? { image: absolute(m.photo) } : {}),
        ...(m.linkedin ? { sameAs: [m.linkedin] } : {}),
      },
    })),
  };

  return <>
    <JsonLd data={teamLd} />
    {/* Bandeau sans image : titre, texte et accès rapide à chaque membre. */}
    <section className="team-editorial-hero" style={{ minHeight: "auto" }}>
      <div className="container-page team-editorial-hero-copy">
        <span className="team-editorial-kicker">Des responsabilités claires. Une ambition commune.</span>
        <h1>L’équipe<br /><em>KONFORTECH BÉNIN.</em></h1>
        <p>La vision, le numérique, la relation client, les partenariats et la rigueur administrative : des compétences complémentaires au service de vos projets.</p>
        <nav aria-label="Accès rapide aux membres de l’équipe" className="mt-8">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {members.map((m) => (
              <li key={m.slug}>
                <a href={`#${m.slug}`} className="underline underline-offset-4 hover:opacity-80">
                  {shortName(m.name)} <span style={{ opacity: 0.7 }}>· {m.role.split(/ — | & | et /)[0]}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#collectif" className="team-editorial-discover">Rencontrer le collectif <ArrowDown aria-hidden /></a>
      </div>
    </section>
    <Breadcrumbs items={[{ name: "L’équipe", path: "/equipe" }]} />
    <section className="team-editorial-direction" id="collectif">
      <div className="container-page">
        <div className="team-editorial-heading" data-reveal><div><span className="eyebrow">01 / Impulser & coordonner</span><h2>Une vision.<br /><em>Des engagements concrets.</em></h2></div><p>La direction relie nos deux pôles d’expertise et donne le cap à chaque projet.</p></div>
        {directors().map((member) => <MemberCard key={member.slug} member={member} />)}
      </div>
    </section>
    <section className="team-editorial-staff">
      <div className="container-page">
        <div className="team-editorial-heading" data-reveal><div><span className="eyebrow">02 / Développer & accompagner</span><h2>Des rôles distincts.<br /><em>La même exigence.</em></h2></div><p>Chaque interlocuteur apporte sa contribution, de la première prise de contact au développement des solutions, aux partenariats et au suivi de l’entreprise.</p></div>
        <div className="team-editorial-staff-grid">{staff().map((member) => <MemberCard key={member.slug} member={member} />)}</div>
      </div>
    </section>
    <section className="team-editorial-closing"><div className="container-page"><div data-reveal><span className="eyebrow">Le prochain projet commence par un échange</span><h2>Parlons de ce que nous<br />pouvons <em>construire ensemble.</em></h2></div><div className="team-editorial-closing-actions"><Button href="/contact">Échanger avec l’équipe <ArrowUpRight aria-hidden /></Button><Button href="/carriere" variant="outline">Rejoindre KONFORTECH <ArrowUpRight aria-hidden /></Button></div></div></section>
  </>;
}
