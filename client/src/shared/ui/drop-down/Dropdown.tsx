"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Star } from "lucide-react";
import styles from "./Dropdown.module.scss";

interface Props{
    label: string
    value: string
    accent: boolean
    options: string[]
    hideOnMobile?: boolean
    action: (val: string) => Promise<void>
}

export function Dropdown({label, value, options, accent, hideOnMobile, action}: Props) {
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState(value);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                containerRef.current && !containerRef.current.contains(event.target as Node)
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
        setSelected(option);
        setIsOpen(false);
        action(option);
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
                    {options.map((option: string) => {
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
                                <span>{option}</span>
                                {isSelected && <Check size={14} />}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}