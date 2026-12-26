"use client";

import styles from "./PasswordStrength.module.scss";

const PASSWORD_STRENGTH_LEVELS = [
    { label: "None", hint: "(enter a password)", modifier: "strengthNone" },
    { label: "Weak", hint: "(too weak)", modifier: "strengthWeak" },
    { label: "Fair", hint: "(add numbers or symbols)", modifier: "strengthFair" },
    { label: "Strong", hint: "(8+ chars, mixed)", modifier: "strengthStrong" },
    { label: "Very Strong", hint: "(excellent security)", modifier: "strengthVeryStrong" },
] as const;

export function evaluatePasswordStrength(password: string): number {
    if (!password) return 0;
    if (password.length < 8) return 1;

    let score = 1;
    const hasLower = /[a-z]/.test(password);
    const hasUpper = /[A-Z]/.test(password);
    const hasDigit = /\d/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);

    if (hasLower && hasUpper) score += 1;
    if (hasDigit) score += 1;
    if (hasSpecial) score += 1;

    if (
        password.length >= 12 &&
        score < 4 &&
        (hasLower || hasUpper) &&
        (hasDigit || hasSpecial)
    ) {
        score += 1;
    }

    return Math.min(4, score);
}

interface Props {
    strength: number;
}

export function PasswordStrength({ strength }: Props) {
    const clamped = Math.min(4, Math.max(0, strength));
    const level = PASSWORD_STRENGTH_LEVELS[clamped];

    return (
        <div className={`${styles.strength} ${styles[level.modifier]}`}>
            <div className={styles.strengthBars} aria-hidden="true">
                <span className={`${styles.segment} ${clamped > 0 ? styles.segmentActive : ""}`} />
                <span className={`${styles.segment} ${clamped > 1 ? styles.segmentActive : ""}`} />
                <span className={`${styles.segment} ${clamped > 2 ? styles.segmentActive : ""}`} />
                <span className={`${styles.segment} ${clamped > 3 ? styles.segmentActive : ""}`} />
            </div>

            <div className={styles.strengthMeta}>
                <span>
                    Strength: <strong className={styles.strengthLabel}>{level.label}</strong>{" "}
                    {level.hint}
                </span>
                <span className={styles.strengthPercent}>{clamped * 25}%</span>
            </div>
        </div>
    );
}
