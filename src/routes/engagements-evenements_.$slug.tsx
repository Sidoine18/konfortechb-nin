import { createFileRoute, notFound } from "@tanstack/react-router";
import { getEvent } from "@/data/events";
import { EventArchive } from "@/components/site/Events";
import { pageMetadata } from "@/lib/seo";
import { mebCover } from "@/data/meb";
export const Route = createFileRoute("/engagements-evenements_/$slug")({
  head: ({ params }) => {
    const e = getEvent(params.slug);
    return pageMetadata({
      title: e?.title ?? "Événement indisponible",
      description: e?.description ?? "Événement KONFORTECH",
      path:
        e?.slug === "business-summit-meb-2026"
          ? "/meb-2026"
          : "/engagements-evenements/" + params.slug,
      noIndex: !e,
      image: e?.slug === "business-summit-meb-2026" ? mebCover : undefined,
    });
  },
  component: Screen,
});
function Screen() {
  const { slug } = Route.useParams();
  const event = getEvent(slug);
  if (!event) throw notFound();
  return <EventArchive event={event} />;
}
