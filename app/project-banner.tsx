import type { StaticImageData } from "next/image";
import { ZoomableImage } from "./zoomable-image";

export function ProjectBanner({ src, alt }: { src: StaticImageData; alt: string }) {
  return (
    <ZoomableImage
      src={src}
      alt={alt}
      sizes="(max-width: 692px) 100vw, 692px"
      className="rounded-xl mt-3 mb-6 w-full h-auto"
    />
  );
}
