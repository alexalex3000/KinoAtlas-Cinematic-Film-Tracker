"use client";

import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Mail, X } from "lucide-react";
import styles from "./VerifyEmailModal.module.scss";
import {verifyApi} from "@/features/verify-email/api/verify.api";
import {getApiErrorMessage} from "@/shared/api/api-response";

interface Props {
    email: string;
    isOpen: boolean;
    onClose: () => void;
}

const CODE_LENGTH = 6;

export function VerifyEmailModal({ email, isOpen, onClose }: Props) {
    const localPath = `timer_end_${email}`

    const [code, setCode] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [isShaking, setIsShaking] = useState(false);
    const [numOfResend, setNumOfResend] = useState<number>(0);
    const [isFocused, setIsFocused] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const [secondsLeft, setSecondsLeft] = useState(() => {
        const endOfTimer = Number(localStorage.getItem(localPath) || 0);
        return Math.max(0, Math.ceil((endOfTimer - Date.now()) / 1000));
    })

    useEffect(() => {
        if (!isOpen) return;

        const interval = setInterval(() => {
            const endOfTimer = Number(localStorage.getItem(localPath) || 0);
            const left = Math.max(0, Math.ceil((endOfTimer - Date.now()) / 1000));

            if (left <= 0) {
                clearInterval(interval);
                localStorage.removeItem(localPath);
                setSecondsLeft(0);
                return;
            }

            setSecondsLeft(left);
        }, 1000);

        return () => clearInterval(interval);
    }, [isOpen, numOfResend, localPath]);

    useEffect(() => {
        if (!isOpen) return;

        setCode("");
        const frameId = requestAnimationFrame(() => inputRef.current?.focus());

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => {
            cancelAnimationFrame(frameId);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, CODE_LENGTH);
        setCode(digitsOnly);
        if (error) setError(null);
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        e.stopPropagation();

        const result = await verifyApi.checkCode(code)

        if(result.success){
            onClose()
            return
        }

        if (!result.success) {
            setError(getApiErrorMessage(result.error, "Invalid verification code"));
            setIsShaking(true);
            return;
        }
    };

    const handleResend = () => {
        localStorage.setItem(localPath, String(Date.now() + 60 * 1000));
        setNumOfResend(prev => prev + 1)
        setSecondsLeft(60)
        verifyApi.sendCode()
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

                        <div
                            className={`${styles.otpGroup} ${
                                isShaking ? styles.otpGroupShake : ""
                            }`}
                            onAnimationEnd={() => setIsShaking(false)}
                            aria-hidden="true"
                        >
                            {Array.from({ length: CODE_LENGTH }).map((_, index) => {
                                const digit = code[index] ?? "";
                                const isActive = isFocused && index === activeIndex;
                                const isFilled = digit !== "";

                                return (
                                    <div
                                        key={index}
                                        className={`${styles.otpCell} ${
                                            isFilled ? styles.otpCellFilled : ""
                                        } ${isActive ? styles.otpCellActive : ""} ${
                                            error ? styles.otpCellError : ""
                                        }`}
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

                    {error && (
                        <p role="alert" className={styles.errorText}>
                            {error}
                        </p>
                    )}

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
    );
}