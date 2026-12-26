import styles from "@/widgets/signup-form/ui/SignUpForm/SignUpForm.module.scss";
import {KeyboardEvent as ReactKeyboardEvent, useEffect, useMemo, useRef, useState} from "react";
import {countries, Country} from "@/entities/film/model/types";
import {Check, ChevronDown, Globe, Search, X} from "lucide-react";
import {Control, FieldValues, Path, useController} from "react-hook-form";

interface Props<T extends FieldValues> {
    control: Control<T>;
    name: Path<T>;
    variant?: "default" | "lowest";
}

export default function SelectCountry<T extends FieldValues>({
    control,
    name,
    variant = "default",
}: Props<T>) {
    const {field, fieldState: {error}} = useController({control, name})
    const [isCountryOpen, setIsCountryOpen] = useState(false);
    const [countryQuery, setCountryQuery] = useState("");
    const [activeCountryIndex, setActiveCountryIndex] = useState(0);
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
        field.onChange(country);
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

    return (
        <div className={styles.field} ref={countryRef}>
            <div className={styles.labelRow}>
                <label htmlFor="signup-country" className={styles.label}>
                    Country
                </label>
            </div>

            <div className={styles.countrySelect}>
                <input type="hidden" name={field.name} value={field.value ?? ""} />

                <button
                    id="signup-country"
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={isCountryOpen}
                    aria-invalid={Boolean(error?.message)}
                    aria-describedby={error?.message ? "signup-country-error" : undefined}
                    onClick={() => setIsCountryOpen((prev) => !prev)}
                    className={`${styles.countryButton} ${
                        variant === "lowest" ? styles.countryButtonLowest : ""
                    } ${
                        isCountryOpen ? styles.countryButtonOpen : ""
                    } ${!field.value ? styles.countryPlaceholder : ""} ${
                        error?.message ? styles.countryButtonError : ""
                    }`}
                >
                            <span className={styles.inputIcon} aria-hidden="true">
                                <Globe size={16} strokeWidth={1.7} />
                            </span>
                    <span className={styles.countryValue}>
                                {field.value || "Select your country"}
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
                                    const isSelected = country === field.value;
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

            {error?.message && (
                <p id="signup-country-error" role="alert" className={styles.errorText}>
                    {error?.message}
                </p>
            )}
        </div>
    )
}