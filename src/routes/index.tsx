import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/components/site/Home";
import { pageMetadata } from "@/lib/seo";
export const Route = createFileRoute("/")({
  head: () =>
    pageMetadata({
      title: "KONFORTECH BÉNIN — Digital & ingénierie technique à Abomey",
      description:
        "Développement web, applications, climatisation, électricité, énergie solaire et maintenance à Abomey, dans le Zou et partout au Bénin. Parlons de votre projet.",
      path: "/",
    }),
  component: Home,
});
