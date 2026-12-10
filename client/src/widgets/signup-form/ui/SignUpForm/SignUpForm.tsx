"use client"

import {ChangeEvent, useEffect, useMemo, useRef, useState} from "react";
import Link from "next/link";
import { Check, ChevronDown, Globe, Search } from "lucide-react";
import styles from "./SignUpForm.module.scss";
import Input from "@/shared/ui/input/Input";
import OAuthActions from "@/features/auth-oauth/ui/OAuthActions/OAuthActions";
import { countries, Country } from "@/entities/film/model/types";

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
    const [selectedCountry, setSelectedCountry] = useState<Country | "">("");
    const [isCountryOpen, setIsCountryOpen] = useState(false);
    const [countryQuery, setCountryQuery] = useState("");
    const countryRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);
    const [passwordStrong, setPasswordStrong] = useState<number>(0);

    const filteredCountries = useMemo(() => {
        const q = countryQuery.trim().toLowerCase();
        if (!q) return countries;
        return countries.filter((country) => country.toLowerCase().includes(q));
    }, [countryQuery]);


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

    const changePassword = (event: ChangeEvent<HTMLInputElement>) => {
        setPasswordStrong(evaluatePasswordStrength(event.target.value));
    };

    const strengthLevel = PASSWORD_STRENGTH_LEVELS[Math.min(4, Math.max(0, passwordStrong))];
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
            <OAuthActions/>
            <div className={styles.divider}>
                <span>OR CONTINUE WITH EMAIL</span>
            </div>

            <form className={styles.form}>
                <div className={styles.field}>
                    <div className={styles.labelRow}>
                        <label htmlFor="signup-name" className={styles.label}>
                            Curator / Display Name
                        </label>
                        <span className={styles.required}>REQUIRED</span>
                    </div>
                    <Input
                        id="signup-name"
                        name="displayName"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="e.g. Jean-Luc"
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
                        <span className={styles.required}>REQUIRED</span>
                    </div>

                    <div className={styles.countrySelect}>
                        <input type="hidden" name="country" value={selectedCountry} />

                        <button
                            id="signup-country"
                            type="button"
                            aria-haspopup="listbox"
                            aria-expanded={isCountryOpen}
                            onClick={() => setIsCountryOpen((prev) => !prev)}
                            className={`${styles.countryButton} ${
                                isCountryOpen ? styles.countryButtonOpen : ""
                            } ${!selectedCountry ? styles.countryPlaceholder : ""}`}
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
                                        placeholder="Search country..."
                                        className={styles.countrySearchInput}
                                    />
                                </div>

                                <div role="listbox" className={styles.countryList}>
                                    {filteredCountries.length > 0 ? (
                                        filteredCountries.map((country) => {
                                            const isSelected = country === selectedCountry;
                                            return (
                                                <button
                                                    key={country}
                                                    type="button"
                                                    role="option"
                                                    aria-selected={isSelected}
                                                    onClick={() => handleSelectCountry(country)}
                                                    className={`${styles.countryOption} ${
                                                        isSelected ? styles.countryOptionActive : ""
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
                            <span className={`${styles.segment} ${passwordStrong > 3 ? styles.segmentActive : ""}`}/>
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

                <label className={styles.checkboxRow}>
                    <input
                        name="terms"
                        type="checkbox"
                        required
                        className={styles.checkboxInput}
                    />
                    <span className={styles.checkboxBox} aria-hidden="true">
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

                <button type="submit" className={styles.submitButton}>
                    <span>Create Account</span>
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