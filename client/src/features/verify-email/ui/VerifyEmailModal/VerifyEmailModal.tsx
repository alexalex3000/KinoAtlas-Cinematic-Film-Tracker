"use client";

import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import { Mail, X } from "lucide-react";
import styles from "./VerifyEmailModal.module.scss";
import {verifyApi} from "@/features/verify-email/api/verify.api";
import {createPortal} from "react-dom";

interface Props {
    email: string;
    isOpen: boolean;
    onClose: () => void;
}

const CODE_LENGTH = 6;
const RESEND_COOLDOWN_SECONDS = 60;

export function VerifyEmailModal({ email, isOpen, onClose }: Props) {
    const [code, setCode] = useState("");
    const [isFocused, setIsFocused] = useState(false);
    const [secondsLeft, setSecondsLeft] = useState(RESEND_COOLDOWN_SECONDS);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (!isOpen) return;

        setCode("");
        setSecondsLeft(RESEND_COOLDOWN_SECONDS);
        requestAnimationFrame(() => inputRef.current?.focus());

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, onClose]);

    useEffect(() => {
        if (!isOpen || secondsLeft <= 0) return;

        const timer = setInterval(() => {
            setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
        }, 1000);

        return () => clearInterval(timer);
    }, [isOpen, secondsLeft]);

    if (!isOpen) return null;

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, CODE_LENGTH);
        setCode(digitsOnly);
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (code.length !== CODE_LENGTH) return;

        const result= await verifyApi.checkCode(code)

        console.log(result)
    };

    const handleResend = () => {
        if (secondsLeft > 0) return;
        setSecondsLeft(RESEND_COOLDOWN_SECONDS);
        setCode("");
        inputRef.current?.focus();
    };

    const activeIndex = Math.min(code.length, CODE_LENGTH - 1);
    const formattedTimer = `0:${String(secondsLeft).padStart(2, "0")}`;

    return createPortal(
        <div
            className={styles.overlay}
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="verify-email-title"
        >
            <div className={styles.modal}>
                <div className={styles.header}>
                    <h2 id="verify-email-title" className={styles.title}>
                        Check your inbox
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className={styles.closeBtn}
                    >
                        <X size={17} strokeWidth={1.8} />
                    </button>
                </div>

                <div className={styles.description}>
                    <p className={styles.subtitle}>
                        Enter the 6-digit verification code we sent to
                    </p>
                    <div className={styles.emailChip}>
                        <Mail size={13} strokeWidth={1.8} className={styles.emailIcon} />
                        <span className={styles.emailText}>{email}</span>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div
                        className={styles.otpContainer}
                        onClick={() => inputRef.current?.focus()}
                    >
                        <input
                            ref={inputRef}
                            type="text"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            maxLength={CODE_LENGTH}
                            value={code}
                            onChange={handleChange}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                            aria-label="6-digit verification code"
                            className={styles.hiddenInput}
                        />

                        <div className={styles.otpGroup} aria-hidden="true">
                            {Array.from({ length: CODE_LENGTH }).map((_, index) => {
                                const digit = code[index] ?? "";
                                const isActive = isFocused && index === activeIndex;
                                const isFilled = digit !== "";

                                return (
                                    <div
                                        key={index}
                                        className={`${styles.otpCell} ${
                                            isFilled ? styles.otpCellFilled : ""
                                        } ${isActive ? styles.otpCellActive : ""}`}
                                    >
                                        {digit ? (
                                            <span>{digit}</span>
                                        ) : isActive ? (
                                            <span className={styles.caret} />
                                        ) : null}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Блок ошибки — показывай по условию, когда появится error */}
                    {/* <p className={styles.errorText}>Invalid verification code</p> */}

                    <button
                        type="submit"
                        disabled={code.length < CODE_LENGTH}
                        className={styles.submitBtn}
                    >
                        Confirm code
                    </button>
                </form>

                <div className={styles.resendWrap}>
                    {secondsLeft > 0 ? (
                        <span className={styles.resendTimer}>
                            Resend code in{" "}
                            <span className={styles.timerValue}>{formattedTimer}</span>
                        </span>
                    ) : (
                        <button
                            type="button"
                            onClick={handleResend}
                            className={styles.resendBtn}
                        >
                            Resend code
                        </button>
                    )}
                </div>
            </div>
        </div>,
        document.body
    )
}

