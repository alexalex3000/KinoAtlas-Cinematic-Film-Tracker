"use client";

import {startTransition, useActionState, useEffect, useState} from "react";
import { KeyRound, Lock, ShieldCheck } from "lucide-react";
import styles from "./ProfileSecurity.module.scss";
import Input from "@/shared/ui/input/Input";
import {
    evaluatePasswordStrength,
    PasswordStrength,
} from "@/shared/ui/password-strength/PasswordStrength";
import {useForm} from "react-hook-form";
import {ChangePassword, changePasswordValidate, StateType} from "@/widgets/profile-security/model/types";
import {zodResolver} from "@hookform/resolvers/zod";
import {changePasswordDrop} from "@/widgets/profile-security/api/changePassword.action";

export function ProfileSecurity() {
    const hasPassword = true;
    const [passwordStrong, setPasswordStrong] = useState<number>(0);

    const changePassword = (value: string) => {
        setPasswordStrong(evaluatePasswordStrength(value));
    };

    const {reset, setError, register, formState: {errors}, handleSubmit} = useForm<ChangePassword>({
        defaultValues: {
            initialPassword: "",
            password: "",
            confirmPassword: ""
        },
        mode: "onSubmit",
        shouldFocusError: true,
        reValidateMode: "onChange",
        resolver: zodResolver(changePasswordValidate)
    })

    const [state, formAction, isPending] = useActionState<StateType, FormData>(async (previousState, formData) => {
        const initialPassword = (formData.get("initialPassword") as string) || "";
        const password = (formData.get("password") as string) || "";
        const confirmPassword = (formData.get("confirmPassword") as string) || "";

        const result = await changePasswordDrop({
            initialPassword,
            password,
            confirmPassword,
        });

        if (result?.serverError) {
            return {
                success: false,
                error: {
                    server:
                        typeof result.serverError === "string"
                            ? result.serverError
                            : "Failed to update password. Please try again.",
                },
            };
        }

        if (result?.validationErrors) {
            return {
                success: false,
                error: {
                    password: result.validationErrors.password?._errors?.[0],
                    initialPassword: result.validationErrors.initialPassword?._errors?.[0],
                    confirmPassword: result.validationErrors.confirmPassword?._errors?.[0],
                },
            };
        }

        reset()
        setPasswordStrong(0)
        return {
            success: true,
        };
    }, {success: false});

    const handleChangePassword = (data: ChangePassword) => {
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
        if (state.error?.password) {
            setError("password", { type: "manual", message: state.error.password });
        }

        if (state.error?.initialPassword) {
            setError("initialPassword", { type: "manual", message: state.error.initialPassword });
        }

        if (state.error?.confirmPassword) {
            setError("confirmPassword", { type: "manual", message: state.error.confirmPassword });
        }

        if (state.error?.server) {
            setError("root.server", { type: "server", message: state.error.server });
        }
    }, [state])

    return (
        <section id="security" className={styles.card}>
            <div className={styles.header}>
                <h2 className={styles.title}>Password</h2>
                <p className={styles.subtitle}>
                    Update your archive passphrase. OAuth-only users may leave Current
                    Password blank to set an initial password.
                </p>
            </div>

            <form noValidate className={styles.form} onSubmit={handleSubmit(handleChangePassword)}>
                {errors.root?.server?.message && (
                    <div role="alert" className={styles.serverError}>
                        {errors.root.server.message}
                    </div>
                )}

                {hasPassword && (
                    <div className={styles.field}>
                        <label htmlFor="security-current-password" className={styles.label}>
                            Current Password
                        </label>
                        <Input
                            id="security-current-password"
                            type="password"
                            variant="lowest"
                            autoComplete="current-password"
                            error={errors.initialPassword?.message}
                            before={
                                <Lock
                                    size={17}
                                    strokeWidth={1.7}
                                    className={styles.inputIcon}
                                />
                            }
                            {...register("initialPassword")}
                        />
                    </div>
                )}

                <div className={styles.passwordsRow}>
                    <div className={styles.field}>
                        <label htmlFor="security-new-password" className={styles.label}>
                            New Password
                        </label>
                        <Input
                            id="security-new-password"
                            type="password"
                            variant="lowest"
                            autoComplete="new-password"
                            error={errors.password?.message}
                            before={
                                <KeyRound
                                    size={17}
                                    strokeWidth={1.7}
                                    className={styles.inputIcon}
                                />
                            }
                            {...register("password", {
                                onChange: (e) => changePassword(e.target.value)
                            })}
                        />

                        <PasswordStrength strength={passwordStrong} />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="security-confirm-password" className={styles.label}>
                            Confirm Password
                        </label>
                        <Input
                            id="security-confirm-password"
                            type="password"
                            variant="lowest"
                            autoComplete="new-password"
                            error={errors.confirmPassword?.message}
                            before={
                                <ShieldCheck
                                    size={17}
                                    strokeWidth={1.7}
                                    className={styles.inputIcon}
                                />
                            }
                            {...register("confirmPassword")}
                        />
                    </div>
                </div>

                <div className={styles.footer}>
                    <button type="submit" disabled={isPending} className={styles.submitBtn}>
                        {isPending ? "Updating..." : "Update Password"}
                    </button>
                </div>
            </form>
        </section>
    );
}
