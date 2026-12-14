"use client";

import { FormEvent, useState } from "react";
import { Eye, EyeOff, KeyRound, Lock, ShieldCheck } from "lucide-react";
import styles from "./ProfileSecurity.module.scss";

const PASSWORD_STRENGTH_LEVELS = [
    { label: "None", hint: "(enter a password)", modifier: "strengthNone" },
    { label: "Weak", hint: "(too weak)", modifier: "strengthWeak" },
    { label: "Fair", hint: "(add numbers or symbols)", modifier: "strengthFair" },
    { label: "Strong", hint: "(8+ chars, mixed)", modifier: "strengthStrong" },
    { label: "Very Strong", hint: "(excellent security)", modifier: "strengthVeryStrong" },
] as const;

function evaluatePasswordStrength(password: string): number {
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

export function ProfileSecurity() {
    const hasPassword = true;

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [confirmError, setConfirmError] = useState<string | null>(null);

    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const strength = evaluatePasswordStrength(newPassword);
    const strengthLevel =
        PASSWORD_STRENGTH_LEVELS[Math.min(4, Math.max(0, strength))];

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (newPassword !== confirmPassword) {
            setConfirmError("Passwords do not match");
            return;
        }

        setConfirmError(null);
    };

    return (
        <section id="security" className={styles.card}>
            <div className={styles.header}>
                <h2 className={styles.title}>Password</h2>
                <p className={styles.subtitle}>
                    Update your archive passphrase. OAuth-only users may leave Current
                    Password blank to set an initial password.
                </p>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
                {hasPassword && (
                    <div className={styles.field}>
                        <label htmlFor="security-current-password" className={styles.label}>
                            Current Password
                        </label>
                        <div className={styles.inputWrap}>
                            <Lock size={17} strokeWidth={1.7} className={styles.inputIcon} />
                            <input
                                id="security-current-password"
                                name="currentPassword"
                                type={showCurrent ? "text" : "password"}
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                                autoComplete="current-password"
                                placeholder="••••••••••••"
                                className={`${styles.input} ${styles.inputPassword}`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowCurrent((prev) => !prev)}
                                onMouseDown={(e) => e.preventDefault()}
                                aria-label={showCurrent ? "Hide password" : "Show password"}
                                className={styles.toggleBtn}
                            >
                                {showCurrent ? <Eye size={16} /> : <EyeOff size={16} />}
                            </button>
                        </div>
                    </div>
                )}

                <div className={styles.passwordsRow}>
                    <div className={styles.field}>
                        <label htmlFor="security-new-password" className={styles.label}>
                            New Password
                        </label>
                        <div className={styles.inputWrap}>
                            <KeyRound
                                size={17}
                                strokeWidth={1.7}
                                className={styles.inputIcon}
                            />
                            <input
                                id="security-new-password"
                                name="newPassword"
                                type={showNew ? "text" : "password"}
                                value={newPassword}
                                onChange={(e) => {
                                    setNewPassword(e.target.value);
                                    if (confirmError) setConfirmError(null);
                                }}
                                minLength={8}
                                maxLength={72}
                                required
                                autoComplete="new-password"
                                placeholder="Minimum 8 characters"
                                className={`${styles.input} ${styles.inputPassword}`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowNew((prev) => !prev)}
                                onMouseDown={(e) => e.preventDefault()}
                                aria-label={showNew ? "Hide password" : "Show password"}
                                className={styles.toggleBtn}
                            >
                                {showNew ? <Eye size={16} /> : <EyeOff size={16} />}
                            </button>
                        </div>

                        <div
                            className={`${styles.strength} ${styles[strengthLevel.modifier]}`}
                        >
                            <div className={styles.strengthBars} aria-hidden="true">
                <span
                    className={`${styles.segment} ${
                        strength > 0 ? styles.segmentActive : ""
                    }`}
                />
                                <span
                                    className={`${styles.segment} ${
                                        strength > 1 ? styles.segmentActive : ""
                                    }`}
                                />
                                <span
                                    className={`${styles.segment} ${
                                        strength > 2 ? styles.segmentActive : ""
                                    }`}
                                />
                                <span
                                    className={`${styles.segment} ${
                                        strength > 3 ? styles.segmentActive : ""
                                    }`}
                                />
                            </div>

                            <div className={styles.strengthMeta}>
                <span>
                  Strength:{" "}
                    <strong className={styles.strengthLabel}>
                    {strengthLevel.label}
                  </strong>{" "}
                    {strengthLevel.hint}
                </span>
                                <span className={styles.strengthPercent}>
                  {strength * 25}%
                </span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="security-confirm-password" className={styles.label}>
                            Confirm Password
                        </label>
                        <div className={styles.inputWrap}>
                            <ShieldCheck
                                size={17}
                                strokeWidth={1.7}
                                className={styles.inputIcon}
                            />
                            <input
                                id="security-confirm-password"
                                name="confirmPassword"
                                type={showConfirm ? "text" : "password"}
                                value={confirmPassword}
                                onChange={(e) => {
                                    setConfirmPassword(e.target.value);
                                    if (confirmError) setConfirmError(null);
                                }}
                                required
                                autoComplete="new-password"
                                aria-invalid={Boolean(confirmError)}
                                placeholder="Re-enter new password"
                                className={`${styles.input} ${styles.inputPassword} ${
                                    confirmError ? styles.inputError : ""
                                }`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirm((prev) => !prev)}
                                onMouseDown={(e) => e.preventDefault()}
                                aria-label={showConfirm ? "Hide password" : "Show password"}
                                className={styles.toggleBtn}
                            >
                                {showConfirm ? <Eye size={16} /> : <EyeOff size={16} />}
                            </button>
                        </div>

                        {confirmError && (
                            <p role="alert" className={styles.errorText}>
                                {confirmError}
                            </p>
                        )}
                    </div>
                </div>

                <div className={styles.footer}>
                    <button type="submit" className={styles.submitBtn}>
                        Update Password
                    </button>
                </div>
            </form>
        </section>
    );
}