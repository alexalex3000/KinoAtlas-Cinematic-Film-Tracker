"use client";

import styles from "@/widgets/signup-form/ui/SignUpForm/SignUpForm.module.scss";
import {ComponentProps, useState} from "react";

interface Props extends Omit<ComponentProps<"input">, "type">{
    id: string;
    type: "password" | "email" | "text";
    before?: React.ReactNode;
    error?: string | string[] | null;
    variant?: "default" | "lowest";
}


export default function Input({
                                  id,
                                  type,
                                  required,
                                  autoComplete,
                                  placeholder,
                                  onChange,
                                  before,
                                  defaultValue,
                                  error,
                                  variant = "default",
                                  className,
                                  ...props
                              }: Props) {
    const [showPassword, setShowPassword] = useState(false);

    const handleClick = () => {
        setShowPassword((prev) => !prev);
    };

    const resolvedType = type === "password" ? (showPassword ? "text" : "password") : type;
    const errorMessage = Array.isArray(error) ? error[0] : error;
    const hasError = Boolean(errorMessage);
    const errorId = `${id}-error`;

    return (
        <div className={styles.inputField}>
            <div className={styles.inputWrap}>
                {before}
                <input
                    id={id}
                    defaultValue={defaultValue}
                    type={resolvedType}
                    required={required}
                    onChange={onChange}
                    autoComplete={autoComplete}
                    aria-invalid={hasError}
                    aria-describedby={hasError ? errorId : undefined}
                    placeholder={type === "password" ? "••••••••••••" : placeholder}
                    className={`${styles.input} ${variant === "lowest" ? styles.inputLowest : ""} ${
                        type === "password" ? styles.inputPassword : ""
                    } ${hasError ? styles.inputError : ""} ${className ?? ""}`}
                    {...props}
                />
                {type === "password" && (
                    <button
                        type="button"
                        onClick={handleClick}
                        onMouseDown={(e) => e.preventDefault()}
                        className={styles.togglePassword}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                        {!showPassword ? (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                <path d="M3 3l18 18M10.58 10.58a2 2 0 0 0 2.84 2.84" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                                <path d="M9.88 5.09A9.77 9.77 0 0 1 12 4.85c5 0 9.27 3.11 10.5 7.15a11.3 11.3 0 0 1-3.19 4.78M6.61 6.61A11.4 11.4 0 0 0 1.5 12c1.23 4.04 5.5 7.15 10.5 7.15 1.81 0 3.52-.41 5-1.14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                            </svg>
                        ) : (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                <path d="M1.5 12C2.73 7.96 7 4.85 12 4.85S21.27 7.96 22.5 12c-1.23 4.04-5.5 7.15-10.5 7.15S2.73 16.04 1.5 12Z" stroke="currentColor" strokeWidth="1.7" />
                                <circle cx="12" cy="12" r="2.75" stroke="currentColor" strokeWidth="1.7" />
                            </svg>
                        )}
                    </button>
                )}
            </div>

            {hasError && (
                <p id={errorId} role="alert" className={styles.errorText}>
                    {errorMessage}
                </p>
            )}
        </div>
    );
}