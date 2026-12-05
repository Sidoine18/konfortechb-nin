import { writeFileSync } from "node:fs";
import { services } from "../src/data/services.ts";
import { realizations } from "../src/data/realizations.ts";
import { sectors } from "../src/data/sectors.ts";
import { articles } from "../src/data/blog.ts";
import { jobs } from "../src/data/jobs.ts";
import { events } from "../src/data/events.ts";
const paths = [
  "/",
  "/a-propos",
  "/direction",
  "/equipe",
  "/services",
  "/realisations",
  "/secteurs",
  "/blog",
  "/carriere",
  "/contact",
  "/demander-un-devis",
  "/faq",
  "/partenaires",
  "/devenir-partenaire",
  "/mentions-legales",
  "/politique-confidentialite",
  "/engagements-evenements",
  "/meb-2026",
  "/meb-2026/confidentialite",
  ...services.map((s) => "/services/" + s.slug),
  ...realizations.map((s) => "/realisations/" + s.slug),
  ...sectors.map((s) => "/secteurs/" + s.slug),
  ...articles.map((s) => "/blog/" + s.slug),
  ...jobs.map((s) => "/carriere/" + s.slug),
  ...events.map((s) => "/engagements-evenements/" + s.slug),
];
writeFileSync(
  "public/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    paths.map((p) => "<url><loc>https://konfortechbenin.online" + p + "</loc></url>").join("") +
    "</urlset>",
);
console.log("Pages:", paths.length, "Articles:", articles.length);
