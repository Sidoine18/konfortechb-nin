import { useState } from "react";
import { ArrowUpRight, BookOpen, Clock, Droplets, Globe, Search, Snowflake, Sun, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { sortedArticles, type Article } from "@/data/blog";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { CtaBand } from "@/components/sections/CtaBand";
import SiteLink from "@/components/site/SiteLink";
import { getGuideAssets } from "@/lib/guide-assets";

export const metadata = pageMetadata({
  title: "Ressources — Guides techniques & digitaux",
  description:
    "Les ressources de KONFORTECH BÉNIN : guides pratiques sur la climatisation, l'énergie, la maintenance, le développement web et le SEO pour les particuliers et les entreprises au Bénin.",
  path: "/blog",
});

const themes: Record<string, { icon: LucideIcon; tone: string }> = {
  "Froid & Climatisation": { icon: Snowflake, tone: "cold" },
  "Énergie solaire & électricité": { icon: Sun, tone: "sun" },
  "Développement web": { icon: Globe, tone: "web" },
  "SEO & visibilité": { icon: Search, tone: "web" },
  "Maintenance & installations techniques": { icon: Wrench, tone: "tech" },
  "Plomberie & installations techniques": { icon: Droplets, tone: "cold" },
};
const themeOf = (c: string) => themes[c] ?? { icon: BookOpen, tone: "tech" };
const fmt = (d: string) =>
  new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

function Visual({ a, big = false }: { a: Article; big?: boolean }) {
  const photo = getGuideAssets(a.slug)?.image;
  const t = themeOf(a.category);
  const Icon = t.icon;
  return (
    <div className={`rs-visual rs-${t.tone} ${big ? "rs-visual-big" : ""}`} aria-hidden>
      {photo ? <img src={photo} alt="" loading={big ? "eager" : "lazy"} className="rs-photo" /> : <Icon className="rs-icon" />}
      <span className="rs-mins">
        {a.readingMinutes}
        <small>min</small>
      </span>
    </div>
  );
}

function ResourceCard({ a, i }: { a: Article; i: number }) {
  return (
    <SiteLink href={`/blog/${a.slug}`} className="rs-card" style={{ animationDelay: `${i * 70}ms` }}>
      <Visual a={a} />
      <div className="rs-card-body">
        <span className="rs-cat">{a.category}</span>
        <h2>{a.title}</h2>
        <p>{a.excerpt}</p>
        <div className="rs-meta">
          <time dateTime={a.datePublished}>{fmt(a.datePublished)}</time>
          <span className="rs-go">
            Lire <ArrowUpRight aria-hidden />
          </span>
        </div>
      </div>
    </SiteLink>
  );
}

export default function BlogPage() {
  const posts = sortedArticles();
  const [cat, setCat] = useState("all");
  const cats = [...new Set(posts.map((p) => p.category))];
  const list = cat === "all" ? posts : posts.filter((p) => p.category === cat);
  const [featured, ...rest] = list;
  const totalMin = posts.reduce((n, p) => n + p.readingMinutes, 0);

  return (
    <>
      <section className="rs-hero">
        <div className="container-page">
          <span className="eyebrow">Ressources</span>
          <h1>Le savoir-faire KONFORTECH, partagé en guides pratiques.</h1>
          <p>
            Climatisation, énergie, maintenance, web et SEO : des ressources concrètes pour les
            particuliers et les entreprises béninoises.
          </p>
          <dl className="rs-stats">
            <div><dt>Guides</dt><dd>{posts.length}</dd></div>
            <div><dt>Thématiques</dt><dd>{cats.length}</dd></div>
            <div><dt>Minutes de lecture</dt><dd>{totalMin}</dd></div>
          </dl>
        </div>
      </section>
      <Breadcrumbs items={[{ name: "Ressources", path: "/blog" }]} />

      <section className="container-page rs-section">
        <div className="pf-filters" role="group" aria-label="Filtrer les ressources par thématique">
          {[{ id: "all", label: "Toutes" }, ...cats.map((c) => ({ id: c, label: c }))].map((c) => (
            <button
              key={c.id}
              type="button"
              className="pf-filter"
              aria-pressed={cat === c.id}
              onClick={() => setCat(c.id)}
            >
              {c.label}
              <small>{c.id === "all" ? posts.length : posts.filter((p) => p.category === c.id).length}</small>
            </button>
          ))}
        </div>

        {!featured ? (
          <p className="text-center text-muted-foreground">Aucune ressource publiée pour l&apos;instant.</p>
        ) : (
          <div key={cat}>
            <SiteLink href={`/blog/${featured.slug}`} className="rs-featured">
              <Visual a={featured} big />
              <div className="rs-featured-body">
                <span className="rs-badge">À la une</span>
                <span className="rs-cat">{featured.category}</span>
                <h2>{featured.title}</h2>
                <p>{featured.excerpt}</p>
                <div className="rs-meta">
                  <span><Clock aria-hidden /> {featured.readingMinutes} min · {fmt(featured.datePublished)}</span>
                  <span className="rs-go">Lire le guide <ArrowUpRight aria-hidden /></span>
                </div>
              </div>
            </SiteLink>
            <div className="rs-grid">
              {rest.map((a, i) => (
                <ResourceCard key={a.slug} a={a} i={i} />
              ))}
            </div>
          </div>
        )}
      </section>

      <CtaBand
        title="Une question technique ou digitale ?"
        text="Écrivez-nous, nous pourrions même en faire une future ressource."
      />
    </>
  );
}
