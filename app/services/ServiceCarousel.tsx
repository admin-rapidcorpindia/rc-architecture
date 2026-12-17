"use client";

import Image from "@/components/ui/SiteImage";
import type { ServiceItem } from "@/content/services";
import { A11y, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type SwiperCore from "swiper";
import { useEffect, useRef, useState } from "react";
import styles from "./services.module.css";

import "swiper/css";

type ServiceCarouselProps = {
  items: ServiceItem[];
  label: string;
  description: string;
};

export function ServiceCarousel({ items, label, description }: ServiceCarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const swiper = useRef<SwiperCore | null>(null);
  const [trailingSpace, setTrailingSpace] = useState(0);
  const hasMultipleItems = items.length > 1;

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const updateTrailingSpace = () => {
      const rail = swiper.current;
      if (rail?.slides[0]) setTrailingSpace(Math.max(0, rail.el.clientWidth - rail.slides[0].offsetWidth));
    };

    updateTrailingSpace();
    const observer = new ResizeObserver(updateTrailingSpace);
    observer.observe(carousel);

    return () => observer.disconnect();
  }, []);

  if (!items.length) return null;

  return (
    <div ref={carouselRef} className={styles.serviceCarousel} data-card-group>
      <div className={styles.serviceIntro} data-support-intro>
        <div>
          <h3>{label}</h3>
          <p>{description}</p>
        </div>
        <div className={styles.roundActions}>
          <button type="button" disabled={!hasMultipleItems} onClick={() => swiper.current?.slidePrev()} aria-label={`Previous ${label} service`}>
            <Image src="/arrow-left.svg" alt="" width={18} height={16} aria-hidden="true" />
          </button>
          <button type="button" disabled={!hasMultipleItems} onClick={() => swiper.current?.slideNext()} aria-label={`Next ${label} service`}>
            <Image className={styles.arrowRight} src="/arrow-left.svg" alt="" width={18} height={16} aria-hidden="true" />
          </button>
        </div>
      </div>
      <Swiper
        className={styles.serviceImages}
        modules={[A11y, Keyboard]}
        slidesPerView="auto"
        spaceBetween={20}
        slidesOffsetAfter={trailingSpace}
        grabCursor={hasMultipleItems}
        keyboard={{ enabled: true }}
        rewind={hasMultipleItems}
        watchOverflow
        a11y={{ containerMessage: `${label} services carousel` }}
        onSwiper={(instance) => { swiper.current = instance; }}
      >
        {items.map(({ title, description: copy, imageUrl, imageAlt }, index) => (
          <SwiperSlide className={styles.serviceSlide} key={`${title}-${index}`}>
            <article data-card>
              {imageUrl && <div className={styles.serviceImage}><Image src={imageUrl} alt={imageAlt || title} fill sizes="(max-width: 760px) calc(100vw - 56px), 630px" /></div>}
              <h4>{title}</h4>
              {copy && <p>{copy}</p>}
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
