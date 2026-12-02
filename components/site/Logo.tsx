import Link from "next/link";
import styles from "./Logo.module.css";
import { Wordmark } from "./Wordmark";

export function Logo({ name }: { name: string }) {
  return (
    <Link className={styles.brand} href="/" aria-label={`${name} home`}>
      <Wordmark className={styles.image} />
    </Link>
  );
}
