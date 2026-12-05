import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/content/demander-un-devis";
export const Route = createFileRoute("/demander-un-devis")({
  head: () => metadata,
  component: Page,
});
