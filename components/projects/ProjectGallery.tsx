"use client";

import Image from "@/components/ui/SiteImage";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ProjectDetail } from "@/content/projectDetails";
import { ProjectImage } from "@/components/projects/ProjectImage";
import styles from "@/app/projects/[slug]/project-detail.module.css";

export function ProjectGallery({ images, title }: { images: ProjectDetail["gallery"]; title: string }) {
  const railRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canNext, setCanNext] = useState(images.length > 1);
  const [canPrev, setCanPrev] = useState(false);

  const updateIndex = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const maximum = rail.scrollWidth - rail.clientWidth;
    const nextIndex = maximum > 0
      ? Math.round((rail.scrollLeft / maximum) * (images.length - 1))
      : 0;
    setActiveIndex(nextIndex);
    setCanPrev(rail.scrollLeft > 1);
    setCanNext(rail.scrollLeft < maximum - 1);
  }, [images.length]);

  function move(direction: -1 | 1) {
    const rail = railRef.current;
    if (!rail) return;

    const slides = Array.from(rail.children) as HTMLElement[];
    const target = direction === 1
      ? slides.find(slide => slide.offsetLeft > rail.scrollLeft + 1)
      : slides.reverse().find(slide => slide.offsetLeft < rail.scrollLeft - 1);
    if (target) rail.scrollTo({ left: target.offsetLeft });
  }

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    updateIndex();
    const observer = new ResizeObserver(updateIndex);
    observer.observe(rail);
    return () => observer.disconnect();
  }, [updateIndex]);

  return (
    <div className={styles.gallery} role="region" aria-label={`${title} image gallery`}>
      <div className={styles.galleryViewport}>
        <div className={styles.galleryRail} ref={railRef} onScroll={updateIndex} tabIndex={0}>
          {images.map((image, index) => <div key={image.src + index} data-motion-image><ProjectImage
            image={image}
            aspectRatio={11 / 6}
            mobileAspectRatio={3 / 2}
            mobileSizes="84vw"
            showPlaceholder={false}
            fill
            quality={85}
            loading="eager"
            sizes="(max-width: 760px) 84vw, min(76vw, 1100px)"
          /></div>)}
        </div>
        {images.length > 1 && <>
          <button className={`${styles.galleryArrow} ${styles.galleryPrev}`} type="button" disabled={!canPrev} onClick={() => move(-1)} aria-label={`Previous ${title} image`}>
            <Image src="/Arrow.svg" alt="" width={16} height={14} />
          </button>
          <button className={`${styles.galleryArrow} ${styles.galleryNext}`} type="button" disabled={!canNext} onClick={() => move(1)} aria-label={`Next ${title} image`}>
            <Image src="/Arrow.svg" alt="" width={16} height={14} />
          </button>
        </>}
      </div>
      <div className={styles.galleryIndicator} aria-hidden="true">
        <span
          style={{
            width: `${100 / images.length}%`,
            transform: `translateX(${activeIndex * 100}%)`,
          }}
        />
      </div>
    </div>
  );
}
