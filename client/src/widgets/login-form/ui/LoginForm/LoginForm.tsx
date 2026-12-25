"use client"

import Link from "next/link";
import styles from "./LoginForm.module.scss";
import Input from "@/shared/ui/input/Input";
import OAuthActions from "@/features/auth-oauth/ui/OAuthActions/OAuthActions";
import {startTransition, useActionState, useEffect} from "react";
import {FormFields, LoginType, loginValidate, StateType} from "@/widgets/login-form/model/types";
import {loginDrop} from "@/widgets/login-form/api/login";
import {useRouter} from "next/navigation";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";

const loginAction = async (_previousState: StateType, formData: FormData) => {
    const email = ((formData.get("email") as string) || "").trim();
    const password = (formData.get("password") as string) || "";

    const fields: FormFields = {
        email,
        password,
    };

    const result = await loginDrop({
        email,
        password,
    });

    if (result?.serverError) {
        return {
            success: false,
            error: {
                server:
                    typeof result.serverError === "string"
                        ? result.serverError
                        : "Login failed. Please try again.",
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
}

export function LoginForm() {
    const router = useRouter()

    const [state, formAction, isPending] = useActionState<StateType, FormData>(
        loginAction,
        { success: false }
    );

    const {register, handleSubmit, setError, formState: {errors}} = useForm<LoginType>({
        defaultValues: {
            email: "",
            password: "",
        },
        mode: "onSubmit",
        shouldFocusError: true,
        reValidateMode: "onChange",
        resolver: zodResolver(loginValidate)
    })

    const handleLogin = (data: LoginType) => {
        const formData = new FormData()
        formData.append("email", data.email)
        formData.append("password", data.password)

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

        if (state.error?.email) {
            setError("email", { type: "server", message: state.error.email });
        }

        if (state.error?.password) {
            setError("password", { type: "server", message: state.error.password });
        }

        if (state.error?.server) {
            setError("root.server", { type: "server", message: state.error.server });
        }
    }, [state, router]);


    return (
        <div className={styles.wrapper}>
            <div className={styles.header}>
                <h1 className={styles.title}>Welcome back</h1>
                <p className={styles.subtitle}>
                    Sign in to access your curated cinema atlas, film logs, and taste telemetry.
                </p>
            </div>

            <OAuthActions />

            <div className={styles.divider}>
                <span>OR CONTINUE WITH EMAIL</span>
            </div>

            <form className={styles.form} noValidate onSubmit={handleSubmit(handleLogin)}>
                {errors.root?.server && (
                    <div role="alert" className={styles.serverError}>
                        {errors.root.server.message}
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
                        type="email"
                        autoComplete="email"
                        error={errors.email?.message}
                        placeholder="curator@kinoatlas.film"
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
                        type="password"
                        error={errors.password?.message}
                        autoComplete="current-password"
                        before={
                            <span className={styles.inputIcon} aria-hidden="true">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                    <circle cx="8.5" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.7" />
                                    <path d="M12 12h9M18 12v3M15 12v2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                                </svg>
                            </span>
                        }
                        {...register("password")}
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