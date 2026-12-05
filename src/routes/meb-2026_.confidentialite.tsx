import { createFileRoute } from "@tanstack/react-router";
import { MebPrivacy } from "@/components/site/MebPrivacy";
import { pageMetadata } from "@/lib/seo";
export const Route = createFileRoute("/meb-2026_/confidentialite")({
  head: () =>
    pageMetadata({
      title: "Confidentialité — Business Summit MEB 2026",
      description: "Traitement des données historiques d’inscription au Business Summit MEB 2026.",
      path: "/meb-2026/confidentialite",
    }),
  component: MebPrivacy,
});
