import { describe, expect, it } from "vitest";
import { getMember } from "@/data/team";

describe("Identités officielles de l’équipe", () => {
  it("conserve le nom complet corrigé de Gloria", () => {
    expect(getMember("gloria-tossou")?.name).toBe("Gloria Caroline Sèminvo TOSSOU");
  });
  it("présente Benoît comme secrétaire administratif et financier", () => {
    expect(getMember("paterne-benoit-aizan")?.role).toBe("Secrétaire Administratif et Financier");
  });
  it("respecte la fonction de Charlie fournie dans sa fiche", () => {
    expect(getMember("charlie-agbayahoun-lokossou")?.role).toBe("Développeur Web Junior — Full Stack et Solutions numériques");
  });
  it("utilise le LinkedIn officiel de Charlie", () => {
    expect(getMember("charlie-agbayahoun-lokossou")?.linkedin).toBe("https://www.linkedin.com/in/charlie-agbayahoun/");
  });
  it("utilise le LinkedIn officiel de Benoît", () => {
    expect(getMember("paterne-benoit-aizan")?.linkedin).toBe("https://www.linkedin.com/in/beno%C3%AEt-a%C3%AFzan-2641563b5/");
  });
});