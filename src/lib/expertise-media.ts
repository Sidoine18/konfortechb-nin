import { SITE } from "./site";
import web from "@/assets/expertise/developpement-web.jpg.asset.json";
import applications from "@/assets/expertise/application-web.jpg.asset.json";
import seo from "@/assets/expertise/seo.jpg.asset.json";
import cooling from "@/assets/expertise/froid-climatisation.jpg.asset.json";
import maintenance from "@/assets/expertise/maintenance-industrielle.jpg.asset.json";
import electricity from "@/assets/expertise/electricite.jpg.asset.json";
import solar from "@/assets/expertise/energie-solaire.jpg.asset.json";
import plumbing from "@/assets/expertise/plomberie.jpg.asset.json";
import surveillance from "@/assets/expertise/videosurveillance.jpg.asset.json";

/** Visuels éditoriaux d’illustration, distincts des photographies de réalisations clients. */
export const expertiseImages: Record<string, string> = {
  "developpement-web": web.url,
  "application-web": applications.url,
  seo: seo.url,
  "froid-climatisation": cooling.url,
  "maintenance-industrielle": maintenance.url,
  electricite: electricity.url,
  "energie-solaire": solar.url,
  plomberie: plumbing.url,
  videosurveillance: surveillance.url,
};

export const getExpertiseImage = (slug: string) => expertiseImages[slug] ?? "";
export const getExpertiseImageAbsolute = (slug: string) => {
  const image = getExpertiseImage(slug);
  return image ? new URL(image, SITE.url).href : undefined;
};
