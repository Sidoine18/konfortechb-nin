import { ArrowDown, ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { directors, staff } from "@/data/team";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { MemberCard } from "@/components/team/MemberCard";
import Image from "@/components/site/SiteImage";
import { Button } from "@/components/site/Action";

export const metadata = pageMetadata({
  title: "L’équipe KONFORTECH BÉNIN — Direction, digital & accompagnement",
  description: "Rencontrez Sidoine Ahizigbe, Gloria Caroline Sèminvo TOSSOU, Charlie LOKOSSOU et Benoît Aïzan : direction, développement web, commerce et administration de KONFORTECH BÉNIN.",
  path: "/equipe",
});

export default function TeamPage() {
  return <>
    <section className="team-editorial-hero">
      <Image src="/meb-2026/hero-salle.webp" alt="Rencontre à Abomey lors du Business Summit MEB 2026 porté par KONFORTECH BÉNIN" priority className="team-editorial-background" />
      <div className="team-editorial-shade" />
      <div className="container-page team-editorial-hero-copy">
        <span className="team-editorial-kicker">Des responsabilités claires. Une ambition commune.</span>
        <h1>L’équipe<br /><em>KONFORTECH BÉNIN.</em></h1>
        <p>La vision, le numérique, la relation client et la rigueur administrative : des compétences complémentaires au service de vos projets.</p>
        <a href="#collectif" className="team-editorial-discover">Rencontrer le collectif <ArrowDown aria-hidden /></a>
      </div>
      <span className="team-editorial-caption">Business Summit MEB 2026 · Abomey</span>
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
        <div className="team-editorial-heading" data-reveal><div><span className="eyebrow">02 / Développer & accompagner</span><h2>Des rôles distincts.<br /><em>La même exigence.</em></h2></div><p>Chaque interlocuteur apporte sa contribution, de la première prise de contact au développement des solutions et au suivi de l’entreprise.</p></div>
        <div className="team-editorial-staff-grid">{staff().map((member) => <MemberCard key={member.slug} member={member} />)}</div>
      </div>
    </section>
    <section className="team-editorial-closing"><div className="container-page"><div data-reveal><span className="eyebrow">Le prochain projet commence par un échange</span><h2>Parlons de ce que nous<br />pouvons <em>construire ensemble.</em></h2></div><div className="team-editorial-closing-actions"><Button href="/contact">Échanger avec l’équipe <ArrowUpRight aria-hidden /></Button><Button href="/carriere" variant="outline">Rejoindre KONFORTECH <ArrowUpRight aria-hidden /></Button></div></div></section>
  </>;
}