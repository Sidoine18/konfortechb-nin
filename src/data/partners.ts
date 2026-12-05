import snow from "@/assets/partners/solution-now-logo.png.asset.json";
import iroko from "@/assets/partners/fruits-iroko-logo.png.asset.json";
import jsTech from "@/assets/partners/js-tech-logo.png.asset.json";

export type Partner = {
  name: string;
  shortName?: string;
  description?: string;
  url?: string;
  logo?: string;
  category?: string;
  visual?: string;
  active: boolean;
};

export const partners: Partner[] = [
  { name: "Solution Now", shortName: "SNOW", logo: snow.url, url: "https://snow-agency.online", active: true },
  { name: "Les Fruits de l’Iroko", logo: iroko.url, active: true },
  { name: "JS TECH BÉNIN", logo: jsTech.url, url: "https://jstechbenin.online", active: true },
];

export const activePartners = () => partners.filter((p) => p.active);
