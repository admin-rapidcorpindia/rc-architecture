"use client";

import type { CSSProperties } from "react";
import styles from "./Preloader.module.css";

type Frame = { url: string; alt: string; width?: number; height?: number };

function markDecoded(image: HTMLImageElement | null) {
  if (!image || document.documentElement.hasAttribute("data-preloaded") || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  void image.decode().then(() => image.parentElement?.setAttribute("data-decoded", "")).catch(() => {});
}

export function Preloader({ images }: { images: Frame[] }) {
  if (images.length === 0) return null;
  return (
    <div className={styles.wrap} data-preloader aria-hidden="true">
      <span className={styles.count} />
      <div className={styles.stage}>
        <div className={styles.frame}>
          {images.map((image, index) => (
            <div
              key={image.url}
              className={styles.slide}
              style={{ "--rc-start": `${index === 0 ? 0 : 650 + (index - 1) * 210}ms` } as CSSProperties}
            >
              <img
                ref={markDecoded}
                src={`${image.url}?w=720&q=70&auto=format&fit=max`}
                alt=""
                width={image.width}
                height={image.height}
                loading="eager"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
