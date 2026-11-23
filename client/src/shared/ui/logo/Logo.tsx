import styles from "./Logo.module.scss";
import {Aperture} from "lucide-react";
import Link from "next/link";

export default function Logo() {
    return (
        <Link href="/" className={styles.brand}>
                    <span className={styles.brandIcon}>
                        <Aperture size={20}/>
                    </span>
            <span className={styles.brandText}>
                        <span className={styles.brandTitle}>
                            KinoAtlas
                        <span className={styles.brandDot}/>
                    </span>
              <span className={styles.brandSubtitle}>Movie Catalog</span>
            </span>
        </Link>
    )
}