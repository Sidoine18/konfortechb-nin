import { describe, expect, it } from "vitest";
import { articles, getArticle } from "@/data/blog";
import { getGuideAssets, guideImageAbsolute } from "@/lib/guide-assets";
import { guideSections, relatedGuides } from "@/lib/guide-reading";

describe("Published guides", () => {
  it("provides a distinct photo and a PDF for all 13 guides", () => {
    expect(articles).toHaveLength(13);
    const images = articles.map((article) => getGuideAssets(article.slug)?.image);
    const pdfs = articles.map((article) => getGuideAssets(article.slug)?.pdf);
    expect(images.every((url) => url?.endsWith('.jpg'))).toBe(true);
    expect(pdfs.every((url) => url?.endsWith('.pdf'))).toBe(true);
    expect(new Set(images).size).toBe(13);
    expect(new Set(pdfs).size).toBe(13);
  });

  it("links each table of contents entry to its original heading", () => {
    const article = getArticle("entretenir-climatiseur-saison-chaude");
    if (!article) throw new Error("Missing original guide");
    const sections = guideSections(article);
    expect(sections.length).toBeGreaterThan(10);
    for (const section of sections) {
      expect(article.content[section.index]).toEqual({ type: "h2", text: section.title });
      expect(section.id).toBe(`section-${section.index}`);
    }
  });

  it("prioritizes connected guides without returning the current guide", () => {
    const article = getArticle("entretenir-climatiseur-saison-chaude");
    if (!article) throw new Error("Missing original guide");
    const related = relatedGuides(article);
    expect(related).toHaveLength(3);
    expect(related.every((other) => other.category === "Froid & Climatisation")).toBe(true);
    expect(related.some((other) => other.slug === article.slug)).toBe(false);
  });

  it("uses the actual guide photo on the published origin for sharing", () => {
    const image = guideImageAbsolute("entretenir-climatiseur-saison-chaude");
    expect(image).toBe(`https://konfortechbenin.online${getGuideAssets("entretenir-climatiseur-saison-chaude")?.image}`);
    expect(guideImageAbsolute("missing-guide")).toBeUndefined();
  });
});