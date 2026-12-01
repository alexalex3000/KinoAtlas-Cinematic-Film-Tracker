import Link from "next/link";
import styles from "./SignUpForm.module.scss";
import Input from "@/shared/ui/input/Input";

export function SignUpForm() {
    return (
        <div className={styles.wrapper}>
            <div className={styles.header}>
                <div className={styles.kicker}>
                    <span className={styles.kickerDot} />
                    <span>SIGN UP PROTOCOL</span>
                </div>
                <h1 className={styles.title}>Create your KinoAtlas</h1>
                <p className={styles.subtitle}>
                    Start logging films and unlock your visual taste dashboard.
                </p>
            </div>

            <div className={styles.oauthRow}>
                <button type="button" className={styles.oauthButton}>
                    <svg width="16" height="16" viewBox="0 0 24 24">
                        <path d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z" fill="#EA4335" />
                        <path d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5.1 3.7-8.8z" fill="#4285F4" />
                        <path d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.8s.2-2.1.4-2.8L1.9 6.3C.7 8.7 0 10.3 0 12s.7 3.3 1.9 5.7l3.7-2.9z" fill="#FBBC05" />
                        <path d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2-6.4-4.8L1.9 16.4C3.7 20.1 7.5 23 12 23z" fill="#34A853" />
                    </svg>
                    <span>Google</span>
                </button>

                <button type="button" className={styles.oauthButton}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        />
                    </svg>
                    <span>GitHub</span>
                </button>
            </div>

            <div className={styles.divider}>
                <span>OR CONTINUE WITH EMAIL</span>
            </div>

            <form className={styles.form}>
                <div className={styles.field}>
                    <div className={styles.labelRow}>
                        <label htmlFor="signup-name" className={styles.label}>
                            Curator / Display Name
                        </label>
                        <span className={styles.required}>REQUIRED</span>
                    </div>
                    <Input
                        id="signup-name"
                        name="displayName"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="e.g. Jean-Luc"
                        before={
                            <span className={styles.inputIcon} aria-hidden="true">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                    <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.7" />
                                    <path d="M5 20a7 7 0 0 1 14 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                                </svg>
                            </span>
                        }
                    />
                </div>

                <div className={styles.field}>
                    <div className={styles.labelRow}>
                        <label htmlFor="signup-email" className={styles.label}>
                            Email address
                        </label>
                    </div>
                    <Input
                        id="signup-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="curator@domain.com"
                        before={
                            <span className={styles.inputIcon} aria-hidden="true">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
                                    <path d="M16 12v1a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                                </svg>
                            </span>
                        }
                    />
                </div>

                <div className={styles.field}>
                    <div className={styles.labelRow}>
                        <label htmlFor="signup-password" className={styles.label}>
                            Password
                        </label>
                        <span className={styles.hint}>8+ characters</span>
                    </div>
                    <Input
                        id="signup-password"
                        name="password"
                        type="password"
                        required
                        autoComplete="new-password"
                        before={
                            <span className={styles.inputIcon} aria-hidden="true">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                    <circle cx="8.5" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.7" />
                                    <path d="M12 12h9M18 12v3M15 12v2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                                </svg>
                            </span>
                        }
                    />

                    <div className={styles.strength}>
                        <div className={styles.strengthBars} aria-hidden="true">
                            <span className={`${styles.segment} ${styles.segmentActive}`} />
                            <span className={`${styles.segment} ${styles.segmentActive}`} />
                            <span className={`${styles.segment} ${styles.segmentActive}`} />
                            <span className={styles.segment} />
                        </div>
                        <div className={styles.strengthMeta}>
                            <span>
                                Strength: <strong className={styles.strengthLabel}>Strong</strong> (8+ chars, mixed)
                            </span>
                            <span className={styles.strengthPercent}>75%</span>
                        </div>
                    </div>
                </div>

                <div className={styles.field}>
                    <div className={styles.labelRow}>
                        <label htmlFor="signup-confirm-password" className={styles.label}>
                            Confirm Password
                        </label>
                    </div>
                    <Input
                        id="signup-confirm-password"
                        name="confirmPassword"
                        type="password"
                        required
                        autoComplete="new-password"
                        before={
                            <span className={styles.inputIcon} aria-hidden="true">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                    <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                                    <path d="M9.5 12l1.8 1.8 3.5-3.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </span>
                        }
                    />
                </div>

                <label className={styles.checkboxRow}>
                    <input
                        name="terms"
                        type="checkbox"
                        required
                        className={styles.checkboxInput}
                    />
                    <span className={styles.checkboxBox} aria-hidden="true">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                            <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </span>
                    <span className={styles.checkboxLabel}>
                        By registering, you agree to KinoAtlas&apos;s{" "}
                        <Link href="/terms" className={styles.inlineLink}>
                            Curatorial Terms
                        </Link>{" "}
                        and{" "}
                        <Link href="/privacy" className={styles.inlineLink}>
                            Privacy Protocol
                        </Link>
                        .
                    </span>
                </label>

                <button type="submit" className={styles.submitButton}>
                    <span>Create Account</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
            </form>

            <p className={styles.footerPrompt}>
                Already have an account?{" "}
                <Link href="/login" className={styles.footerLink}>
                    Sign in
                </Link>
            </p>
        </div>
    );
}