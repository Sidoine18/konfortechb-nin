import Image from "@/components/site/SiteImage";
import { Mail, Linkedin, ArrowUpRight } from "lucide-react";
import type { TeamMember } from "@/data/team";
import { Button } from "@/components/ui/button";
import SiteLink from "@/components/site/SiteLink";

export function MemberCard({ member }: { member: TeamMember }) {
  return (
    <article id={member.slug} style={{ scrollMarginTop: 110 }} className={`team-profile ${member.isDirector ? "team-profile-director" : ""}`} data-reveal>
      <div className="team-profile-portrait">
        {member.photo ? <Image src={member.photo} alt={member.photoAlt ?? member.name} width={640} height={800} className="team-profile-photo" /> : <span>{member.name.charAt(0)}</span>}
        <span className="team-profile-index">K / 0{member.order}</span>
      </div>
      <div className="team-profile-copy">
        <span className="eyebrow">{member.department}</span>
        <h3>{member.name}</h3>
        <p className="team-profile-role">{member.role}</p>
        {member.bio && <p className="team-profile-bio">{member.bio}</p>}
        {member.expertise && <ul className="team-profile-expertise">{member.expertise.map((item) => <li key={item}>{item}</li>)}</ul>}
        <div className="team-profile-links">
          {member.isDirector && <SiteLink href="/direction" className="text-link">Rencontrer la direction <ArrowUpRight aria-hidden /></SiteLink>}
          {member.linkedin && <Button asChild variant="outline" size="icon"><a href={member.linkedin} target="_blank" rel="noopener noreferrer" title={`${member.name} sur LinkedIn`} aria-label={`${member.name} sur LinkedIn`}><Linkedin aria-hidden /></a></Button>}
          {member.email && <Button asChild variant="ghost" size="icon"><a href={`mailto:${member.email}`} title={`Écrire à ${member.name}`} aria-label={`Écrire à ${member.name}`}><Mail aria-hidden /></a></Button>}
        </div>
      </div>
    </article>
  );
}
