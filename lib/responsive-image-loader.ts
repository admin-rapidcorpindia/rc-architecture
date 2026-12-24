import type { ImageLoaderProps } from "next/image";
import type { ResponsiveImage } from "./responsive-image";

const SANITY_IMAGE_HOST = "cdn.sanity.io";

export function croppedHotspot({ crop, hotspot }: ResponsiveImage) {
  if (!hotspot) return undefined;
  if (!crop) return hotspot;
  const normalize = (point: number, start: number, end: number) =>
    Math.min(1, Math.max(0, (point - start) / Math.max(1 - start - end, Number.EPSILON)));
  return {
    x: normalize(hotspot.x, crop.left, crop.right),
    y: normalize(hotspot.y, crop.top, crop.bottom),
  };
}

function cropBounds(image: ResponsiveImage) {
  if (!image.width || !image.height) return undefined;
  const crop = image.crop || { top: 0, bottom: 0, left: 0, right: 0 };
  const left = Math.round(image.width * crop.left);
  const top = Math.round(image.height * crop.top);
  const width = Math.max(1, Math.round(image.width * (1 - crop.left - crop.right)));
  const height = Math.max(1, Math.round(image.height * (1 - crop.top - crop.bottom)));
  return { left, top, width, height };
}

export function responsiveImageLoader(image: ResponsiveImage, aspectRatio?: number) {
  if (!image.src.startsWith(`https://${SANITY_IMAGE_HOST}/`)) return undefined;
  return ({ src, width, quality }: ImageLoaderProps) => {
    const url = new URL(src);
    const bounds = cropBounds(image);
    const maximumWidth = bounds
      ? aspectRatio ? Math.min(bounds.width, Math.floor(bounds.height * aspectRatio)) : bounds.width
      : image.width;
    const outputWidth = maximumWidth ? Math.min(width, maximumWidth) : width;

    if (bounds && image.crop) {
      url.searchParams.set("rect", `${bounds.left},${bounds.top},${bounds.width},${bounds.height}`);
    }
    url.searchParams.set("w", String(outputWidth));
    if (aspectRatio) {
      url.searchParams.set("h", String(Math.max(1, Math.round(outputWidth / aspectRatio))));
      url.searchParams.set("fit", "crop");
      const hotspot = bounds && croppedHotspot(image);
      if (hotspot) {
        url.searchParams.set("crop", "focalpoint");
        url.searchParams.set("fp-x", String(hotspot.x));
        url.searchParams.set("fp-y", String(hotspot.y));
      } else {
        url.searchParams.set("crop", "center");
      }
    } else {
      url.searchParams.set("fit", "max");
    }
    url.searchParams.set("q", String(quality || 75));
    url.searchParams.set("auto", "format");
    return url.toString();
  };
}
