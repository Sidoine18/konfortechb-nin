import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/content/faq";
export const Route = createFileRoute("/faq")({ head: () => metadata, component: Page });
