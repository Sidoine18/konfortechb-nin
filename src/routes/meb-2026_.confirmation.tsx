import { createFileRoute } from "@tanstack/react-router";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/site/Action";
export const Route = createFileRoute("/meb-2026_/confirmation")({
  validateSearch: (search: Record<string, unknown>): { id?: string; nom?: string } => ({
    ...(typeof search["id"] === "string" ? { id: search["id"] } : {}),
    ...(typeof search["nom"] === "string" ? { nom: search["nom"].slice(0, 120) } : {}),
  }),
  head: () =>
    pageMetadata({
      title: "Référence d’inscription — MEB 2026",
      description: "Référence historique d’inscription au Business Summit MEB 2026 à Abomey.",
      path: "/meb-2026/confirmation",
      noIndex: true,
    }),
  component: Screen,
});
function Screen() {
  const { id, nom } = Route.useSearch();
  const valid = Boolean(id && /^MEB26-[A-Z0-9]{6}$/.test(id));
  return (
    <>
      <PageHero
        eyebrow="MEB 2026 · Archive"
        title="Référence d’inscription"
        lede="Le Business Summit du 21 novembre 2026 est terminé."
      />
      <div className="container-page section-space prose-page">
        {valid ? (
          <>
            <h2>{nom ? `Bonjour ${nom}` : "Votre référence historique"}</h2>
            <p>
              Identifiant transmis dans ce lien : <strong>{id}</strong>. Cette référence affichée
              n’est pas une vérification de certificat ni une preuve d’inscription.
            </p>
          </>
        ) : (
          <p>Aucune référence d’inscription valide dans ce lien.</p>
        )}
        <Button href="/meb-2026" variant="outline">
          Consulter l’archive MEB 2026
        </Button>
      </div>
    </>
  );
}
