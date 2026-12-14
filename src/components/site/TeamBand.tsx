import { ArrowUpRight } from "lucide-react";
import { sortedTeam } from "@/data/team";
import SiteLink from "./SiteLink";
import Image from "./SiteImage";

/** Section d'accueil « Notre équipe » : un portrait par membre, lien direct vers sa fiche. */
export function TeamBand() {
  const members = sortedTeam();
  return (
    <section className="home-next-journal" aria-label="Notre équipe">
      <div className="container-page">
        <div className="home-next-section-heading" data-reveal>
          <div>
            <span className="eyebrow">06 / Notre équipe</span>
            <h2>Des visages, des <em>compétences.</em></h2>
          </div>
          <SiteLink className="text-link" href="/equipe">
            Rencontrer toute l’équipe <ArrowUpRight />
          </SiteLink>
        </div>
        <ul className="grid list-none grid-cols-2 gap-x-5 gap-y-9 p-0 md:grid-cols-3 lg:grid-cols-4" data-reveal>
          {members.map((m) => (
            <li key={m.slug}>
              <a href={`/equipe#${m.slug}`} className="group block" aria-label={`${m.name}, ${m.role}`}>
                <div className="aspect-[4/5] overflow-hidden rounded-sm bg-muted">
                  {m.photo ? (
                    <Image
                      src={m.photo}
                      alt={m.photoAlt ?? m.name}
                      width={480}
                      height={600}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <span className="flex h-full items-center justify-center text-5xl text-muted-foreground">
                      {m.name.charAt(0)}
                    </span>
                  )}
                </div>
                <h3 className="mt-4 text-base font-semibold leading-snug">{m.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{m.role}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
