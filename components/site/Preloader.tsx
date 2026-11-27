"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Preloader.module.css";

type Frame = { url: string; alt: string };

const REVEAL = 650;
const COUNTER = 1200;
const HOLD = 260;
const EXIT = 360;
const TOTAL = REVEAL + HOLD + COUNTER / 2 + EXIT;

export function Preloader({ images }: { images: Frame[] }) {
  const [frame, setFrame] = useState(0);
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let skipped = false;
    try {
      skipped = still || sessionStorage.getItem("rc-preloaded") === "1";
    } catch {
      skipped = still;
    }
    if (skipped || images.length === 0) return;

    document.documentElement.dataset.rcPreloading = "1";
    const boot = (window as unknown as { rcPreloaderStarted?: number }).rcPreloaderStarted;
    const started = typeof boot === "number" ? boot : performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - started) / COUNTER));
      setCount(Math.round((1 - (1 - progress) ** 2) * 100));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const swap = window.setInterval(() => {
      setFrame((current) => (current + 1) % images.length);
    }, 170);
    timers.current.push(swap);

    const elapsed = performance.now() - started;
    if (elapsed > TOTAL) {
      window.setTimeout(() => setDone(true), 0);
      return;
    }

    timers.current.push(
      window.setTimeout(() => {
        window.clearInterval(swap);
        setLeaving(true);
        try {
          sessionStorage.setItem("rc-preloaded", "1");
        } catch {}
      }, Math.max(0, TOTAL - EXIT - (performance.now() - started))),
    );

    timers.current.push(
      window.setTimeout(() => {
        delete document.documentElement.dataset.rcPreloading;
        setDone(true);
      }, Math.max(0, TOTAL - (performance.now() - started))),
    );

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(swap);
      timers.current.forEach(window.clearTimeout);
      timers.current = [];
      delete document.documentElement.dataset.rcPreloading;
    };
  }, [images.length]);

  if (done || images.length === 0) return null;

  return (
    <div className={`${styles.wrap} ${leaving ? styles.leaving : ""}`} data-preloader aria-hidden="true">
      <div className={styles.top}>
        <span className={styles.label}>RC Architecture</span>
        <span className={styles.count}>{String(count).padStart(3, "0")}</span>
      </div>
      <div className={styles.stage}>
        <div className={styles.frame}>
          {images.map((image, index) => (
            <img
              key={image.url}
              src={`${image.url}?w=640&q=70&auto=format&fit=max`}
              alt=""
              width={480}
              height={600}
              className={index === frame ? styles.active : undefined}
              loading="eager"
              decoding="async"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
