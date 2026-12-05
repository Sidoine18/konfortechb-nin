import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/content/politique-confidentialite";
export const Route = createFileRoute("/politique-confidentialite")({
  head: () => metadata,
  component: Page,
});
