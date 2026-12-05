import { notFound } from "@tanstack/react-router";
import { getArticle, articleSlugs } from "@/data/blog";
import { getService } from "@/data/services";
import { ArrowLeft, ArrowUpRight, Clock, Download } from "lucide-react";
import { getGuideAssets, guideImageAbsolute } from "@/lib/guide-assets";
import { relatedGuides } from "@/lib/guide-reading";
import { pageMetadata } from "@/lib/seo";
import { articleLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { GuideReading } from "@/components/sections/GuideReading";
import SiteLink from "@/components/site/SiteLink";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/sections/CtaBand";
import { Card } from "@/components/site/EditorialItem";

export function generateStaticParams() {
  return articleSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const a = getArticle(params.slug);
  if (!a)
    return pageMetadata({
      title: "Article introuvable",
      description: "",
      path: "/blog",
      noIndex: true,
    });
  return pageMetadata({
    title: a.seoTitle,
    description: a.seoDescription,
    path: `/blog/${a.slug}`,
    image: guideImageAbsolute(a.slug),
    type: "article",
    publishedTime: a.datePublished,
  });
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug);
  if (!article) throw notFound();

  const linkedServices = article.relatedServices
    .map(getService)
    .filter((item) => item !== undefined);
  const others = relatedGuides(article);
  const assets = getGuideAssets(article.slug);
  const dateLabel = new Date(article.datePublished).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <JsonLd
        data={articleLd({
          title: article.title,
          description: article.seoDescription,
          path: `/blog/${article.slug}`,
          datePublished: article.datePublished,
          author: article.author,
          image: guideImageAbsolute(article.slug),
        })}
      />
      <header id="guide-top" className="guide-cover">
        {assets && <img src={assets.image} alt={`Illustration du guide : ${article.title}`} fetchPriority="high" className="guide-cover-image" />}
        <div className="guide-cover-scrim" />
        <div className="container-page guide-cover-content">
          <SiteLink href="/blog" className="guide-back"><ArrowLeft size={16} aria-hidden /> Toutes les ressources</SiteLink>
          <span className="guide-category">{article.category}</span>
          <h1>{article.title}</h1>
          <p>{article.excerpt}</p>
          <div className="guide-cover-meta"><span>{article.author}</span><time dateTime={article.datePublished}>{dateLabel}</time><span><Clock size={16} aria-hidden /> {article.readingMinutes} min de lecture</span></div>
          {assets && <Button variant="inverse" size="lg" className="guide-cover-download" asChild><a href={assets.pdf} download={`${article.slug}.pdf`}><Download aria-hidden size={18} /> Version PDF</a></Button>}
        </div>
        <span className="guide-photo-note">Photographie illustrative</span>
      </header>
      <Breadcrumbs
        items={[
          { name: "Blog", path: "/blog" },
          { name: article.title, path: `/blog/${article.slug}` },
        ]}
      />

      <GuideReading article={article} pdf={assets?.pdf} />

      {linkedServices.length > 0 && (
        <section className="bg-muted py-16 sm:py-20">
          <div className="container-page">
            <span className="eyebrow mb-3">Services liés</span>
            <h2 className="mb-8 text-3xl font-bold">Nous pouvons vous accompagner</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {linkedServices.map((s) => (
                <Card key={s.slug} href={`/services/${s.slug}`}>
                  <h3 className="mb-2 text-lg font-semibold">{s.title}</h3>
                  <p className="text-sm text-muted-foreground">{s.excerpt}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="py-16 sm:py-20">
          <div className="container-page">
            <span className="eyebrow mb-3">Pour aller plus loin</span>
            <h2 className="mb-8 text-3xl font-bold">Guides connexes</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((a) => (
                <SiteLink key={a.slug} href={`/blog/${a.slug}`} className="rs-card">
                  <img className="guide-related-image" src={getGuideAssets(a.slug)?.image} alt={`Illustration : ${a.title}`} loading="lazy" />
                  <div className="rs-card-body"><span className="rs-cat">{a.category}</span><h3 className="text-lg font-semibold">{a.title}</h3><p>{a.excerpt}</p><span className="rs-go">Lire le guide <ArrowUpRight size={18} aria-hidden /></span></div>
                </SiteLink>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
