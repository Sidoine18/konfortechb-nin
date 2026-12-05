import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/site/Action";
export function CtaBand({
  title = "Et si nous construisions la suite ?",
  text = "Votre projet mérite une solution bien pensée. Parlons-en.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="conversion-band">
      <div className="container-page">
        <div>
          <span className="eyebrow">De l’idée au terrain</span>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Button href="/demander-un-devis">
          Parlons de votre projet <ArrowUpRight />
        </Button>
      </div>
    </section>
  );
}
