import { sortedArticles, type Article } from "@/data/blog";

export function guideSections(article: Article) {
  return article.content.flatMap((block, index) =>
    block.type === "h2" ? [{ id: `section-${index}`, title: block.text, index }] : [],
  );
}

export function relatedGuides(article: Article) {
  return sortedArticles()
    .filter((other) => other.slug !== article.slug)
    .map((other) => ({
      article: other,
      score: (other.category === article.category ? 10 : 0) +
        other.relatedServices.filter((service) => article.relatedServices.includes(service)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => item.article);
}