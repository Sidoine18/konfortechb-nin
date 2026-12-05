import { z } from "zod";

export const proposalKinds = ["partenariat", "sponsoring", "mixte"] as const;
export type ProposalKind = typeof proposalKinds[number];
export const proposalLabels: Record<ProposalKind, string> = {
  partenariat: "Demande de partenariat", sponsoring: "Proposition de sponsoring", mixte: "Partenariat et sponsoring",
};
export const partnershipTypes = ["Partenariat technique", "Partenariat commercial", "Partenariat stratégique", "Partenariat institutionnel", "Partenariat événementiel", "Collaboration technologique", "Représentation locale", "Sous-traitance et coopération technique"];
export const sponsorshipTypes = ["Sponsoring financier", "Sponsoring matériel", "Sponsoring technique", "Sponsoring événementiel", "Soutien logistique", "Accompagnement d’initiatives entrepreneuriales et technologiques"];
const required = z.string().trim().min(1, "Ce champ est obligatoire.").max(500, "500 caractères maximum.");
const optional = z.string().trim().max(500).default("");
const longText = z.string().trim().max(5000).default("");
const optionalUrl = z.union([z.literal(""), z.url().refine(v => /^https?:\/\//.test(v), "Utilisez un lien https:// ou http://.")]).default("");
export const proposalSchema = z.object({
  demarche: z.enum(proposalKinds),
  organisation: required, nom: required, fonction: required,
  email: z.email("Indiquez une adresse e-mail valide.").max(255),
  telephone: required, site: optionalUrl, pays: required, ville: required,
  collaboration: required, secteur: required, objectifs: required,
  proposition: z.string().trim().min(1, "Présentez votre proposition.").max(5000),
  contributions: longText, periode: optional, informations: longText,
  soutien: optional, montant: optional, ressources: longText, projet: optional, visibilite: longText,
  documents: optionalUrl,
  consentement: z.boolean().refine(v => v, "Votre consentement est nécessaire."),
}).superRefine((data, context) => {
  if (data.demarche !== "partenariat" && !data.soutien) context.addIssue({ code: "custom", path: ["soutien"], message: "Précisez la nature du soutien proposé." });
});
export type Proposal = z.infer<typeof proposalSchema>;
export const partnershipInput = z.object({ proposal: proposalSchema, elapsed: z.number().min(3000), botcheck: z.string().max(0) });
export const proposalFieldLabels: Record<string, string> = {
  demarche: "Démarche", organisation: "Nom de la structure", nom: "Nom et prénom du représentant", fonction: "Fonction", email: "Adresse e-mail professionnelle", telephone: "Téléphone / WhatsApp", site: "Site web ou page officielle", pays: "Pays", ville: "Ville", collaboration: "Type de collaboration souhaitée", secteur: "Secteur d’activité", objectifs: "Objectifs de la collaboration", proposition: "Présentation de la proposition", contributions: "Contributions ou ressources proposées", periode: "Durée ou période envisagée", informations: "Autres informations utiles", soutien: "Nature du soutien proposé", montant: "Montant envisagé et devise (facultatif)", ressources: "Ressources matérielles ou techniques proposées", projet: "Projet ou événement concerné", visibilite: "Contreparties ou visibilité souhaitées", documents: "Lien vers votre dossier (facultatif)", consentement: "Consentement",
};