import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/content/a-propos";
export const Route = createFileRoute("/a-propos")({ head: () => metadata, component: Page });
