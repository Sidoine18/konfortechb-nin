import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/content/partenaires";
export const Route = createFileRoute("/partenaires")({ head: () => metadata, component: Page });
