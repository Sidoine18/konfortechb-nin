import { createFileRoute } from "@tanstack/react-router";
import { EventArchive } from "@/components/site/Events";
import { pageMetadata } from "@/lib/seo";
import { mebCover } from "@/data/meb";
export const Route = createFileRoute("/meb-2026")({
  head: () =>
    pageMetadata({
      title: "Business Summit MEB 2026 — Archive",
      description:
        "Archive du Business Summit du 21 novembre 2026 au site universitaire d’Abomey. Le déclic entrepreneurial.",
      path: "/meb-2026",
      image: mebCover,
    }),
  component: EventArchive,
});
