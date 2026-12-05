import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/content/direction";
export const Route = createFileRoute("/direction")({ head: () => metadata, component: Page });
