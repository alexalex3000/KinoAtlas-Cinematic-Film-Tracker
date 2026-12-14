"use client";

import {
    ChangeEvent,
    KeyboardEvent as ReactKeyboardEvent,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import {
    BadgeCheck,
    Check,
    ChevronDown,
    Globe,
    IdCard,
    Mail,
    Search,
    User,
    X,
} from "lucide-react";
import { countries, Country } from "@/entities/film/model/types";
import styles from "./ProfileInfo.module.scss";
import Image from "next/image";

const MOCK_USER = {
    name: "Jean-Luc",
    surname: "Godard",
    email: "curator@kinoatlas.film",
    country: "France" as Country | null,
    logoUrl: null as string | null,
};

export function ProfileInfo() {
    const [name, setName] = useState(MOCK_USER.name);
    const [surname, setSurname] = useState(MOCK_USER.surname ?? "");
    const [email, setEmail] = useState(MOCK_USER.email);
    const [selectedCountry, setSelectedCountry] = useState<Country | "">(
        MOCK_USER.country ?? ""
    );
    const [avatarUrl, setAvatarUrl] = useState<string | null>(MOCK_USER.logoUrl);

    const [isCountryOpen, setIsCountryOpen] = useState(false);
    const [countryQuery, setCountryQuery] = useState("");
    const [activeCountryIndex, setActiveCountryIndex] = useState(0);

    const fileInputRef = useRef<HTMLInputElement>(null);
    const countryRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);

    const initials =
        `${name?.[0] ?? ""}${surname?.[0] ?? ""}`.toUpperCase() || "KA";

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
            if (
                countryRef.current &&
                !countryRef.current.contains(event.target as Node)
            ) {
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

    const handleAvatarChange = (event: ChangeEvent<HTMLInputElement>) => {

    };

    const handleRemoveAvatar = () => {

    };

    const handleSelectCountry = (country: Country) => {
        setSelectedCountry(country);
        setIsCountryOpen(false);
        setCountryQuery("");
    };

    const handleCountrySearchKeyDown = (
        event: ReactKeyboardEvent<HTMLInputElement>
    ) => {
        if (filteredCountries.length === 0) return;

        if (event.key === "ArrowDown") {
            event.preventDefault();
            setActiveCountryIndex((prev) => (prev + 1) % filteredCountries.length);
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setActiveCountryIndex(
                (prev) => (prev - 1 + filteredCountries.length) % filteredCountries.length
            );
        } else if (event.key === "Enter") {
            event.preventDefault();
            const picked =
                filteredCountries[activeCountryIndex] ?? filteredCountries[0];
            if (picked) {
                handleSelectCountry(picked);
            }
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

            <form className={styles.form}>
                <div className={styles.avatarRow}>
                    <div className={styles.avatarInfo}>
                        <div className={styles.avatarPreview}>
                            {avatarUrl ? (
                                <Image
                                    src={avatarUrl}
                                    alt="Avatar preview"
                                    fill
                                    sizes="(min-width: 640px) 56px, 44px"
                                    unoptimized={avatarUrl.startsWith("blob:")}
                                    className={styles.avatarImg}
                                />
                            ) : (
                                <span className={styles.avatarFallback}>{initials}</span>
                            )}
                        </div>

                        <div>
                            <div className={styles.avatarTitle}>Profile Avatar</div>
                            <div className={styles.avatarHint}>
                                JPG, PNG or WebP. Max 2MB.
                            </div>
                        </div>
                    </div>

                    <div className={styles.avatarActions}>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handleAvatarChange}
                            className={styles.hiddenFileInput}
                        />
                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className={styles.changeAvatarBtn}
                        >
                            Change Avatar
                        </button>
                        <button
                            type="button"
                            onClick={handleRemoveAvatar}
                            disabled={!avatarUrl}
                            className={styles.removeAvatarBtn}
                        >
                            Remove
                        </button>
                    </div>
                </div>

                <div className={styles.nameRow}>
                    <div className={styles.field}>
                        <label htmlFor="profile-name" className={styles.label}>
                            Name
                        </label>
                        <div className={styles.inputWrap}>
                            <IdCard size={17} strokeWidth={1.7} className={styles.inputIcon} />
                            <input
                                id="profile-name"
                                name="name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                minLength={3}
                                maxLength={20}
                                required
                                placeholder="Jean-Luc"
                                className={styles.input}
                            />
                        </div>
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="profile-surname" className={styles.label}>
                            Surname
                        </label>
                        <div className={styles.inputWrap}>
                            <User size={17} strokeWidth={1.7} className={styles.inputIcon} />
                            <input
                                id="profile-surname"
                                name="surname"
                                type="text"
                                value={surname}
                                onChange={(e) => setSurname(e.target.value)}
                                minLength={3}
                                maxLength={20}
                                placeholder="Godard"
                                className={styles.input}
                            />
                        </div>
                    </div>
                </div>

                <div className={styles.field}>
                    <div className={styles.labelRow}>
                        <label htmlFor="profile-email" className={styles.label}>
                            Email Address
                        </label>
                        <span className={styles.verifiedBadge}>
              <BadgeCheck size={12} />
              <span>Verified</span>
            </span>
                    </div>
                    <div className={styles.inputWrap}>
                        <Mail size={17} strokeWidth={1.7} className={styles.inputIcon} />
                        <input
                            id="profile-email"
                            name="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="curator@kinoatlas.film"
                            className={styles.input}
                        />
                    </div>
                </div>

                <div className={styles.field} ref={countryRef}>
                    <label htmlFor="profile-country" className={styles.label}>
                        Country
                    </label>

                    <div className={styles.countrySelect}>
                        <input type="hidden" name="country" value={selectedCountry} />

                        <button
                            id="profile-country"
                            type="button"
                            aria-haspopup="listbox"
                            aria-expanded={isCountryOpen}
                            onClick={() => setIsCountryOpen((prev) => !prev)}
                            className={`${styles.countryButton} ${
                                isCountryOpen ? styles.countryButtonOpen : ""
                            } ${!selectedCountry ? styles.countryPlaceholder : ""}`}
                        >
                            <Globe
                                size={17}
                                strokeWidth={1.7}
                                className={styles.countryIcon}
                            />
                            <span className={styles.countryValue}>
                {selectedCountry || "Select your country"}
              </span>
                            <ChevronDown
                                size={17}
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
                                            aria-label="Clear search"
                                            className={styles.countrySearchClear}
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
                                                        isHighlighted && !isSelected
                                                            ? styles.countryOptionHighlighted
                                                            : ""
                                                    }`}
                                                >
                                                    <span>{country}</span>
                                                    {isSelected && <Check size={14} />}
                                                </button>
                                            );
                                        })
                                    ) : (
                                        <div className={styles.countryEmpty}>
                                            No countries found
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className={styles.footer}>
                    <button type="submit" className={styles.saveBtn}>
                        Save Profile Changes
                    </button>
                </div>
            </form>
        </section>
    );
}