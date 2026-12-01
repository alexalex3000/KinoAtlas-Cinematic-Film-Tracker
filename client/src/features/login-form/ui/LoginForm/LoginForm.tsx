"use client"

import Link from "next/link";
import styles from "./LoginForm.module.scss";

export function LoginForm() {
    return (
        <div className={styles.wrapper}>
            <div className={styles.header}>
                <div className={styles.kicker}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                        <rect x="4" y="11" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="1.8" />
                        <path d="M8 11V7a4 4 0 0 1 7.6-1.7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                    <span>AUTHENTICATION DESK</span>
                </div>
                <h1 className={styles.title}>Welcome back</h1>
                <p className={styles.subtitle}>
                    Sign in to access your curated cinema atlas, film logs, and taste telemetry.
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
                        <label htmlFor="login-email" className={styles.label}>
                            Email address
                        </label>
                        <span className={styles.required}>REQUIRED</span>
                    </div>
                    <div className={styles.inputWrap}>
                        <span className={styles.inputIcon} aria-hidden="true">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
                                <path d="M16 12v1a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                            </svg>
                        </span>
                        <input
                            id="login-email"
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                            placeholder="curator@kinoatlas.film"
                            className={styles.input}
                        />
                    </div>
                </div>

                <div className={styles.field}>
                    <div className={styles.labelRow}>
                        <label htmlFor="login-password" className={styles.label}>
                            Password
                        </label>
                        <Link href="/forgot-password" className={styles.forgotLink}>
                            Forgot password?
                        </Link>
                    </div>
                    <div className={styles.inputWrap}>
                        <span className={styles.inputIcon} aria-hidden="true">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                <circle cx="8.5" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.7" />
                                <path d="M12 12h9M18 12v3M15 12v2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                            </svg>
                        </span>
                        <input
                            id="login-password"
                            name="password"
                            type="password"
                            required
                            autoComplete="current-password"
                            placeholder="••••••••••••"
                            className={`${styles.input} ${styles.inputPassword}`}
                        />
                        <button
                            type="button"
                            className={styles.togglePassword}
                            aria-label="Toggle password visibility"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                <path d="M1.5 12C2.73 7.96 7 4.85 12 4.85S21.27 7.96 22.5 12c-1.23 4.04-5.5 7.15-10.5 7.15S2.73 16.04 1.5 12Z" stroke="currentColor" strokeWidth="1.7" />
                                <circle cx="12" cy="12" r="2.75" stroke="currentColor" strokeWidth="1.7" />
                            </svg>
                        </button>
                    </div>
                </div>

                <label className={styles.checkboxRow}>
                    <input
                        name="remember"
                        type="checkbox"
                        defaultChecked
                        className={styles.checkboxInput}
                    />
                    <span className={styles.checkboxBox} aria-hidden="true">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                            <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </span>
                    <span className={styles.checkboxLabel}>Remember this device for 30 days</span>
                </label>

                <button type="submit" className={styles.submitButton}>
                    <span>Sign In</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
            </form>

            <p className={styles.footerPrompt}>
                Don&apos;t have an archive account?{" "}
                <Link href="/signup" className={styles.footerLink}>
                    Create an atlas
                </Link>
            </p>
        </div>
    );
}