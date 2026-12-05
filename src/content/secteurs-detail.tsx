import { notFound } from "@tanstack/react-router";
import { AlertTriangle, Check } from "lucide-react";
import { getSector, sectorSlugs } from "@/data/sectors";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button } from "@/components/site/Action";
import { Card } from "@/components/site/EditorialItem";

export function generateStaticParams() {
  return sectorSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const s = getSector(params.slug);
  if (!s)
    return pageMetadata({
      title: "Secteur introuvable",
      description: "",
      path: "/secteurs",
      noIndex: true,
    });
  return pageMetadata({
    title: s.seoTitle,
    description: s.seoDescription,
    path: `/secteurs/${s.slug}`,
    image: s.image,
  });
}

export default function SectorPage({ params }: { params: { slug: string } }) {
  const sector = getSector(params.slug);
  if (!sector) throw notFound();
  const linkedServices = sector.relatedServices
    .map(getService)
    .filter((item) => item !== undefined);

  return (
    <>
      <PageHero eyebrow="Secteur" title={sector.title} lede={sector.excerpt}>
        <Button href="/demander-un-devis">Demander un devis</Button>
      </PageHero>
      <Breadcrumbs
        items={[
          { name: "Secteurs", path: "/secteurs" },
          { name: sector.title, path: `/secteurs/${sector.slug}` },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="container-page max-w-3xl">
          <p className="text-lg text-muted-foreground">{sector.intro}</p>
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <div className="rounded-lg border border-border bg-accent p-8">
            <h2 className="mb-5 flex items-center gap-2 font-mono text-sm uppercase tracking-wider text-accent-strong">
              <AlertTriangle className="h-4 w-4" aria-hidden /> Défis fréquents
            </h2>
            <ul className="space-y-3">
              {sector.challenges.map((c) => (
                <li key={c} className="text-foreground">
                  • {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-border bg-secondary p-8">
            <h2 className="mb-5 flex items-center gap-2 font-mono text-sm uppercase tracking-wider text-primary">
              <Check className="h-4 w-4" aria-hidden /> Notre réponse
            </h2>
            <ul className="space-y-3">
              {sector.answers.map((a) => (
                <li key={a} className="flex gap-2.5 text-foreground">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent-strong" aria-hidden />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-muted py-16 sm:py-20">
        <div className="container-page">
          <span className="eyebrow mb-3">Services mobilisés</span>
          <h2 className="mb-8 text-3xl font-bold">Ce que nous mettons en œuvre pour ce secteur</h2>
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

      <CtaBand
        title={`Un projet pour votre ${sector.title.toLowerCase()} ?`}
        text="Décrivez votre contexte, nous vous proposons une solution concrète."
      />
    </>
  );
}
