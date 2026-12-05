import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/content/mentions-legales";
export const Route = createFileRoute("/mentions-legales")({
  head: () => metadata,
  component: Page,
});
