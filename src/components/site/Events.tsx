import { useState } from "react";
import { ArrowUpRight, CalendarDays, MapPin, Youtube } from "lucide-react";
import { SITE } from "@/lib/site";
import {
  events,
  filterEvents,
  isPastEvent,
  type EventCategory,
  type CorporateEvent,
} from "@/data/events";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import SiteLink from "./SiteLink";
import Image from "./SiteImage";
import { Gallery } from "@/components/sections/Gallery";
import { MebArchive } from "./MebArchive";
export function EventIndex() {
  const [category, setCategory] = useState<"all" | EventCategory>("all");
  const [time, setTime] = useState<"all" | "past" | "upcoming">("all");
  const items = filterEvents(category, time);
  return (
    <>
      <PageHero
        eyebrow="Engagements & événements"
        title="L’innovation prend vie. Ensemble."
        lede="Entrepreneuriat, technologie et transmission : notre engagement dans l’écosystème béninois."
      />
      <section className="container-page ev-families" aria-label="Deux familles d’engagements">
        {(
          [
            ["organized", "01", "Organisés par KONFORTECH", "Événements initiés, organisés ou coordonnés par l’entreprise."],
            ["participated", "02", "Participations & contributions", "Événements où KONFORTECH intervient, contribue ou apporte un soutien technique ou institutionnel."],
          ] as const
        ).map(([id, n, title, text]) => (
          <button
            key={id}
            type="button"
            className={`ev-family is-${id}`}
            aria-pressed={category === id}
            onClick={() => setCategory(category === id ? "all" : id)}
            data-reveal
          >
            <span>{n}</span>
            <strong>{title}</strong>
            <em>{text}</em>
            <small>{events.filter((e) => e.published && e.category === id).length} publié(s)</small>
          </button>
        ))}
      </section>
      <section className="container-page section-space">
        <div className="event-filters">
          <div role="group" aria-label="Catégorie d’événement">
            {[
              ["all", "Tous"],
              ["organized", "Organisés par KONFORTECH"],
              ["participated", "Participations & contributions"],
            ].map(([v, l]) => (
              <Button
                key={v}
                variant={category === v ? "secondary" : "ghost"}
                aria-pressed={category === v}
                onClick={() => setCategory(v as typeof category)}
              >
                {l}
              </Button>
            ))}
          </div>
          <label>
            Période{" "}
            <select value={time} onChange={(e) => setTime(e.target.value as typeof time)}>
              <option value="all">Tous les événements</option>
              <option value="past">Événements passés</option>
              <option value="upcoming">À venir</option>
            </select>
          </label>
        </div>
        {items.length ? (
          items.map((e) => (
            <article className="event-feature" key={e.slug}>
              <SiteLink href={`/engagements-evenements/${e.slug}`}>
                <Image src={e.coverImage} alt={`Visuel officiel — ${e.title}`} />
              </SiteLink>
              <div>
                <span className="eyebrow">
                  {e.category === "organized"
                    ? "Organisé par KONFORTECH"
                    : "Participation KONFORTECH"}{" "}
                  · {isPastEvent(e.date) ? "Archive" : "À venir"}
                </span>
                <h2>{e.title}</h2>
                <p>{e.description}</p>
                <p className="event-fact">
                  <CalendarDays />
                  {new Date(e.date).toLocaleDateString("fr-FR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
                <p className="event-fact">
                  <MapPin />
                  {e.location}
                </p>
                <Button asChild variant="outline" size="lg">
                  <SiteLink href={`/engagements-evenements/${e.slug}`}>
                    Découvrir l’événement
                    <ArrowUpRight />
                  </SiteLink>
                </Button>
              </div>
            </article>
          ))
        ) : (
          <div className="event-empty">
            <CalendarDays />
            <h2>Aucun événement publié dans cette sélection.</h2>
            <Button
              variant="outline"
              onClick={() => {
                setCategory("all");
                setTime("all");
              }}
            >
              Tous les événements
            </Button>
          </div>
        )}
      </section>
      <section className="container-page ev-youtube" data-reveal>
        <Youtube aria-hidden />
        <div>
          <span className="eyebrow">Vidéos</span>
          <h2>Nos événements en images, sur YouTube.</h2>
          <p>Les vidéos officielles de KONFORTECH BÉNIN sont publiées sur notre chaîne.</p>
        </div>
        <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer">
          Voir la chaîne <ArrowUpRight aria-hidden />
        </a>
      </section>
      <CtaBand
        title="Faisons avancer les idées."
        text="Une initiative, une rencontre ou un projet commun ? Échangeons."
      />
    </>
  );
}
export function EventArchive({ event = events[0] }: { event?: CorporateEvent }) {
  if (!event) return null;
  return event.slug === "business-summit-meb-2026" ? <MebArchive /> : <GenericEvent event={event} />;
}

function EventResources({ event }: { event: CorporateEvent }) {
  return (
    <>
      {Boolean(event.gallery?.length) && (
        <Gallery images={event.gallery ?? []} title={event.title} />
      )}{" "}
      {Boolean(event.videos?.length) && (
        <section className="section-space">
          <h2 className="section-title">Vidéos</h2>
          {event.videos?.map((v) => (
            <p key={v.url}>
              <a href={v.url} target="_blank" rel="noopener noreferrer" className="text-link">
                {v.title}
                <ArrowUpRight />
              </a>
            </p>
          ))}
        </section>
      )}
      {Boolean(event.documents?.length) && (
        <section className="section-space">
          <h2 className="section-title">Ressources</h2>
          {event.documents?.map((d) => (
            <p key={d.url}>
              <a href={d.url} className="text-link" target="_blank" rel="noopener noreferrer">
                {d.title}
                <ArrowUpRight />
              </a>
            </p>
          ))}
        </section>
      )}
      {Boolean(event.testimonials?.length) && (
        <section className="section-space">
          <h2 className="section-title">Témoignages</h2>
          {event.testimonials?.map((t) => (
            <blockquote className="editorial-item" key={t.name}>
              <p>{t.text}</p>
              <cite>{t.name}</cite>
            </blockquote>
          ))}
        </section>
      )}
    </>
  );
}
function GenericEvent({ event }: { event: CorporateEvent }) {
  return (
    <>
      <PageHero
        eyebrow={
          event.category === "organized" ? "Organisé par KONFORTECH" : "Participation KONFORTECH"
        }
        title={event.title}
        lede={event.description}
      />
      <section className="container-page section-space">
        <span className="archive-label">
          {isPastEvent(event.date) ? "Événement passé" : "À venir"} ·{" "}
          {new Date(event.date).toLocaleDateString("fr-FR")}
        </span>
        <Image
          src={event.coverImage}
          alt={`Visuel officiel — ${event.title}`}
          className="max-h-[600px] w-full object-contain"
        />
        <div className="prose-page">
          <h2>Le rôle de KONFORTECH</h2>
          <p>{event.role}</p>
          <p>{event.location}</p>
          <h2>Organisateurs</h2>
          <p>{event.organizers.join(" · ")}</p>
          {Boolean(event.partners?.length) && (
            <>
              <h2>Partenaires confirmés</h2>
              <p>{event.partners?.join(" · ")}</p>
            </>
          )}
          {Boolean(event.speakers?.length) && (
            <>
              <h2>Intervenants confirmés</h2>
              <p>{event.speakers?.join(" · ")}</p>
            </>
          )}
          {Boolean(event.programme.length) && (
            <>
              <h2>Programme</h2>
              <ol className="programme">
                {event.programme.map((p) => (
                  <li key={p.titre}>
                    <span>{p.horaire}</span>
                    <div>
                      <h3>{p.titre}</h3>
                      <p>{p.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
        <EventResources event={event} />
      </section>
      <CtaBand />
    </>
  );
}
