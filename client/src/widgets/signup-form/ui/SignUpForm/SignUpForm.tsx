"use client";

import {startTransition, useActionState, useEffect, useState} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./SignUpForm.module.scss";
import Input from "@/shared/ui/input/Input";
import OAuthActions from "@/features/auth-oauth/ui/OAuthActions/OAuthActions";
import {Country } from "@/entities/film/model/types";
import { signupDrop } from "@/widgets/signup-form/api/signup";
import {RegisterType, registerValidate} from "@/widgets/signup-form/model/types";
import {StateType,} from "@/widgets/signup-form/model/types";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import SelectCountry from "@/widgets/signup-form/ui/SelectCountry/SelectCountry";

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

    if (password.length >= 12 && score < 4 && (hasLower || hasUpper) && (hasDigit || hasSpecial)) {
        score += 1;
    }

    return Math.min(4, score);
}

export function SignUpForm() {
    const router = useRouter();
    const [passwordStrong, setPasswordStrong] = useState<number>(0);

    const {control, setError, register, formState: {errors}, handleSubmit, watch} = useForm<RegisterType>({
        defaultValues: {
            name: "",
            surname: "",
            email: "",
            password: "",
            confirmPassword: "",
            country: "",
        },
        mode: "onSubmit",
        reValidateMode: "onChange",
        shouldFocusError: true,
        resolver: zodResolver(registerValidate)
    })

    const changePassword = (value: string) => {
        setPasswordStrong(evaluatePasswordStrength(value));
    };

    const strengthLevel = PASSWORD_STRENGTH_LEVELS[Math.min(4, Math.max(0, passwordStrong))];

    const [state, formAction, isPending] = useActionState<StateType, FormData>(
        async (_previousState, formData) => {
            const name = ((formData.get("name") as string) || "").trim();
            const surname = ((formData.get("surname") as string) || "").trim();
            const email = ((formData.get("email") as string) || "").trim();
            const password = (formData.get("password") as string) || "";
            const confirmPassword = (formData.get("confirmPassword") as string) || "";
            const country = ((formData.get("country") as string)) as Country | "";
            const terms = Boolean(formData.get("terms")) || false;

            if (!country) {
                return {
                    success: false,
                    error: {
                        country: "Please select your country",
                    },
                };
            }

            if (!terms) {
                return {
                    success: false,
                    error: {
                        terms: "You must accept the terms and conditions to continue",
                    },
                };
            }

            const result = await signupDrop({
                name,
                surname,
                email,
                password,
                country,
                confirmPassword,
                terms
            });

            if (result?.serverError) {
                return {
                    success: false,
                    error: {
                        server:
                            typeof result.serverError === "string"
                                ? result.serverError
                                : "Registration failed. Please try again.",
                    },
                };
            }

            if (result?.validationErrors) {
                return {
                    success: false,
                    error: {
                        name: result.validationErrors.name?._errors?.[0],
                        surname: result.validationErrors.surname?._errors?.[0],
                        email: result.validationErrors.email?._errors?.[0],
                        password: result.validationErrors.password?._errors?.[0],
                        country: result.validationErrors.country?._errors?.[0],
                    },
                };
            }

            return {
                success: true,
            };
        },
        {
            success: false,
        }
    );

    const handleRegister = (data: RegisterType) => {
        const formData = new FormData()

        Object.entries(data).forEach(([key, value]) => {
            if (value === undefined || value === null) return;
            formData.append(key, String(value));
        });

        startTransition(() => {
            formAction(formData)
        })
    }

    useEffect(() => {
        if (state.success) {
            router.replace("/films/catalog");
            router.refresh();
            return
        }

        if (state.error?.name) {
            setError("name", { type: "server", message: state.error.name });
        }
        if (state.error?.surname) {
            setError("surname", { type: "server", message: state.error.surname });
        }
        if (state.error?.email) {
            setError("email", { type: "server", message: state.error.email });
        }
        if (state.error?.password) {
            setError("password", { type: "server", message: state.error.password });
        }
        if (state.error?.confirmPassword) {
            setError("confirmPassword", { type: "server", message: state.error.confirmPassword });
        }
        if (state.error?.country) {
            setError("country", { type: "server", message: state.error.country });
        }
        if (state.error?.terms) {
            setError("terms", { type: "manual", message: state.error.terms });
        }
        if (state.error?.server) {
            setError("root.server", { type: "server", message: state.error.server });
        }

        if (state.error?.server) {
            setError("root.server", { type: "server", message: state.error.server });
        }
    }, [state, router, setError]);

    return (
        <div className={styles.wrapper}>
            <div className={styles.header}>
                <h1 className={styles.title}>Create your KinoAtlas</h1>
                <p className={styles.subtitle}>
                    Start logging films and unlock your visual taste dashboard.
                </p>
            </div>

            <OAuthActions />

            <div className={styles.divider}>
                <span>OR CONTINUE WITH EMAIL</span>
            </div>

            <form onSubmit={handleSubmit(handleRegister)} noValidate className={styles.form}>
                {errors.root?.server && (
                    <div role="alert" className={styles.serverError}>
                        {errors.root.server.message}
                    </div>
                )}

                <div className={styles.nameRow}>
                    <div className={styles.field}>
                        <div className={styles.labelRow}>
                            <label htmlFor="signup-name" className={styles.label}>
                                Name
                            </label>
                        </div>
                        <Input
                            id="signup-name"
                            type="text"
                            autoComplete="given-name"
                            placeholder="Jean"
                            error={errors.name?.message}
                            before={
                                <span className={styles.inputIcon} aria-hidden="true">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                        <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.7" />
                                        <path d="M5 20a7 7 0 0 1 14 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                                    </svg>
                                </span>
                            }
                            {...register("name")}
                        />
                    </div>

                    <div className={styles.field}>
                        <div className={styles.labelRow}>
                            <label htmlFor="signup-surname" className={styles.label}>
                                Surname
                            </label>
                        </div>
                        <Input
                            id="signup-surname"
                            type="text"
                            autoComplete="family-name"
                            placeholder="Luc"
                            error={errors.surname?.message}
                            before={
                                <span className={styles.inputIcon} aria-hidden="true">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                        <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.7" />
                                        <path d="M5 20a7 7 0 0 1 14 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                                    </svg>
                                </span>
                            }
                            {...register("surname")}
                        />
                    </div>
                </div>

                <div className={styles.field}>
                    <div className={styles.labelRow}>
                        <label htmlFor="signup-email" className={styles.label}>
                            Email address
                        </label>
                    </div>
                    <Input
                        id="signup-email"
                        type="email"
                        autoComplete="email"
                        placeholder="curator@domain.com"
                        error={errors.email?.message}
                        before={
                            <span className={styles.inputIcon} aria-hidden="true">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
                                    <path d="M16 12v1a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                                </svg>
                            </span>
                        }
                        {...register("email")}
                    />
                </div>

                <SelectCountry control={control}/>

                <div className={styles.field}>
                    <div className={styles.labelRow}>
                        <label htmlFor="signup-password" className={styles.label}>
                            Password
                        </label>
                        <span className={styles.hint}>8+ characters</span>
                    </div>
                    <Input
                        id="signup-password"
                        type="password"
                        autoComplete="new-password"
                        error={errors.password?.message}
                        before={
                            <span className={styles.inputIcon} aria-hidden="true">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                    <circle cx="8.5" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.7" />
                                    <path d="M12 12h9M18 12v3M15 12v2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                                </svg>
                            </span>
                        }
                        {...register("password", {
                            onChange: (e) => {
                                changePassword(e.target.value)                            }
                        })}
                    />

                    <div className={`${styles.strength} ${styles[strengthLevel.modifier]}`}>
                        <div className={styles.strengthBars} aria-hidden="true">
                            <span className={`${styles.segment} ${passwordStrong > 0 ? styles.segmentActive : ""}`} />
                            <span className={`${styles.segment} ${passwordStrong > 1 ? styles.segmentActive : ""}`} />
                            <span className={`${styles.segment} ${passwordStrong > 2 ? styles.segmentActive : ""}`} />
                            <span className={`${styles.segment} ${passwordStrong > 3 ? styles.segmentActive : ""}`} />
                        </div>
                        <div className={styles.strengthMeta}>
                            <span>
                                Strength: <strong className={styles.strengthLabel}>{strengthLevel.label}</strong>{" "}
                                {strengthLevel.hint}
                            </span>
                            <span className={styles.strengthPercent}>{passwordStrong * 25}%</span>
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
                        type="password"
                        autoComplete="new-password"
                        error={errors.confirmPassword?.message}
                        before={
                            <span className={styles.inputIcon} aria-hidden="true">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                    <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                                    <path d="M9.5 12l1.8 1.8 3.5-3.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </span>
                        }
                        {...register("confirmPassword")}
                    />
                </div>

                <div className={styles.field}>
                    <label className={styles.checkboxRow}>
                        <input
                            type="checkbox"
                            aria-invalid={Boolean(errors.terms?.message)}
                            aria-describedby={errors.terms?.message ? "signup-terms-error" : undefined}
                            className={styles.checkboxInput}
                            {...register("terms")}
                        />
                        <span
                            className={`${styles.checkboxBox} ${errors.terms?.message ? styles.checkboxError : ""}`}
                            aria-hidden="true"
                        >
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

                    {errors.terms?.message && (
                        <p id="signup-terms-error" role="alert" className={styles.errorText}>
                            {errors.terms.message}
                        </p>
                    )}
                </div>

                <button type="submit" disabled={isPending} className={styles.submitButton}>
                    <span>{isPending ? "Creating Account..." : "Create Account"}</span>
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