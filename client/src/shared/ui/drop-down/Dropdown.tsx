"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Star } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import styles from "./Dropdown.module.scss";

interface Props {
    paramKey: string;
    label: string;
    value: string;
    accent: boolean;
    options: string[];
    hideOnMobile?: boolean;
}

export function Dropdown({
                             paramKey,
                             label,
                             value,
                             options,
                             accent,
                             hideOnMobile,
                         }: Props) {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const searchParams = useSearchParams();
    const pathname = usePathname();
    const router = useRouter();

    const urlValue = searchParams.get(paramKey);
    const selected = urlValue && options.includes(urlValue) ? urlValue : value;

    useEffect(() => {
        const current = searchParams.get(paramKey);
        if (!current || !options.includes(current)) {
            const params = new URLSearchParams(searchParams.toString());
            params.set(paramKey, value);
            router.replace(`${pathname}?${params.toString()}`, { scroll: false });
        }
    }, [searchParams, pathname, router, paramKey, value, options]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const handleSelect = (option: string) => {
        setIsOpen(false);
        if (option === selected) return;
        const params = new URLSearchParams(searchParams.toString());
        params.set(paramKey, option);
        router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    };

    return (
        <div
            ref={containerRef}
            className={
                hideOnMobile
                    ? `${styles.wrapper} ${styles.hideOnMobile}`
                    : styles.wrapper
            }
        >
            <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setIsOpen((prev) => !prev)}
                className={
                    isOpen
                        ? `${styles.selectBtn} ${styles.selectBtnOpen}`
                        : styles.selectBtn
                }
            >
                <span className={styles.selectLabel}>{label}:</span>
                <span className={accent ? styles.selectValueAmber : styles.selectValue}>
          {accent && <Star size={12} fill="currentColor" />}
                    {selected}
        </span>
                <ChevronDown
                    size={15}
                    className={
                        isOpen ? `${styles.chevron} ${styles.chevronOpen}` : styles.chevron
                    }
                />
            </button>

            {isOpen && (
                <div role="listbox" className={styles.menu}>
                    {options.map((option) => {
                        const isSelected = option === selected;
                        return (
                            <button
                                key={option}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onClick={() => handleSelect(option)}
                                className={
                                    isSelected
                                        ? `${styles.option} ${styles.optionActive}`
                                        : styles.option
                                }
                            >
                                <span>{paramKey === "min-rating" && option != "Any" ? `${option}+` : option}</span>
                                {isSelected && <Check size={14} />}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}