import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/content/realisations";
export const Route = createFileRoute("/realisations")({ head: () => metadata, component: Page });
