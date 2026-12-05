import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/content/contact";
export const Route = createFileRoute("/contact")({ head: () => metadata, component: Page });
