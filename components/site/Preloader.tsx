import { Wordmark } from "./Wordmark";
import styles from "./Preloader.module.css";

type Frame = { url: string; alt: string; width?: number; height?: number };

const TOTAL = 2370;
const PER_IMAGE = 170;

export function Preloader({ images }: { images: Frame[] }) {
  if (images.length === 0) return null;
  return (
    <div className={styles.wrap} data-preloader aria-hidden="true" style={{ ["--rc-total" as string]: `${TOTAL}ms` }}>
      <div className={styles.top}>
        <Wordmark className={styles.wordmark} />
        <span className={styles.count} />
      </div>
      <div className={styles.stage}>
        <div className={styles.frame}>
          {images.map((image, index) => (
            <img
              key={image.url}
              src={`${image.url}?w=720&q=70&auto=format&fit=max`}
              alt=""
              width={image.width}
              height={image.height}
              style={{
                ["--rc-index" as string]: index,
                ["--rc-hold" as string]: `${index === images.length - 1 ? TOTAL - 650 - (images.length - 1) * PER_IMAGE : PER_IMAGE}ms`,
              }}
              loading="eager"
              decoding="async"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
