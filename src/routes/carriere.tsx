import { createFileRoute } from "@tanstack/react-router";
import Page, { metadata } from "@/content/carriere";
export const Route = createFileRoute("/carriere")({ head: () => metadata, component: Page });
