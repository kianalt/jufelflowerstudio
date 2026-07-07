import Link from "next/link";
import type { Photo } from "@/lib/photos";
import styles from "./ShopCard.module.css";

export default function ShopCard({ photo }: { photo: Photo }) {
  return (
    <Link href={`/shop/${photo.id}`} className={styles.card}>
      <div className={styles.imageWrap}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.img} src={photo.src} alt={photo.name} />
        <div className={styles.overlay}>
          <span className={styles.overlayName}>{photo.name}</span>
        </div>
      </div>
    </Link>
  );
}
