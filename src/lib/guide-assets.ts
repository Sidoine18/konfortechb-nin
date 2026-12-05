import { SITE } from "./site";
import photo0 from "@/assets/guides/choisir-pompe-eau-batiment-debit-pression.jpg.asset.json";
import pdf0 from "@/assets/guides/choisir-pompe-eau-batiment-debit-pression.pdf.asset.json";
import photo1 from "@/assets/guides/choisir-puissance-climatiseur-btu.jpg.asset.json";
import pdf1 from "@/assets/guides/choisir-puissance-climatiseur-btu.pdf.asset.json";
import photo2 from "@/assets/guides/climatiseur-inverter-ou-non-inverter.jpg.asset.json";
import pdf2 from "@/assets/guides/climatiseur-inverter-ou-non-inverter.pdf.asset.json";
import photo3 from "@/assets/guides/climatiseur-refroidit-mal-causes-solutions.jpg.asset.json";
import pdf3 from "@/assets/guides/climatiseur-refroidit-mal-causes-solutions.pdf.asset.json";
import photo4 from "@/assets/guides/creer-site-internet-professionnel-benin.jpg.asset.json";
import pdf4 from "@/assets/guides/creer-site-internet-professionnel-benin.pdf.asset.json";
import photo5 from "@/assets/guides/detecter-fuite-eau-batiment-methodes.jpg.asset.json";
import pdf5 from "@/assets/guides/detecter-fuite-eau-batiment-methodes.pdf.asset.json";
import photo6 from "@/assets/guides/dimensionner-installation-solaire-besoins.jpg.asset.json";
import pdf6 from "@/assets/guides/dimensionner-installation-solaire-besoins.pdf.asset.json";
import photo7 from "@/assets/guides/entretenir-climatiseur-saison-chaude.jpg.asset.json";
import pdf7 from "@/assets/guides/entretenir-climatiseur-saison-chaude.pdf.asset.json";
import photo8 from "@/assets/guides/erreurs-choisir-onduleur-solaire-secours.jpg.asset.json";
import pdf8 from "@/assets/guides/erreurs-choisir-onduleur-solaire-secours.pdf.asset.json";
import photo9 from "@/assets/guides/fonctionnement-google-site-invisible-delai-referencement.jpg.asset.json";
import pdf9 from "@/assets/guides/fonctionnement-google-site-invisible-delai-referencement.pdf.asset.json";
import photo10 from "@/assets/guides/plan-maintenance-preventive-installations-techniques.jpg.asset.json";
import pdf10 from "@/assets/guides/plan-maintenance-preventive-installations-techniques.pdf.asset.json";
import photo11 from "@/assets/guides/puissance-energie-capacite-batterie-difference.jpg.asset.json";
import pdf11 from "@/assets/guides/puissance-energie-capacite-batterie-difference.pdf.asset.json";
import photo12 from "@/assets/guides/referencement-local-entreprise-benin-google.jpg.asset.json";
import pdf12 from "@/assets/guides/referencement-local-entreprise-benin-google.pdf.asset.json";

const guideAssets: Record<string, { image: string; pdf: string }> = {
  "choisir-pompe-eau-batiment-debit-pression": { image: photo0.url, pdf: pdf0.url },
  "choisir-puissance-climatiseur-btu": { image: photo1.url, pdf: pdf1.url },
  "climatiseur-inverter-ou-non-inverter": { image: photo2.url, pdf: pdf2.url },
  "climatiseur-refroidit-mal-causes-solutions": { image: photo3.url, pdf: pdf3.url },
  "creer-site-internet-professionnel-benin": { image: photo4.url, pdf: pdf4.url },
  "detecter-fuite-eau-batiment-methodes": { image: photo5.url, pdf: pdf5.url },
  "dimensionner-installation-solaire-besoins": { image: photo6.url, pdf: pdf6.url },
  "entretenir-climatiseur-saison-chaude": { image: photo7.url, pdf: pdf7.url },
  "erreurs-choisir-onduleur-solaire-secours": { image: photo8.url, pdf: pdf8.url },
  "fonctionnement-google-site-invisible-delai-referencement": { image: photo9.url, pdf: pdf9.url },
  "plan-maintenance-preventive-installations-techniques": { image: photo10.url, pdf: pdf10.url },
  "puissance-energie-capacite-batterie-difference": { image: photo11.url, pdf: pdf11.url },
  "referencement-local-entreprise-benin-google": { image: photo12.url, pdf: pdf12.url },
};
export const getGuideAssets = (slug: string) => guideAssets[slug];
export const guideImageAbsolute = (slug: string) => {
 const image = getGuideAssets(slug)?.image;
 return image ? new URL(image, SITE.url).href : undefined;
};
