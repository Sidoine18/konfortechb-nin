import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/content/secteurs";
export const Route = createFileRoute("/secteurs")({ head: () => metadata, component: Page });
