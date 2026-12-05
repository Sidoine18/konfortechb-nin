import { useEffect, useState } from "react";
import { ArrowUp, Check, Download, Link as LinkIcon, List, Share2 } from "lucide-react";
import type { Article } from "@/data/blog";
import { guideSections } from "@/lib/guide-reading";
import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/button";

export function GuideReading({ article, pdf }: { article: Article; pdf: string | undefined }) {
  const sections = guideSections(article);
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const update = () => {
      const body = document.getElementById("guide-body");
      if (!body) return;
      const rect = body.getBoundingClientRect();
      const start = window.scrollY + rect.top;
      const distance = Math.max(1, rect.height - window.innerHeight * 0.45);
      setProgress(Math.max(0, Math.min(100, Math.round((window.scrollY - start + 140) / distance * 100))));
      const headings = [...body.querySelectorAll<HTMLElement>("h2[id]")];
      const current = headings.filter((heading) => heading.getBoundingClientRect().top <= 180).at(-1);
      setActive(current?.id ?? headings[0]?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [article.slug]);

  async function share() {
    const url = new URL(`/blog/${article.slug}`, SITE.url).href;
    try {
      if (navigator.share) {
        await navigator.share({ title: article.title, text: article.excerpt, url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2500);
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      window.prompt("Copier le lien du guide", url);
    }
  }

  const toc = (
    <ol>
      {sections.map((section, i) => (
        <li key={section.id}>
          <a href={`#${section.id}`} aria-current={active === section.id ? "location" : undefined}>
            <span>{String(i + 1).padStart(2, "0")}</span>{section.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <div className="container-page guide-reading">
      <aside className="guide-sidebar" aria-label="Sommaire du guide">
        <div className="guide-sidebar-sticky">
          <div className="guide-sidebar-title"><List size={18} aria-hidden /><h2>Dans ce guide</h2></div>
          <nav className="guide-desktop-toc" aria-label="Table des matières">{toc}</nav>
          <details className="guide-mobile-toc"><summary>Table des matières <span>{sections.length} sections</span></summary><nav aria-label="Table des matières mobile">{toc}</nav></details>
          <div className="guide-reading-progress">
            <div><span>Votre lecture</span><strong>{progress} %</strong></div>
            <progress value={progress} max={100} aria-label="Progression de lecture" />
          </div>
          <div className="guide-tools">
            {pdf && <Button variant="outline" asChild><a href={pdf} download={`${article.slug}.pdf`}><Download aria-hidden />Télécharger en PDF</a></Button>}
            <Button variant="ghost" onClick={() => void share()}>{copied ? <Check aria-hidden /> : <Share2 aria-hidden />}{copied ? "Lien copié" : "Partager le guide"}</Button>
          </div>
        </div>
      </aside>
      <article id="guide-body" className="guide-prose">
        {article.content.map((block, index) => {
          if (block.type === "h2") return <h2 key={index} id={`section-${index}`}><a href={`#section-${index}`}>{block.text}<LinkIcon size={17} aria-hidden /></a></h2>;
          if (block.type === "ul") return <ul key={index}>{block.items.map((item, i) => <li key={i}>{item}</li>)}</ul>;
          return <p key={index}>{block.text}</p>;
        })}
        <div className="guide-end"><span>Fin du guide · {article.readingMinutes} min</span><Button variant="ghost" asChild><a href="#guide-top"><ArrowUp aria-hidden />Retour en haut</a></Button></div>
        {article.tags.length > 0 && <div className="guide-tags">{article.tags.map((tag) => <span key={tag}>#{tag}</span>)}</div>}
      </article>
    </div>
  );
}