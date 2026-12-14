import Link from "next/link";
import { AuthShowcase } from "@/widgets/auth-showcase/ui/AuthShowcase/AuthShowcase";
import styles from "./style.module.scss";

export default async function AuthLayout({children}: { children: React.ReactNode; }) {
    return (
        <main className={styles.layout}>
            <AuthShowcase />

            <section className={styles.panel}>
                <div className={styles.mobileHeader}>
                    <Link href="/films" className={styles.mobileBrand}>
                        <span className={styles.mobileBrandIcon}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                <rect x="3" y="4" width="18" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M7 4V20M17 4V20M3 9H7M3 15H7M17 9H21M17 15H21" stroke="currentColor" strokeWidth="1.6" />
                            </svg>
                        </span>
                        <span className={styles.mobileBrandName}>
                            KinoAtlas<span className={styles.mobileBrandDot} />
                        </span>
                    </Link>
                </div>

                <div className={styles.card}>{children}</div>
            </section>
        </main>
    );
}