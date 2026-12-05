import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Image from "@/components/site/SiteImage";
export function Gallery({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const stage = useRef<HTMLDivElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef({ x: 0, distance: 0, zoom: 1 });
  const change = (n: number) => {
    setIndex(((index ?? 0) + n + images.length) % images.length);
    setZoom(1);
  };
  const src = index === null ? undefined : images[index];
  return (
    <>
      <div className="gallery-grid">
        {images.map((s, i) => (
          <Button
            variant="ghost"
            key={s}
            className="gallery-trigger"
            aria-label={`Agrandir l'image ${i + 1} : ${title}`}
            onClick={() => {
              setIndex(i);
              setZoom(1);
            }}
          >
            <Image src={s} alt={`${title} — capture ${i + 1}`} />
            <ZoomIn />
          </Button>
        ))}
      </div>
      <Dialog
        open={index !== null}
        onOpenChange={(open) => {
          if (!open) setIndex(null);
        }}
      >
        <DialogContent
          className="gallery-dialog"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") change(1);
            if (e.key === "ArrowLeft") change(-1);
            if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(5, z + 1));
            if (e.key === "-") setZoom((z) => Math.max(1, z - 1));
            if (e.key === "0") setZoom(1);
          }}
        >
          <DialogTitle>
            {title} · {(index ?? 0) + 1} / {images.length}
          </DialogTitle>
          <div
            ref={stage}
            className="gallery-stage"
            onDoubleClick={() => setZoom((z) => (z === 1 ? 2 : 1))}
            onWheel={(e) => {
              if (e.ctrlKey) setZoom((z) => Math.max(1, Math.min(5, z + (e.deltaY < 0 ? 1 : -1))));
            }}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
              gesture.current.x = e.clientX;
              const [a, b] = [...pointers.current.values()];
              if (a && b) {
                gesture.current.distance = Math.hypot(a.x - b.x, a.y - b.y);
                gesture.current.zoom = zoom;
              }
            }}
            onPointerMove={(e) => {
              const prev = pointers.current.get(e.pointerId);
              if (!prev) return;
              pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
              const [a, b] = [...pointers.current.values()];
              if (a && b && gesture.current.distance > 0) {
                const ratio = Math.hypot(a.x - b.x, a.y - b.y) / gesture.current.distance;
                setZoom(Math.max(1, Math.min(5, Math.round(gesture.current.zoom * ratio))));
              } else if (zoom > 1 && stage.current) {
                stage.current.scrollLeft += prev.x - e.clientX;
                stage.current.scrollTop += prev.y - e.clientY;
              }
            }}
            onPointerUp={(e) => {
              const single = pointers.current.size === 1;
              pointers.current.delete(e.pointerId);
              const dx = e.clientX - gesture.current.x;
              if (single && zoom === 1 && Math.abs(dx) > 60) change(dx < 0 ? 1 : -1);
            }}
            onPointerCancel={(e) => pointers.current.delete(e.pointerId)}
          >
            {src && (
              <Image src={src} alt={`${title} — vue agrandie`} className={`gallery-zoom-${zoom}`} />
            )}
          </div>
          <div className="gallery-toolbar">
            {[
              [ChevronLeft, "Image précédente", () => change(-1)],
              [ZoomOut, "Dézoomer", () => setZoom((z) => Math.max(1, z - 1))],
              [RotateCcw, "Réinitialiser", () => setZoom(1)],
              [ZoomIn, "Zoomer", () => setZoom((z) => Math.min(5, z + 1))],
              [ChevronRight, "Image suivante", () => change(1)],
            ].map(([Icon, label, action]) => {
              const I = Icon as typeof ZoomIn;
              return (
                <Button
                  key={String(label)}
                  variant="outline"
                  size="icon"
                  aria-label={String(label)}
                  title={String(label)}
                  onClick={action as () => void}
                >
                  <I />
                </Button>
              );
            })}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
