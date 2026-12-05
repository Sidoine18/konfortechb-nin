import { createFileRoute } from "@tanstack/react-router";
import Page, { generateMetadata } from "@/content/secteurs-detail";
export const Route = createFileRoute("/secteurs_/$slug")({
  head: ({ params }) => generateMetadata({ params }),
  component: Screen,
});
function Screen() {
  const params = Route.useParams();
  return <Page params={params} />;
}
