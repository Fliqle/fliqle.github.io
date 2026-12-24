"use client";

import Image, { type StaticImageData } from "next/image";
import PhotoSwipe from "photoswipe";
import "photoswipe/style.css";

type ZoomableImageProps = {
  src: StaticImageData;
  fullSizeSrc?: StaticImageData;
  alt: string;
  sizes?: string;
  className?: string;
};

export function ZoomableImage({ fullSizeSrc, ...image }: ZoomableImageProps) {
  const fullSize = fullSizeSrc ?? image.src;

  return (
    <a
      href={fullSize.src}
      className="block w-full cursor-zoom-in"
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();

        const viewer = new PhotoSwipe({
          dataSource: [{
            src: fullSize.src,
            srcset: fullSizeSrc ? `${image.src.src} ${image.src.width}w, ${fullSize.src} ${fullSize.width}w` : undefined,
            msrc: image.src.src,
            width: fullSize.width,
            height: fullSize.height,
            alt: image.alt,
            element: event.currentTarget,
          }],
          close: false,
          zoom: false,
          counter: false,
          arrowPrev: false,
          arrowNext: false,
          imageClickAction: "close",
          bgClickAction: "close",
          tapAction: "close",
          doubleTapAction: false,
          escKey: true,
          pinchToClose: false,
          secondaryZoomLevel: "fit",
          maxZoomLevel: "fit",
        });
        viewer.init();
      }}
    >
      <Image {...image} />
    </a>
  );
}
