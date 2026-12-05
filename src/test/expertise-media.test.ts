import { describe, expect, it } from "vitest";
import { services } from "@/data/services";
import { expertiseImages, getExpertiseImage, getExpertiseImageAbsolute } from "@/lib/expertise-media";

describe("visuels des expertises", () => {
  it("attribue une image à chacune des 9 expertises", () => {
    expect(services).toHaveLength(9);
    for (const service of services) {
      expect(getExpertiseImage(service.slug), service.title).toMatch(/^\/media\/.+\.jpg$/);
    }
  });

  it("utilise une photographie différente pour chaque expertise", () => {
    expect(new Set(Object.values(expertiseImages)).size).toBe(services.length);
  });

  it("produit une adresse absolue pour le partage sur les réseaux", () => {
    expect(getExpertiseImageAbsolute("developpement-web")).toMatch(
      /^https:\/\/konfortechbenin\.online\/media\/.+\.jpg$/,
    );
  });
});
