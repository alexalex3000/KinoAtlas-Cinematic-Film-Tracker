"use client"

import Link from "next/link";
import styles from "./LoginForm.module.scss";
import Input from "@/shared/ui/input/Input";
import OAuthActions from "@/features/auth-oauth/ui/OAuthActions/OAuthActions";
import {useActionState, useEffect, useState} from "react";
import {loginValidate} from "@/widgets/login-form/model/types";
import {loginDrop} from "@/widgets/login-form/api/login";
import {useRouter} from "next/navigation";

interface FormErrors {
    server?: string;
    email?: string;
    password?: string;
}

interface FormFields {
    email?: string;
    password?: string;
}

interface StateType {
    success: boolean;
    error?: FormErrors;
    fields?: FormFields;
}

export function LoginForm() {
    const router = useRouter()

    const [state, formAction, isPending] = useActionState<StateType, FormData>(
        async (_previousState, formData) => {
            const email = ((formData.get("email") as string) || "").trim();
            const password = (formData.get("password") as string) || "";

            const fields: FormFields = {
                email,
                password,
            };

            const errors: FormErrors = {};

            const parsed = loginValidate.safeParse({
                email,
                password,
            });

            if (!parsed.success) {
                for (const issue of parsed.error.issues) {
                    const key = issue.path[0] as keyof FormErrors | undefined;
                    if (key && !errors[key]) {
                        errors[key] = issue.message;
                    }
                }
            }

            if (Object.keys(errors).length > 0) {
                return {
                    success: false,
                    error: errors,
                    fields,
                };
            }

            const result = await loginDrop({
                email: parsed.data!.email,
                password: parsed.data!.password,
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
                    fields,
                };
            }

            if (result?.validationErrors) {
                return {
                    success: false,
                    error: {
                        email: result.validationErrors.email?._errors?.[0],
                        password: result.validationErrors.password?._errors?.[0],
                    },
                    fields,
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

    useEffect(() => {
        if (state.success) {
            router.replace("/films/catalog");
            router.refresh();
        }
    }, [state.success, router]);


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

            <OAuthActions />

            <div className={styles.divider}>
                <span>OR CONTINUE WITH EMAIL</span>
            </div>

            <form className={styles.form} noValidate action={formAction}>
                {state.error?.server && (
                    <div role="alert" className={styles.serverError}>
                        {state.error.server}
                    </div>
                )}

                <div className={styles.field}>
                    <div className={styles.labelRow}>
                        <label htmlFor="login-email" className={styles.label}>
                            Email address
                        </label>
                    </div>
                    <Input
                        id="login-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        defaultValue={state.fields?.email}
                        error={state.error?.email}
                        placeholder="curator@kinoatlas.film"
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
                        <label htmlFor="login-password" className={styles.label}>
                            Password
                        </label>
                        <Link href="/forgot-password" className={styles.forgotLink}>
                            Forgot password?
                        </Link>
                    </div>
                    <Input
                        id="login-password"
                        name="password"
                        type="password"
                        required
                        defaultValue={state.fields?.password}
                        error={state.error?.password}
                        autoComplete="current-password"
                        before={
                            <span className={styles.inputIcon} aria-hidden="true">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                    <circle cx="8.5" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.7" />
                                    <path d="M12 12h9M18 12v3M15 12v2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                                </svg>
                            </span>
                        }
                    />
                </div>

                <button type="submit" disabled={isPending} className={styles.submitButton}>
                    <span>{isPending ? "Logging..." : "Sign In"}</span>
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