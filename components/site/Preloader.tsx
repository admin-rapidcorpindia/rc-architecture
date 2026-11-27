import styles from "./Preloader.module.css";

type Frame = { url: string; alt: string };

const TOTAL = 2370;
const PER_IMAGE = 170;

export function Preloader({ images }: { images: Frame[] }) {
  if (images.length === 0) return null;
  return (
    <div className={styles.wrap} data-preloader aria-hidden="true" style={{ ["--rc-total" as string]: `${TOTAL}ms` }}>
      <div className={styles.top}>
        <span className={styles.label}>RC Architecture</span>
        <span className={styles.count} />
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
              style={{
                animationDelay: `${650 + index * PER_IMAGE}ms`,
                animationDuration: index === images.length - 1 ? `${TOTAL - 650 - (images.length - 1) * PER_IMAGE}ms` : undefined,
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
