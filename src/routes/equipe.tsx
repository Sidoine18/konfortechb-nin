import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/content/equipe";
export const Route = createFileRoute("/equipe")({ head: () => metadata, component: Page });
