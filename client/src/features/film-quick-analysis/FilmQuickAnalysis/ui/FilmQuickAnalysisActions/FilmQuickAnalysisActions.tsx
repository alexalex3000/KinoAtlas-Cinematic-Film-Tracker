"use client"

import {
    Heart,
    ListPlus,
    MessageSquareText,
} from "lucide-react";

import styles from "./FilmQuickAnalysisActions.module.scss";
import Button from "@/shared/ui/buttons/button/Button";

const ACTIONS = [
    {
        inner: <ListPlus size={14} />,
        action: async () => {}
    },
    {
        inner: <MessageSquareText size={14} />,
        action: async () => {}
    },
    {
        inner: <Heart size={14} fill="currentColor" />,
        action: async () => {}
    }
]

export default function FilmQuickAnalysisActions(){
    return (
        <div className={styles.actionRow}>
            {
                ACTIONS.map((button, index) => (
                    <Button isActive={index === 2} action={button.action}>{button.inner}</Button>
                ))
            }
        </div>
    )
}