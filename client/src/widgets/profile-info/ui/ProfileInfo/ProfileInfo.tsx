"use client";

import { IdCard, Mail, User } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import styles from "./ProfileInfo.module.scss";
import { useUserStore } from "@/entities/user/model/user-store";
import { AuthUser } from "@/entities/user/model/types";
import ChangeAvatar from "@/features/change-avatar/ui/ChangeAvatar/ChangeAvatar";
import VerifyEmailBlock from "@/features/verify-email/ui/VerifyEmailBlock/VerifyEmailBlock";
import Input from "@/shared/ui/input/Input";
import SelectCountry from "@/widgets/signup-form/ui/SelectCountry/SelectCountry";
import { ChangeUserType, changeUserValidate } from "@/widgets/profile-info/model/types";
import { changeMeDrop } from "@/widgets/profile-info/api/changeMe.action";

export function ProfileInfo() {
    const user = useUserStore((state) => state.user);

    if (!user) {
        return null;
    }

    return <ProfileInfoForm user={user} />;
}

interface Props {
    user: AuthUser;
}

function ProfileInfoForm({ user }: Props) {
    const setUser = useUserStore((state) => state.setUser);
    const { name, surname, email, country, logoUrl, emailVerifiedAt } = user;

    const initials =
        `${name?.[0] ?? ""}${surname?.[0] ?? ""}`.toUpperCase() || "KA";

    const {
        control,
        register,
        handleSubmit,
        setError,
        reset,
        formState: { errors, isDirty, isSubmitting },
    } = useForm<ChangeUserType>({
        defaultValues: {
            name,
            surname: surname ?? "",
            country: country ?? undefined,
        },
        mode: "onSubmit",
        reValidateMode: "onChange",
        shouldFocusError: true,
        resolver: zodResolver(changeUserValidate),
    });

    const onSubmit = async (data: ChangeUserType) => {
        const result = await changeMeDrop(data);

        if (result?.serverError) {
            setError("root.server", {
                type: "server",
                message:
                    typeof result.serverError === "string"
                        ? result.serverError
                        : "Failed to update profile. Please try again.",
            });
            return;
        }

        if (result?.validationErrors) {
            if (result.validationErrors.name?._errors?.[0]) {
                setError("name", {
                    type: "server",
                    message: result.validationErrors.name._errors[0],
                });
            }
            if (result.validationErrors.surname?._errors?.[0]) {
                setError("surname", {
                    type: "server",
                    message: result.validationErrors.surname._errors[0],
                });
            }
            if (result.validationErrors.country?._errors?.[0]) {
                setError("country", {
                    type: "server",
                    message: result.validationErrors.country._errors[0],
                });
            }
            return;
        }

        const updatedUser = result?.data?.user;
        if (updatedUser) {
            setUser(updatedUser);
            reset({
                name: updatedUser.name,
                surname: updatedUser.surname ?? "",
                country: updatedUser.country ?? undefined,
            });
        }
    };

    return (
        <section id="profile" className={styles.card}>
            <div className={styles.header}>
                <div>
                    <h2 className={styles.title}>Profile Information</h2>
                    <p className={styles.subtitle}>
                        Manage your public curator identity and regional archive preferences.
                    </p>
                </div>
            </div>

            <div className={styles.content}>
                <ChangeAvatar logoUrl={logoUrl} initials={initials} />

                <form
                    className={styles.form}
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                >
                    {errors.root?.server?.message && (
                        <div role="alert" className={styles.serverError}>
                            {errors.root.server.message}
                        </div>
                    )}

                    <div className={styles.nameRow}>
                        <div className={styles.field}>
                            <label htmlFor="profile-name" className={styles.label}>
                                Name
                            </label>
                            <Input
                                id="profile-name"
                                type="text"
                                variant="lowest"
                                placeholder="Jean-Luc"
                                error={errors.name?.message}
                                before={
                                    <IdCard
                                        size={17}
                                        strokeWidth={1.7}
                                        className={styles.inputIcon}
                                    />
                                }
                                {...register("name")}
                            />
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="profile-surname" className={styles.label}>
                                Surname
                            </label>
                            <Input
                                id="profile-surname"
                                type="text"
                                variant="lowest"
                                placeholder="Godard"
                                error={errors.surname?.message}
                                before={
                                    <User
                                        size={17}
                                        strokeWidth={1.7}
                                        className={styles.inputIcon}
                                    />
                                }
                                {...register("surname")}
                            />
                        </div>
                    </div>

                    <div className={styles.field}>
                        <VerifyEmailBlock
                            email={email}
                            isVerifed={Boolean(emailVerifiedAt)}
                        />

                        <div className={styles.inputWrap}>
                            <Mail
                                size={17}
                                strokeWidth={1.7}
                                className={styles.inputIcon}
                            />
                            <div className={`${styles.input} ${styles.inputReadonly}`}>
                                <span>{email}</span>
                            </div>
                        </div>
                    </div>

                    <SelectCountry name="country" control={control} variant="lowest" />

                    <div className={styles.footer}>
                        <button
                            type="submit"
                            disabled={!isDirty || isSubmitting}
                            className={styles.saveBtn}
                        >
                            {isSubmitting ? "Saving..." : "Save Profile Changes"}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}
