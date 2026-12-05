import { SITE } from "@/lib/site";
import masterclass from "@/assets/meb/masterclass.asset.json";
import fritzell from "@/assets/meb/fritzell.asset.json";
import herbert from "@/assets/meb/herbert.asset.json";
import keaden from "@/assets/meb/keaden.asset.json";
import martial from "@/assets/meb/martial.asset.json";
import invites from "@/assets/meb/invites.asset.json";
import ensemble from "@/assets/meb/ensemble.asset.json";
import programme from "@/assets/meb/programme.asset.json";
import publicPhoto from "@/assets/meb/public.asset.json";
import moderateur from "@/assets/meb/moderateur.asset.json";

export const mebMedia = { masterclass, invites, ensemble, programme, public: publicPhoto, moderateur };
export const mebCover = new URL(publicPhoto.url, SITE.url).href;
export const mebPanelTheme = "L’intelligence artificielle dans les métiers techniques : peut-elle remplacer un technicien ?";
export const mebSpeakers = [
  { name: "Keaden Osee BAMIDELE", role: "CEO de SNOW", image: keaden.url, tag: "Panel & masterclass" },
  { name: "Herbert Quévin DEGUENON", role: "Ingénieur de conception en modélisation et simulation numérique", image: herbert.url, tag: "Panéliste" },
  { name: "Fritzell GBENOUKPO", role: "Ingénieur en Génie énergétique et procédés", image: fritzell.url, tag: "Panéliste" },
  { name: "AVADRA Martial", role: "Ingénieur IA et Développeur Full Stack", image: martial.url, tag: "Panéliste" },
];
export const mebProgramme = [
  { horaire: "09h00", titre: "Accueil & installation", detail: "Accueil, installation et enregistrement des participants." },
  { horaire: "", titre: "Bienvenue & objectifs", detail: "Mot de bienvenue et présentation des objectifs du MEB." },
  { horaire: "", titre: "Allocution du coordinateur", detail: "Sidoine Ahizigbe, CEO de KONFORTECH BÉNIN et coordinateur de l’activité." },
  { horaire: "", titre: "Lancement officiel", detail: "Présentation du programme et lancement officiel des activités." },
  { horaire: "", titre: "Panel · IA & métiers techniques", detail: mebPanelTheme },
  { horaire: "", titre: "Masterclass", detail: "Keaden Osee BAMIDELE — CEO de SNOW. De la compétence au business." },
  { horaire: "", titre: "Échanges avec les participants", detail: "Questions et réponses." },
  { horaire: "", titre: "Accompagnement entrepreneurial", detail: "Présentation des dispositifs d’accompagnement entrepreneurial et du suivi des projets." },
  { horaire: "14h00", titre: "Clôture & perspectives", detail: "Synthèse, remerciements, annonce des perspectives et photo officielle." },
];