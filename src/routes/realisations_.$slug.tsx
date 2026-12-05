import { createFileRoute } from "@tanstack/react-router";
import Page, { generateMetadata } from "@/content/realisations-detail";
export const Route = createFileRoute("/realisations_/$slug")({
  head: ({ params }) => generateMetadata({ params }),
  component: Screen,
});
function Screen() {
  const params = Route.useParams();
  return <Page params={params} />;
}
