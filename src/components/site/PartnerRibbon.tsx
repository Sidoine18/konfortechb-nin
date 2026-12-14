import { useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { activePartners } from "@/data/partners";
import { Button } from "@/components/ui/button";
import SiteLink from "./SiteLink";

export function PartnerRibbon() {
  const [paused, setPaused] = useState(false);
  const partners = activePartners();
  return <section className="home-partner-band" aria-label="Nos partenaires">
    <div className="container-page home-partner-heading"><div><span className="eyebrow">07 / Notre réseau</span><h2>Nos partenaires.</h2></div><div><SiteLink href="/partenaires" className="text-link">Découvrir les partenaires <ArrowUpRight aria-hidden /></SiteLink><Button variant="outline" size="icon" onClick={() => setPaused(!paused)} aria-pressed={paused} aria-label={paused ? "Reprendre le défilement des partenaires" : "Mettre en pause le défilement des partenaires"} title={paused ? "Reprendre" : "Mettre en pause"}>{paused ? <Play aria-hidden /> : <Pause aria-hidden />}</Button></div></div>
    <div className={`home-partner-window ${paused ? "is-paused" : ""}`}><div className="home-partner-track">
      {[0, 1].map((copy) => <div className="home-partner-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>{partners.map((partner) => {
        const content = <><img src={partner.logo} alt={copy === 0 ? `Logo officiel ${partner.name}` : ""} loading="lazy" /><span>{partner.name}</span></>;
        return copy === 0 && partner.url ? <a key={partner.name} href={partner.url} target="_blank" rel="noopener noreferrer" className="home-partner-item" title={partner.name}>{content}</a> : <div key={partner.name} className="home-partner-item">{content}</div>;
      })}</div>)}
    </div></div>
  </section>;
}
