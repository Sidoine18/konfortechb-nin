import { createFileRoute } from "@tanstack/react-router";
import Page, { generateMetadata } from "@/content/carriere-detail";
export const Route = createFileRoute("/carriere_/$slug")({
  head: ({ params }) => generateMetadata({ params }),
  component: Screen,
});
function Screen() {
  const params = Route.useParams();
  return <Page params={params} />;
}
