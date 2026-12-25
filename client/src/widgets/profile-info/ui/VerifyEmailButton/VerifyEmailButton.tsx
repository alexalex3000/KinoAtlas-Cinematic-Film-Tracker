"use client";

import { MailWarning } from "lucide-react";
import styles from "./VerifyEmailButton.module.scss";

interface Props {
    onClick: () => void;
    disabled?: boolean;
}

export function VerifyEmailButton({ onClick, disabled }: Props) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            className={styles.verifyBtn}
        >
            <MailWarning size={12} strokeWidth={2} />
            <span>Verify email</span>
        </button>
    );
}