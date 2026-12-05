import { createFileRoute } from "@tanstack/react-router";
import { EventIndex } from "@/components/site/Events";
import { pageMetadata } from "@/lib/seo";
export const Route = createFileRoute("/engagements-evenements")({
  head: () =>
    pageMetadata({
      title: "Engagements & événements",
      description:
        "Entrepreneuriat, innovation numérique et transmission au Bénin : découvrez les événements de KONFORTECH.",
      path: "/engagements-evenements",
    }),
  component: EventIndex,
});
