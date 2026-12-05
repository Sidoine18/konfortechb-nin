import { describe, expect, it } from "vitest";
import { activePartners } from "@/data/partners";
import { partnershipInput, proposalSchema } from "@/lib/partnership-validation";

const valid = { demarche: "partenariat", organisation: "Structure exemple", nom: "Représentant test", fonction: "Responsable", email: "test@example.com", telephone: "+2290154163067", pays: "Bénin", ville: "Abomey", collaboration: "Partenariat technique", secteur: "Technologie", objectifs: "Coopération technique", proposition: "Proposition de collaboration technique", consentement: true };
describe("Official partnership rules", () => {
  it("publishes exactly the three confirmed partners", () => { expect(activePartners().map(p => p.name)).toEqual(["Solution Now", "Les Fruits de l’Iroko", "JS TECH BÉNIN"]); });
  it("uses only supplied official websites", () => { expect(activePartners().map(p => p.url)).toEqual(["https://snow-agency.online", undefined, "https://jstechbenin.online"]); });
  it("accepts all three proposal paths", () => { for (const demarche of ["partenariat", "sponsoring", "mixte"]) expect(proposalSchema.safeParse({ ...valid, demarche, soutien: "Sponsoring technique" }).success).toBe(true); });
  it("requires privacy consent", () => { expect(proposalSchema.safeParse(valid).success).toBe(true); expect(proposalSchema.safeParse({ ...valid, consentement: false }).success).toBe(false); });
  it("does not require a financial amount for sponsorship", () => { expect(proposalSchema.safeParse({ ...valid, demarche: "sponsoring", soutien: "Sponsoring financier", montant: "" }).success).toBe(true); });
  it("requires the nature of support for sponsoring and combined proposals", () => { for (const demarche of ["sponsoring", "mixte"]) expect(proposalSchema.safeParse({ ...valid, demarche }).success).toBe(false); });
  it("rejects automated and too-fast submissions", () => { expect(partnershipInput.safeParse({ proposal: valid, elapsed: 3000, botcheck: "" }).success).toBe(true); expect(partnershipInput.safeParse({ proposal: valid, elapsed: 2999, botcheck: "" }).success).toBe(false); expect(partnershipInput.safeParse({ proposal: valid, elapsed: 3000, botcheck: "robot" }).success).toBe(false); });
  it("only accepts web links for documents and official pages", () => { expect(proposalSchema.safeParse({ ...valid, documents: "javascript:alert(1)" }).success).toBe(false); expect(proposalSchema.safeParse({ ...valid, documents: "https://example.com/dossier.pdf" }).success).toBe(true); expect(proposalSchema.safeParse({ ...valid, site: "ftp://example.com" }).success).toBe(false); });
});