import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/content/services";
export const Route = createFileRoute("/services")({ head: () => metadata, component: Page });
