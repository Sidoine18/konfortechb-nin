import type { ImgHTMLAttributes } from "react";
import { mediaUrl } from "@/lib/media";
type Props = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  fill?: boolean;
  priority?: boolean;
};
export default function SiteImage({ src, fill, priority, className, ...props }: Props) {
  return (
    <img
      {...props}
      src={mediaUrl(src)}
      loading={priority ? "eager" : (props.loading ?? "lazy")}
      fetchPriority={priority ? "high" : "auto"}
      className={`${fill ? "absolute inset-0 h-full w-full " : ""}${className ?? ""}`}
    />
  );
}
