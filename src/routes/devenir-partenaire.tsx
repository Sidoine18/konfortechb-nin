import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowDown, Handshake, HeartHandshake, ArrowUpRight } from "lucide-react";
import { z } from "zod";
import { pageMetadata } from "@/lib/seo";
import { proposalKinds, partnershipTypes, sponsorshipTypes, type ProposalKind } from "@/lib/partnership-validation";
import { PartnershipForm } from "@/components/forms/PartnershipForm";
import { Button } from "@/components/ui/button";
import SiteLink from "@/components/site/SiteLink";

export const Route = createFileRoute("/devenir-partenaire")({
  validateSearch: (search: Record<string, unknown>): { demarche?: ProposalKind } => {
    const result = z.enum(proposalKinds).safeParse(search["demarche"]);
    return result.success ? { demarche: result.data } : {};
  },
  head: () => pageMetadata({ title: "Partenariats & sponsoring", description: "Proposez une collaboration technique, commerciale, institutionnelle ou un sponsoring à KONFORTECH BÉNIN. Un parcours dédié pour présenter votre structure et votre proposition.", path: "/devenir-partenaire" }),
  component: CollaborationPage,
});

function CollaborationPage() {
  const { demarche = "partenariat" } = Route.useSearch();
  const navigate = useNavigate();
  function choose(kind: ProposalKind, scroll = false) {
    void navigate({ to: "/devenir-partenaire", search: { demarche: kind }, replace: true, resetScroll: false });
    if (scroll) document.getElementById("proposition")?.scrollIntoView({ behavior: "smooth" });
  }
  return <>
    <section className="collab-intro"><div className="container-page"><span className="eyebrow">KONFORTECH BÉNIN / Partenariats & sponsoring</span><h1>Et si nous construisions<br />quelque chose <em>ensemble ?</em></h1><div className="collab-intro-bottom"><p>Chez KONFORTECH BÉNIN, nous croyons aux collaborations qui créent de la valeur, stimulent l’innovation et ouvrent de nouvelles perspectives. Entreprises, institutions, organisations et porteurs de projets : explorons ensemble les opportunités de partenariat et de sponsoring.</p><a href="#parcours" className="text-link">Deux façons d’avancer <ArrowDown /></a></div></div></section>
    <section id="parcours" className="collab-pathways"><div className="container-page collab-path-grid">
      <div className="collab-path"><div className="collab-path-heading"><span className="eyebrow">01 / Collaborer</span><Handshake aria-hidden /></div><h2>Devenir partenaire.</h2><p>Des collaborations adaptées aux objectifs et aux compétences de chaque structure. Explorons les synergies qui font sens pour vous et pour KONFORTECH.</p><ul>{partnershipTypes.map(t => <li key={t}>{t}</li>)}</ul><Button size="lg" variant="outline" onClick={() => choose("partenariat", true)}>Proposer un partenariat <ArrowUpRight /></Button></div>
      <div className="collab-path collab-sponsor"><div className="collab-path-heading"><span className="eyebrow">02 / Soutenir</span><HeartHandshake aria-hidden /></div><h2>Devenir sponsor.</h2><p>Soutenir les initiatives de KONFORTECH et explorer des possibilités de visibilité et de valorisation, selon les modalités convenues ensemble.</p><ul>{sponsorshipTypes.map(t => <li key={t}>{t}</li>)}</ul><Button size="lg" onClick={() => choose("sponsoring", true)}>Proposer un sponsoring <ArrowUpRight /></Button></div>
    </div></section>
    <section className="proposal-section"><div className="container-page"><div className="proposal-title"><span className="eyebrow">Une proposition. De nouvelles perspectives.</span><h2>Parlons de votre ambition.</h2><p>Présentez votre structure, vos objectifs et les ressources que vous souhaitez mobiliser.</p></div><PartnershipForm kind={demarche} onKindChange={choose} /></div></section>
    <section className="collab-final"><div className="container-page"><span className="eyebrow">Construire ensemble, avancer durablement.</span><h2>Des collaborations utiles.<br />Une valeur partagée.</h2><Button asChild variant="outline" size="lg"><SiteLink href="/partenaires">Rencontrer nos partenaires <ArrowUpRight /></SiteLink></Button></div></section>
  </>;
}