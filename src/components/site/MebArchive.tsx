import { ArrowDown, ArrowUpRight, CalendarDays, Download, MapPin, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Gallery } from "@/components/sections/Gallery";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { mebCover, mebMedia, mebPanelTheme, mebProgramme, mebSpeakers } from "@/data/meb";
import { SITE } from "@/lib/site";
import Image from "./SiteImage";
import SiteLink from "./SiteLink";

export function MebArchive() {
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Event", name: "Business Summit — MEB 2026 · Abomey", startDate: "2026-11-21T09:00:00+01:00", endDate: "2026-11-21T14:00:00+01:00", image: mebCover, description: "De la compétence à l’entreprise : entrepreneuriat technique et innovation numérique", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode", location: { "@type": "Place", name: "Centre universitaire d’Abomey", address: { "@type": "PostalAddress", addressLocality: "Abomey", addressCountry: "BJ" } }, organizer: { "@type": "Organization", name: "KONFORTECH BÉNIN", url: "https://konfortechbenin.online" } }} />
    <section className="meb-cover">
      <Image src={mebCover} alt="Participants du Business Summit MEB 2026 au centre universitaire d’Abomey" className="meb-cover-photo" priority />
      <div className="container-page meb-cover-content">
        <SiteLink href="/engagements-evenements" className="meb-back">← Engagements & événements</SiteLink>
        <span className="meb-kicker">Mois de l’Entrepreneuriat au Bénin · Étape d’Abomey</span>
        <h1>Business Summit<span>MEB 2026<span className="text-accent-strong">.</span></span></h1>
        <p className="meb-slogan">Le déclic entrepreneurial.</p>
        <p className="meb-cover-lede">De la compétence à l’entreprise : entrepreneuriat technique et innovation numérique.</p>
        <div className="meb-cover-actions">
          <Button asChild size="lg"><a href="#meb-retour">Revivre la rencontre <ArrowDown /></a></Button>
          <span className="meb-closed">Événement passé · Inscriptions closes</span>
        </div>
      </div>
    </section>
    <div className="meb-facts-band"><div className="container-page meb-facts">
      <div><CalendarDays /><span><small>Date</small><strong>21 novembre 2026</strong></span></div>
      <div><MapPin /><span><small>Lieu</small><strong>Centre universitaire d’Abomey</strong></span></div>
      <div><span className="meb-fact-number">09—14</span><span><small>Horaires annoncés</small><strong>Une matinée intensive</strong></span></div>
    </div></div>
    <nav className="meb-nav container-page" aria-label="Dans cette archive">
      <a href="#meb-retour">La rencontre</a><a href="#meb-panel">Les intervenants</a><a href="#meb-programme">Le programme</a><a href="#meb-images">En images</a><a href="#meb-documents">Documents</a>
    </nav>
    <section id="meb-retour" className="container-page meb-section meb-intro">
      <div><span className="eyebrow">01 / La rencontre</span><h2>La compétence.<br />L’idée. <span>Le passage à l’action.</span></h2></div>
      <div><p className="meb-lede">À Abomey, le Business Summit du MEB 2026 a réuni les métiers techniques, l’entrepreneuriat et l’innovation numérique autour d’une même question : comment transformer le savoir-faire en entreprise ?</p><p>Coordonnée par KONFORTECH BÉNIN, cette étape a proposé un panel, une masterclass et des échanges avec les participants. Cette archive rassemble le programme communiqué et les photographies de la rencontre.</p><div className="meb-organizers"><Image src="/meb-2026/logo-konfortech.webp" alt="KONFORTECH BÉNIN" /><Image src="/meb-2026/logo-adpme.webp" alt="ADPME" /><Image src="/meb-2026/logo-meb.webp" alt="Mois de l’Entrepreneuriat au Bénin" /></div></div>
    </section>
    <section id="meb-panel" className="meb-panel-band"><div className="container-page meb-section">
      <span className="eyebrow">02 / Regards croisés</span><div className="meb-panel-heading"><h2>Une question.<br />Des expertises complémentaires.</h2><p>{mebPanelTheme}</p></div>
      <div className="meb-speakers">{mebSpeakers.map(s => <article key={s.name} className="meb-speaker" data-reveal><div className="meb-speaker-photo"><Image src={s.image} alt={s.name} /></div><span className="meb-speaker-tag">{s.tag}</span><h3>{s.name}</h3><p>{s.role}</p></article>)}</div>
      <div className="meb-moderator"><Image src={mebMedia.moderateur.url} alt="Sidoine Ahizigbe durant le panel" /><div><span className="eyebrow">Modération & coordination</span><h3>Sidoine AHIZIGBE</h3><p>CEO de KONFORTECH BÉNIN · Coordinateur de l’activité</p></div><SiteLink href="/direction">La direction <ArrowUpRight /></SiteLink></div>
    </div></section>
    <section className="container-page meb-section meb-masterclass"><figure><Image src={mebMedia.masterclass.url} alt="Affiche officielle de la masterclass de Keaden Osee BAMIDELE" /><figcaption>Affiche officielle · MEB 2026, Abomey</figcaption></figure><div><span className="eyebrow">03 / Masterclass</span><h2>De la compétence<br /><span>au business.</span></h2><p className="meb-lede">Avec Keaden Osee BAMIDELE, CEO de SNOW.</p><p>Au cœur du programme : une masterclass consacrée au passage du savoir-faire à l’activité entrepreneuriale, suivie d’un temps de questions et de réponses avec les participants.</p><span className="meb-rule-label">Savoir-faire → Entrepreneuriat</span></div></section>
    <section id="meb-programme" className="meb-programme-band"><div className="container-page meb-section meb-programme-layout"><div><span className="eyebrow">04 / Programme officiel</span><h2>Le fil de<br />la rencontre.</h2><p>Samedi 21 novembre 2026<br />09h00 – 14h00</p><p>Déroulé communiqué pour l’étape d’Abomey.</p><Button asChild variant="outline" size="lg"><a href={mebMedia.programme.url} download="Programme-Officiel-MEB2026-Abomey.pdf"><Download /> Programme PDF</a></Button></div><ol className="meb-timeline">{mebProgramme.map((p,i) => <li key={p.titre}><span>{String(i+1).padStart(2,"0")}</span><div><h3>{p.titre}</h3><p>{p.detail}</p></div></li>)}</ol></div></section>
    <section id="meb-images" className="container-page meb-section"><span className="eyebrow">05 / Retour en images</span><div className="meb-section-heading"><h2>Les visages de cette rencontre.</h2><p>Photographies du Business Summit · Abomey</p></div><figure className="meb-group"><Image src={mebMedia.ensemble.url} alt="Photo d’ensemble des participants et intervenants du Business Summit à Abomey" /><figcaption>La photo d’ensemble · 21 novembre 2026</figcaption></figure><Gallery images={[mebMedia.public.url, mebMedia.moderateur.url, ...mebSpeakers.map(s=>s.image)]} title="Business Summit MEB 2026 · Abomey" /></section>
    <section id="meb-documents" className="meb-documents-band"><div className="container-page meb-section"><span className="eyebrow">06 / Documents & prolongements</span><h2>Conserver. Partager. Continuer.</h2><div className="meb-documents"><div><h3>Les documents de l’événement</h3><p>Programme officiel et visuels de communication de l’étape d’Abomey.</p><Button asChild variant="outline" size="lg"><a href={mebMedia.programme.url} download="Programme-Officiel-MEB2026-Abomey.pdf"><Download /> Télécharger le programme</a></Button><div className="meb-posters"><Gallery images={["/meb-2026/affiche-meb-2026.webp",mebMedia.masterclass.url,mebMedia.invites.url]} title="Affiches officielles MEB 2026" /></div><p className="meb-caption">Le visuel des sociétés et personnalités conviées est conservé à titre documentaire ; il ne constitue pas une confirmation de présence.</p></div><div className="meb-follow"><Youtube /><h3>L’élan continue.</h3><p>Retrouvez les publications officielles de KONFORTECH BÉNIN sur notre chaîne YouTube.</p><Button asChild variant="outline" size="lg"><a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer">Voir la chaîne <ArrowUpRight /></a></Button><p>Une initiative ou une collaboration ?</p><a className="text-link" href={`tel:${SITE.phoneE164}`}>{SITE.phoneDisplay} · Principal</a><a className="text-link" href={`tel:${SITE.phone2E164}`}>{SITE.phone2Display} · Secondaire</a><SiteLink href="/meb-2026/confidentialite" className="text-link">Confidentialité des données MEB <ArrowUpRight /></SiteLink></div></div></div></section>
    <CtaBand title="Faisons avancer les idées." text="Échangeons autour de vos projets techniques et entrepreneuriaux." />
  </>;
}