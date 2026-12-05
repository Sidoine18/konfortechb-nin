import { mebProgramme, mebSpeakers } from "./meb";
export type EventCategory = "organized" | "participated";
export type CorporateEvent = {
  title: string;
  slug: string;
  category: EventCategory;
  date: string;
  location: string;
  description: string;
  role: string;
  organizers: string[];
  partners?: string[];
  speakers?: string[];
  programme: { horaire: string; titre: string; detail: string }[];
  coverImage: string;
  gallery?: string[];
  videos?: { title: string; url: string }[];
  testimonials?: { name: string; text: string }[];
  documents?: { title: string; url: string }[];
  published: boolean;
};
export const events: CorporateEvent[] = [
  {
    title: "Business Summit – MEB 2026",
    slug: "business-summit-meb-2026",
    category: "organized",
    date: "2026-11-21T09:00:00+01:00",
    location: "Centre universitaire d’Abomey, Bénin",
    description:
      "De la compétence à l’entreprise : entrepreneuriat technique et innovation numérique",
    role: "Organisateur du Business Summit dans le cadre du Mois de l’Entrepreneuriat au Bénin",
    organizers: ["KONFORTECH BÉNIN"],
    coverImage: "/meb-2026/affiche-meb-2026.webp",
    programme: mebProgramme,
    speakers: mebSpeakers.map((speaker) => speaker.name),
    published: true,
  },
];
export const isPastEvent = (date: string, now: Date = new Date()) =>
  new Date(date).getTime() < now.getTime();
export const getEvent = (slug: string) => events.find((e) => e.published && e.slug === slug);
export const filterEvents = (
  category: "all" | EventCategory,
  time: "all" | "past" | "upcoming",
  now: Date = new Date(),
) =>
  events.filter(
    (e) =>
      e.published &&
      (category === "all" || e.category === category) &&
      (time === "all" || (time === "past") === isPastEvent(e.date, now)),
  );
