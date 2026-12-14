"use client";

import { ChangeEvent, KeyboardEvent as ReactKeyboardEvent, useActionState, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, ChevronDown, Globe, Search, X } from "lucide-react";
import styles from "./SignUpForm.module.scss";
import Input from "@/shared/ui/input/Input";
import OAuthActions from "@/features/auth-oauth/ui/OAuthActions/OAuthActions";
import { countries, Country } from "@/entities/film/model/types";
import { signupDrop } from "@/widgets/signup-form/api/signup";
import { registerValidate } from "@/widgets/signup-form/model/types";

const PASSWORD_STRENGTH_LEVELS = [
    { label: "None", hint: "(enter a password)", modifier: "strengthNone" },
    { label: "Weak", hint: "(too weak)", modifier: "strengthWeak" },
    { label: "Fair", hint: "(add numbers or symbols)", modifier: "strengthFair" },
    { label: "Strong", hint: "(8+ chars, mixed)", modifier: "strengthStrong" },
    { label: "Very Strong", hint: "(excellent security)", modifier: "strengthVeryStrong" },
] as const;

interface FormErrors {
    server?: string;
    name?: string;
    surname?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    country?: string;
    terms?: string;
}

interface FormFields {
    name?: string;
    surname?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    country?: Country | "";
    terms?: boolean;
}

