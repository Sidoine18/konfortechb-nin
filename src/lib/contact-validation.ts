import { z } from "zod";
export const contactInput = z
  .object({
    subject: z.string().min(3).max(200),
    fields: z.record(z.string().max(80), z.string().max(5000)),
    elapsed: z.number().min(3000),
  })
  .refine((d) => !d.fields["botcheck"], "Envoi automatisé refusé")
  .refine((d) => d.fields["consentement"] === "on", "Consentement requis")
  .refine((d) => z.email().safeParse(d.fields["email"]).success, "Email invalide")
  .refine((d) => Boolean(d.fields["nom"]?.trim()), "Nom requis");
