"use client";

import { MailCheck, RefreshCw, X } from "lucide-react";
import styles from "./VerifyEmailModal.module.scss";

interface Props {
    email: string;
    isOpen: boolean;
    onClose: () => void;
}

export function VerifyEmailModal({ email, isOpen, onClose }: Props) {
    if (!isOpen) return null;

    return (
        <div
            className={styles.overlay}
            role="dialog"
            aria-modal="true"
            aria-labelledby="verify-email-title"
        >
            <div className={styles.modal}>
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close modal"
                    className={styles.closeBtn}
                >
                    <X size={18} strokeWidth={1.8} />
                </button>

                <div className={styles.iconWrap} aria-hidden="true">
                    <MailCheck size={24} strokeWidth={1.7} />
                </div>

                <div className={styles.header}>
                    <h2 id="verify-email-title" className={styles.title}>
                        Verify your email
                    </h2>
                    <p className={styles.subtitle}>
                        We sent a 6-digit verification code to{" "}
                        <span className={styles.email}>{email}</span>
                    </p>
                </div>

                <form className={styles.form}>
                    <div className={styles.otpGroup} aria-label="6-digit verification code">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <input
                                key={index}
                                type="text"
                                inputMode="numeric"
                                autoComplete={index === 0 ? "one-time-code" : "off"}
                                maxLength={1}
                                aria-label={`Digit ${index + 1}`}
                                className={styles.otpInput}
                            />
                        ))}
                    </div>

                    {/* Блок ошибки — показывай по условию, когда появится error */}
                    {/* <p className={styles.errorText}>Invalid verification code</p> */}

                    <div className={styles.metaRow}>
                        <span className={styles.hint}>Code expires in 5 minutes</span>

                        <button type="button" className={styles.resendBtn}>
                            <RefreshCw size={13} strokeWidth={1.8} />
                            <span>Resend code</span>
                        </button>
                    </div>

                    <div className={styles.actions}>
                        <button type="button" onClick={onClose} className={styles.cancelBtn}>
                            Cancel
                        </button>
                        <button type="submit" className={styles.submitBtn}>
                            Verify Email
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}