interface StateType {
    success: boolean;
    error?: FormErrors;
    fields?: FormFields;
}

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
    const [selectedCountry, setSelectedCountry] = useState<Country | "">("");
    const [isCountryOpen, setIsCountryOpen] = useState(false);
    const [countryQuery, setCountryQuery] = useState("");
    const [activeCountryIndex, setActiveCountryIndex] = useState(0);
    const [termsAccepted, setTermsAccepted] = useState(false);
    const [passwordStrong, setPasswordStrong] = useState<number>(0);

    const countryRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);

    const filteredCountries = useMemo(() => {
        const q = countryQuery.trim().toLowerCase();
        if (!q) return countries;
        return countries.filter((country) => country.toLowerCase().includes(q));
    }, [countryQuery]);

    useEffect(() => {
        setActiveCountryIndex(0);
    }, [countryQuery, isCountryOpen]);

    useEffect(() => {
        if (!isCountryOpen) return;

        searchInputRef.current?.focus();

        const handleClickOutside = (event: MouseEvent) => {
            if (countryRef.current && !countryRef.current.contains(event.target as Node)) {
                setIsCountryOpen(false);
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsCountryOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isCountryOpen]);

    const handleSelectCountry = (country: Country) => {
        setSelectedCountry(country);
        setIsCountryOpen(false);
        setCountryQuery("");
    };

    const handleCountrySearchKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
        if (filteredCountries.length === 0) return;

        if (event.key === "ArrowDown") {
            event.preventDefault();
            setActiveCountryIndex((prev) => (prev + 1) % filteredCountries.length);
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setActiveCountryIndex((prev) => (prev - 1 + filteredCountries.length) % filteredCountries.length);
        } else if (event.key === "Enter") {
            event.preventDefault();
            const picked = filteredCountries[activeCountryIndex] ?? filteredCountries[0];
            if (picked) {
                handleSelectCountry(picked);
            }
        }
    };

    const changePassword = (event: ChangeEvent<HTMLInputElement>) => {
        setPasswordStrong(evaluatePasswordStrength(event.target.value));
    };

    const strengthLevel = PASSWORD_STRENGTH_LEVELS[Math.min(4, Math.max(0, passwordStrong))];

    const [state, formAction, isPending] = useActionState<StateType, FormData>(
        async (_previousState, formData) => {
            const name = ((formData.get("displayName") as string) || "").trim();
            const surname = ((formData.get("displaySurname") as string) || "").trim();
            const email = ((formData.get("email") as string) || "").trim();
            const password = (formData.get("password") as string) || "";
            const confirmPassword = (formData.get("confirmPassword") as string) || "";
            const country = ((formData.get("country") as string) || selectedCountry) as Country | "";
            const terms = formData.get("terms") === "on" || termsAccepted;

            const fields: FormFields = {
                name,
                surname,
                email,
                country,
                password,
                confirmPassword,
                terms,
            };

            const errors: FormErrors = {};

            const parsed = registerValidate.safeParse({
                name,
                surname,
                email,
                password,
                country,
            });

            if (!parsed.success) {
                for (const issue of parsed.error.issues) {
                    const key = issue.path[0] as keyof FormErrors | undefined;
                    if (key && !errors[key]) {
                        errors[key] = issue.message;
                    }
                }
            }

            if (!country) {
                errors.country = "Please select your country";
            }

            if (!confirmPassword) {
                errors.confirmPassword = "Please confirm your password";
            } else if (password !== confirmPassword) {
                errors.confirmPassword = "Passwords do not match";
            }

            if (!terms) {
                errors.terms = "You must accept the Curatorial Terms and Privacy Protocol";
            }

            if (Object.keys(errors).length > 0) {
                return {
                    success: false,
                    error: errors,
                    fields,
                };
            }

            const result = await signupDrop({
                name: parsed.data!.name,
                surname: parsed.data!.surname,
                email: parsed.data!.email,
                password: parsed.data!.password,
                country: parsed.data!.country,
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
                        name: result.validationErrors.name?._errors?.[0],
                        surname: result.validationErrors.surname?._errors?.[0],
                        email: result.validationErrors.email?._errors?.[0],
                        password: result.validationErrors.password?._errors?.[0],
                        country: result.validationErrors.country?._errors?.[0],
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

    const countryError = !selectedCountry ? state.error?.country : undefined;
    const termsError = !termsAccepted ? state.error?.terms : undefined;

    return (
        <div className={styles.wrapper}>
            <div className={styles.header}>
                <div className={styles.kicker}>
                    <span className={styles.kickerDot} />
                    <span>SIGN UP PROTOCOL</span>
                </div>
                <h1 className={styles.title}>Create your KinoAtlas</h1>
                <p className={styles.subtitle}>
                    Start logging films and unlock your visual taste dashboard.
                </p>
            </div>

            <OAuthActions />

            <div className={styles.divider}>
                <span>OR CONTINUE WITH EMAIL</span>
            </div>

            <form action={formAction} noValidate className={styles.form}>
                {state.error?.server && (
                    <div role="alert" className={styles.serverError}>
                        {state.error.server}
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
                            name="displayName"
                            type="text"
                            required
                            autoComplete="given-name"
                            placeholder="Jean"
                            defaultValue={state.fields?.name}
                            error={state.error?.name}
                            before={
                                <span className={styles.inputIcon} aria-hidden="true">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                        <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.7" />
                                        <path d="M5 20a7 7 0 0 1 14 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                                    </svg>
                                </span>
                            }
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
                            name="displaySurname"
                            type="text"
                            required
                            autoComplete="family-name"
                            placeholder="Luc"
                            defaultValue={state.fields?.surname}
                            error={state.error?.surname}
                            before={
                                <span className={styles.inputIcon} aria-hidden="true">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                        <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.7" />
                                        <path d="M5 20a7 7 0 0 1 14 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                                    </svg>
                                </span>
                            }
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
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="curator@domain.com"
                        defaultValue={state.fields?.email}
                        error={state.error?.email}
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

                <div className={styles.field} ref={countryRef}>
                    <div className={styles.labelRow}>
                        <label htmlFor="signup-country" className={styles.label}>
                            Country
                        </label>
                    </div>

                    <div className={styles.countrySelect}>
                        <input type="hidden" name="country" value={selectedCountry} />

                        <button
                            id="signup-country"
                            type="button"
                            aria-haspopup="listbox"
                            aria-expanded={isCountryOpen}
                            aria-invalid={Boolean(countryError)}
                            aria-describedby={countryError ? "signup-country-error" : undefined}
                            onClick={() => setIsCountryOpen((prev) => !prev)}
                            className={`${styles.countryButton} ${
                                isCountryOpen ? styles.countryButtonOpen : ""
                            } ${!selectedCountry ? styles.countryPlaceholder : ""} ${
                                countryError ? styles.countryButtonError : ""
                            }`}
                        >
                            <span className={styles.inputIcon} aria-hidden="true">
                                <Globe size={16} strokeWidth={1.7} />
                            </span>
                            <span className={styles.countryValue}>
                                {selectedCountry || "Select your country"}
                            </span>
                            <ChevronDown
                                size={16}
                                className={`${styles.countryChevron} ${
                                    isCountryOpen ? styles.countryChevronOpen : ""
                                }`}
                            />
                        </button>

                        {isCountryOpen && (
                            <div className={styles.countryDropdown}>
                                <div className={styles.countrySearchWrap}>
                                    <Search size={14} className={styles.countrySearchIcon} />
                                    <input
                                        ref={searchInputRef}
                                        type="text"
                                        value={countryQuery}
                                        onChange={(e) => setCountryQuery(e.target.value)}
                                        onKeyDown={handleCountrySearchKeyDown}
                                        placeholder="Search country..."
                                        className={styles.countrySearchInput}
                                    />
                                    {countryQuery && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setCountryQuery("");
                                                searchInputRef.current?.focus();
                                            }}
                                            className={styles.countrySearchClear}
                                            aria-label="Clear search"
                                        >
                                            <X size={13} />
                                        </button>
                                    )}
                                </div>

                                <div role="listbox" className={styles.countryList}>
                                    {filteredCountries.length > 0 ? (
                                        filteredCountries.map((country, idx) => {
                                            const isSelected = country === selectedCountry;
                                            const isHighlighted = idx === activeCountryIndex;
                                            return (
                                                <button
                                                    key={country}
                                                    type="button"
                                                    role="option"
                                                    aria-selected={isSelected}
                                                    onClick={() => handleSelectCountry(country)}
                                                    className={`${styles.countryOption} ${
                                                        isSelected ? styles.countryOptionActive : ""
                                                    } ${
                                                        isHighlighted && !isSelected ? styles.countryOptionHighlighted : ""
                                                    }`}
                                                >
                                                    <span>{country}</span>
                                                    {isSelected && <Check size={14} />}
                                                </button>
                                            );
                                        })
                                    ) : (
                                        <div className={styles.countryEmpty}>No countries found</div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {countryError && (
                        <p id="signup-country-error" role="alert" className={styles.errorText}>
                            {countryError}
                        </p>
                    )}
                </div>

                <div className={styles.field}>
                    <div className={styles.labelRow}>
                        <label htmlFor="signup-password" className={styles.label}>
                            Password
                        </label>
                        <span className={styles.hint}>8+ characters</span>
                    </div>
                    <Input
                        onChange={changePassword}
                        id="signup-password"
                        name="password"
                        type="password"
                        required
                        autoComplete="new-password"
                        defaultValue={state.fields?.password}
                        error={state.error?.password}
                        before={
                            <span className={styles.inputIcon} aria-hidden="true">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                    <circle cx="8.5" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.7" />
                                    <path d="M12 12h9M18 12v3M15 12v2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                                </svg>
                            </span>
                        }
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
                        name="confirmPassword"
                        type="password"
                        required
                        autoComplete="new-password"
                        defaultValue={state.fields?.confirmPassword}
                        error={state.error?.confirmPassword}
                        before={
                            <span className={styles.inputIcon} aria-hidden="true">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                    <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                                    <path d="M9.5 12l1.8 1.8 3.5-3.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </span>
                        }
                    />
                </div>

                <div className={styles.field}>
                    <label className={styles.checkboxRow}>
                        <input
                            name="terms"
                            type="checkbox"
                            required
                            checked={termsAccepted}
                            onChange={(e) => setTermsAccepted(e.target.checked)}
                            aria-invalid={Boolean(termsError)}
                            aria-describedby={termsError ? "signup-terms-error" : undefined}
                            className={styles.checkboxInput}
                        />
                        <span
                            className={`${styles.checkboxBox} ${termsError ? styles.checkboxError : ""}`}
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

                    {termsError && (
                        <p id="signup-terms-error" role="alert" className={styles.errorText}>
                            {termsError}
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


//TODO разобраться с кэшированием в NEXT JS