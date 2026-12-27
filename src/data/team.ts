import charlie from "@/assets/team/charlie.jpg.asset.json";
import benoit from "@/assets/team/benoit.jpg.asset.json";

export type TeamMember = {
  /** Identifiant unique en minuscules, sans accent ni espace */
  slug: string;
  /** Nom complet */
  name: string;
  /** Fonction dans l'entreprise */
  role: string;
  department?: string;
  /** Chemin de la photo depuis /public — laisser absent si pas de photo */
  photo?: string;
  /** Texte alternatif de la photo (accessibilité + SEO images) */
  photoAlt?: string;
  /** Courte présentation — uniquement des faits réels */
  bio?: string;
  /** Domaines d'intervention réels de la personne */
  expertise?: string[];
  /** Email professionnel — uniquement s'il est destiné à être public */
  email?: string;
  /** URL du profil LinkedIn */
  linkedin?: string;
  /** true = mis en avant sur la page /direction */
  isDirector?: boolean;
  /** Ordre d'affichage (plus petit = affiché en premier) */
  order: number;
};

export const team: TeamMember[] = [
  {
    slug: 'sidoine-ahizigbe',
    name: 'Sidoine Ahizigbe',
    role: 'Fondateur / Direction',
    department: 'Direction générale',
    bio: 'Sidoine Ahizigbe porte la vision de KONFORTECH BÉNIN et la coordination de ses activités digitales et techniques.',
    photo: '/gallery/team/sidoine-ahizigbe.jpg',
    photoAlt: 'Sidoine Ahizigbe, fondateur et dirigeant de KONFORTECH BÉNIN',
    email: 'sidoineah964@gmail.com',
    linkedin: 'https://www.linkedin.com/in/sidoine-ahizigbe-34846a335/?isSelfProfile=true',
    isDirector: true,
    order: 1,
  },

  {
    slug: 'gloria-tossou',
    name: 'Gloria Caroline Sèminvo TOSSOU',
    role: 'Responsable Commerciale',
    department: 'Développement commercial',
    photo: '/gallery/team/gloria-tossou.jpg',
    photoAlt: 'Gloria Caroline Sèminvo TOSSOU, responsable commerciale chez KONFORTECH BÉNIN',
    bio: 'Gloria accompagne la relation commerciale et l’acquisition de clients. Elle est l’interlocutrice pour échanger sur vos besoins et les solutions de KONFORTECH BÉNIN.',
    expertise: ['Acquisition client', 'Relation commerciale'],
    email: 'tossouseminvo@gmail.com',
    linkedin: 'https://www.linkedin.com/in/gloria-tossou-654483384',
    order: 2,
  },

  {
    slug: 'charlie-agbayahoun-lokossou',
    name: 'Corentin Charlie Cossi Agbayahoun LOKOSSOU',
    role: 'Développeur Web Junior — Full Stack et Solutions numériques',
    department: 'Développement web & solutions numériques',
    photo: charlie.url,
    photoAlt: 'Corentin Charlie Cossi Agbayahoun LOKOSSOU, développeur web chez KONFORTECH BÉNIN',
    bio: 'Charlie conçoit, développe, maintient et sécurise les applications web et solutions numériques destinées aux clients et aux produits de KONFORTECH BÉNIN.',
    expertise: ['Développement Full Stack', 'Maintenance & sécurité web'],
    linkedin: 'https://www.linkedin.com/in/charlie-agbayahoun/',
    order: 3,
  },
  {
    slug: 'paterne-benoit-aizan',
    name: 'Paterne Benoît Aïzan',
    role: 'Secrétaire Administratif et Financier',
    department: 'Administration & finances',
    photo: benoit.url,
    photoAlt: 'Paterne Benoît Aïzan, secrétaire administratif et financier chez KONFORTECH BÉNIN',
    bio: 'Benoît assure le secrétariat administratif et financier de KONFORTECH BÉNIN. Son rôle s’inscrit dans l’organisation et le suivi administratif et financier de l’entreprise.',
    expertise: ['Secrétariat administratif', 'Suivi financier'],
    linkedin: 'https://www.linkedin.com/in/beno%C3%AEt-a%C3%AFzan-2641563b5/',
    order: 4,
  },
  {
    slug: 'ananias-geovyres-assokou',
    name: 'Ananias Géovyrès ASSOKOU',
    role: 'Électrotechnicien & Graphiste',
    photo: '/gallery/team/ananias-geovyres-assokou.jpg',
    photoAlt: 'Ananias Géovyrès ASSOKOU, électrotechnicien et graphiste chez KONFORTECH BÉNIN',
    bio: 'Ananias prend en charge les travaux liés à l’électrotechnique ainsi que la conception graphique. Il participe à la réalisation des projets techniques et à la création de supports visuels pour KONFORTECH BÉNIN.',
    expertise: ['Électrotechnique', 'Graphisme'],
    order: 5,
  },
  {
    slug: 'madoche-mahoulome-tokou',
    name: 'Madoché Mahoulomè TOKOU',
    role: 'Responsable Technique Energies Renouvelables et Systèmes Energétiques',
    photo: '/gallery/team/madoche-mahoulome-tokou.jpg',
    photoAlt: 'Madoché Mahoulomè TOKOU, technicien supérieur en énergies renouvelables et systèmes énergétiques, Responsable Technique Energies Renouvelables et Systèmes Energétiques chez KONFORTECH BÉNIN',
    bio: 'Madoché contribue aux activités techniques de KONFORTECH BÉNIN dans le domaine des énergies renouvelables. Il intervient sur les questions liées aux systèmes énergétiques et aux solutions adaptées aux besoins des projets.',
    expertise: ['Énergies renouvelables', 'Systèmes énergétiques'],
    linkedin: 'https://www.linkedin.com/in/mahoulom%C3%A8-madoch%C3%A9-tokou-68174a408/',
    order: 6,
  },
  {
    slug: 'junior-favide',
    name: 'Sèwanou Junior FAVIDE',
    role: 'Chargé du développement institutionnel, des partenariats et de la formation',
    department: 'Développement institutionnel & partenariats',
    photo: '/gallery/team/junior-favide.jpg',
    photoAlt: 'Sèwanou Junior FAVIDE, chargé du développement institutionnel, des partenariats et de la formation chez KONFORTECH BÉNIN',
    bio: 'Junior est chargé du développement institutionnel, des partenariats et de la formation au sein de KONFORTECH BÉNIN.',
    expertise: ['Développement institutionnel', 'Partenariats', 'Formation'],
    linkedin: 'https://www.linkedin.com/in/junior-favide-622071324/',
    order: 7,
  },
  {
    slug: 'moise-bignon-agboli',
    name: 'Moïse Bignon Agboli',
    role: 'Responsable Technique Froid et Climatisation',
    department: 'Froid & climatisation',
    photo: '/gallery/team/Moise-Bignon-Agboli.jpg',
    photoAlt: 'Moïse Bignon Agboli, responsable technique froid et climatisation chez KONFORTECH BÉNIN',
    bio: 'Moïse est un technicien supérieur en froid et climatisation et responsable technique froid et climatisation chez KONFORTECH BÉNIN.',
    expertise: ['Froid', 'Climatisation'],
    linkedin: 'https://www.linkedin.com/in/mo%C3%AFse-agboli-a596223bb/',
    order: 8,
  },
];

/** Membres triés par ordre d'affichage. */
export const sortedTeam = () => [...team].sort((a, b) => a.order - b.order);

/** Le(s) dirigeant(s), pour la page /direction. */
export const directors = () => sortedTeam().filter((m) => m.isDirector);

/** Les autres membres (hors direction). */
export const staff = () => sortedTeam().filter((m) => !m.isDirector);

export const getMember = (slug: string) => team.find((m) => m.slug === slug);
