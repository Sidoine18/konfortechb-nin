import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/content/blog";
export const Route = createFileRoute("/blog")({ head: () => metadata, component: Page });
