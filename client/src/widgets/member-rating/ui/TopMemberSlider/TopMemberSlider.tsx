"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./TopMemberSlider.module.scss";

interface SlideItem {
    key: string;
    label: string;
    content: React.ReactNode;
}

interface Props {
    slides: SlideItem[];
}

export function TopMemberSlider({ slides }: Props) {
    const [activeIndex, setActiveIndex] = useState(0);

    const handlePrev = () => {
        setActiveIndex((prev) => Math.max(0, prev - 1));
    };

    const handleNext = () => {
        setActiveIndex((prev) => Math.min(slides.length - 1, prev + 1));
    };

    return (
        <div className={styles.wrapper}>
            <div className={styles.controls}>
                <div className={styles.arrows}>
                    <button
                        type="button"
                        aria-label="Previous slide"
                        disabled={activeIndex === 0}
                        onClick={handlePrev}
                        className={styles.arrowBtn}
                    >
                        <ChevronLeft size={15} />
                    </button>
                    <button
                        type="button"
                        aria-label="Next slide"
                        disabled={activeIndex === slides.length - 1}
                        onClick={handleNext}
                        className={styles.arrowBtn}
                    >
                        <ChevronRight size={15} />
                    </button>
                </div>
            </div>

            <div className={styles.viewport}>
                <div
                    className={styles.track}
                    style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                >
                    {slides.map((slide) => (
                        <div key={slide.key} className={styles.slide}>
                            {slide.content}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}