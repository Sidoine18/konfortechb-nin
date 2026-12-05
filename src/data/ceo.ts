/**
 * Contenus du fondateur — repris uniquement de son site officiel
 * https://sidoineahizigbe.online/ (consulté le 24/11/2026). Rien n'est inventé.
 */
export const ceo = {
  name: "Sidoine Ahizigbe",
  title: "Fondateur & CEO de KONFORTECH BÉNIN",
  site: "https://sidoineahizigbe.online/",
  quote:
    "Je conçois des solutions qui connectent l'énergie, la technologie et l'innovation pour répondre aux défis de demain.",
  intro:
    "Basé à Abomey, il se forme en Froid & Climatisation à l’UNSTIM, au sein de l’École Nationale Supérieure de Génie Énergétique et Procédés. Son parcours associe installations techniques, diagnostic et maintenance à une curiosité constante pour le numérique.",
  vision:
    "Faire de KONFORTECH BÉNIN une référence de l'ingénierie technique intelligente en Afrique de l'Ouest : des équipements fiables, connectés, et des plateformes numériques qui rendent chaque service mesurable.",
  ambitions:
    "Déployer des solutions IoT énergétiques à l'échelle régionale, former une nouvelle génération de techniciens et bâtir des partenariats durables avec entreprises, institutions et investisseurs.",
  expertises: [
    { title: "Froid & Climatisation", text: "Installation, maintenance et optimisation de systèmes frigorifiques et climatiques." },
    { title: "Développement web", text: "Plateformes rapides, sûres et pensées pour l'usage réel des entreprises béninoises." },
    { title: "Solutions IoT", text: "Capteurs, supervision temps réel et alertes pour des équipements sous contrôle." },
    { title: "Énergie solaire", text: "Dimensionnement et déploiement d'installations photovoltaïques." },
  ],
  timeline: [
    { period: "2017–2020", title: "BEPC · CEG Avogbanna", text: "Formation secondaire." },
    { period: "2020–2024", title: "Baccalauréat série D · CEG Avogbanna", text: "Un parcours scientifique avant la spécialisation technique." },
    { period: "2024–2027 · en cours", title: "Licence Froid & Climatisation · UNSTIM", text: "École Nationale Supérieure de Génie Énergétique et Procédés." },
    { period: "2025–2026", title: "Bénin Boost Digital Service", text: "Co-fondateur et responsable communication : identité de marque, équipe et accompagnement numérique." },
    { period: "Août 2026", title: "Création de KONFORTECH BÉNIN", text: "Conception de solutions techniques, développement web, froid et climatisation." },
  ],
  engagements: [
    "Secrétaire général · AERZU/UNSTIM (2026–2027)",
    "Membre actif · ONG Secours Populaire (depuis 2025)",
    "Ambassadeur · 10 000 Codeurs (2026)",
    "Comité de pilotage · Digit’s Crea Awards (2026)",
    "Ambassadeur Bénin · MIABE Hackathon (2026)",
    "Service de communication · TECH NOVA CHALLENGE (2026)",
  ],
  certificates: [
    "GIZ Proklima & Bundesfachschule Kälte-Klima-Technik — Cool Training : bases de la réfrigération (R290, R744, R717)",
    "YALI Network — Understanding Renewable Energy",
    "YALI Network — Fundamentals of Starting and Running a Business",
    "HubSpot Academy — Marketing des réseaux sociaux",
  ],
  /** status : statut tel qu'annoncé sur le site officiel — ne jamais l'embellir */
  initiatives: [
    { name: "KONFORTECH BÉNIN", status: "Opérationnel · depuis août 2026", kind: "operational", text: "Structure hybride : installation et maintenance frigorifique, climatisation et plateformes digitales." },
    { name: "AERZUA Academy", status: "En ligne", kind: "operational", text: "Plateforme de formation et de partage de ressources académiques pour les étudiants." },
    { name: "CampusEvent", status: "En ligne", kind: "operational", text: "Plateforme web de gestion d’événements, pilotée en tant que chef de projet." },
    { name: "ClimConnect", status: "Concept en développement", kind: "concept", text: "Mise en relation entre clients et techniciens du froid." },
    { name: "ColdTrack", status: "Prototype en développement", kind: "prototype", text: "Supervision IoT d’installations frigorifiques : capteurs, monitoring, alertes." },
    { name: "SkyHarvest", status: "Prototype en développement", kind: "prototype", text: "Données climatiques et accès à l’assurance agricole pour les jeunes agriculteurs béninois." },
    { name: "MoleculeX", status: "Exploration académique", kind: "research", text: "Étude de l’impact environnemental des fluides frigorigènes." },
  ],
} as const;
