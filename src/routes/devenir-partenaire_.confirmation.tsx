import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { proposalKinds, proposalLabels, type ProposalKind } from "@/lib/partnership-validation";
import { Button } from "@/components/site/Action";

export const Route = createFileRoute("/devenir-partenaire_/confirmation")({
  head: () => pageMetadata({ title: "Votre proposition — Confirmation", description: "Confirmation de transmission d’une proposition de partenariat ou de sponsoring à KONFORTECH BÉNIN.", path: "/devenir-partenaire/confirmation", noIndex: true }),
  component: ProposalConfirmation,
});
function ProposalConfirmation() {
  const [kind, setKind] = useState<ProposalKind>();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const value = sessionStorage.getItem("konfortech-proposal-sent");
    const valid = proposalKinds.find(k => k === value);
    setKind(valid); setReady(true);
  }, []);
  return <section className="proposal-confirmation"><div className="container-page">
    {kind ? <><CheckCircle2 className="confirmation-icon" /><span className="eyebrow">Transmission confirmée</span><h1>Merci pour votre intérêt<br />envers KONFORTECH BÉNIN.</h1><p>Votre proposition a été transmise. Notre équipe pourra l’examiner et revenir vers vous en fonction de sa pertinence et des possibilités de collaboration.</p><p>Nous vous remercions de vouloir construire des opportunités avec nous.</p><div className="confirmation-summary"><span>Démarche</span><strong>{proposalLabels[kind]}</strong><span>Statut</span><strong>Transmise pour examen</strong></div></> : <><span className="eyebrow">Partenariats & sponsoring</span><h1>{ready ? "Construisons des opportunités ensemble." : "Votre proposition"}</h1>{ready && <p>Aucune transmission n’est confirmée dans cette session. Présentez votre proposition depuis le formulaire dédié.</p>}<Button href="/devenir-partenaire">Proposer une collaboration <ArrowUpRight /></Button></>}
    <div className="mt-8"><Button href="/" variant="outline">Retour vers le site <ArrowUpRight /></Button></div>
  </div></section>;
}