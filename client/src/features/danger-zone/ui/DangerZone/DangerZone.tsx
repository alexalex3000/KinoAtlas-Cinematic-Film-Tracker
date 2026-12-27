"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, X } from "lucide-react";
import styles from "./DangerZone.module.scss";
import {clientFetch} from "@/shared/api/client-fetch";
import {useUserStore} from "@/entities/user/model/user-store";

export function DangerZone() {
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);

    const setUser = useUserStore(state => state.setUser)
    const setUserStats = useUserStore(state => state.setUserStats)

    useEffect(() => {
        if (!isConfirmOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsConfirmOpen(false);
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [isConfirmOpen]);

    const handleConfirmDelete = async () => {
        setIsConfirmOpen(false);

        const result = await clientFetch<{ message: string }>("/auth/delete", {
            method: "DELETE",
        });

        if (!result.success) {
            console.error(result.error);
            return;
        }

        setUser(null);
        setUserStats(null);
        window.location.replace("/login")
    };

    return (
        <>
            <section id="danger-zone" className={styles.card}>
                <div className={styles.content}>
                    <h2 className={styles.title}>Danger Zone</h2>
                    <p className={styles.description}>
                        Permanently delete your KinoAtlas account, film logs, collections,
                        and active sessions. This action cannot be undone.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => setIsConfirmOpen(true)}
                    className={styles.deleteBtn}
                >
                    Delete Account
                </button>
            </section>

            {isConfirmOpen && (
                <div
                    className={styles.modalBackdrop}
                    onClick={() => setIsConfirmOpen(false)}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="delete-account-title"
                >
                    <div
                        className={styles.modal}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className={styles.modalHeader}>
                            <div className={styles.modalIcon}>
                                <AlertTriangle size={20} strokeWidth={1.8} />
                            </div>
                            <button
                                type="button"
                                onClick={() => setIsConfirmOpen(false)}
                                aria-label="Close confirmation"
                                className={styles.modalClose}
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <h3 id="delete-account-title" className={styles.modalTitle}>
                            Delete your account?
                        </h3>
                        <p className={styles.modalText}>
                            All your watched films, favorites, custom collections, and active
                            sessions will be permanently erased. You won&apos;t be able to
                            recover this archive.
                        </p>

                        <div className={styles.modalActions}>
                            <button
                                type="button"
                                onClick={() => setIsConfirmOpen(false)}
                                className={styles.cancelBtn}
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={handleConfirmDelete}
                                className={styles.confirmDeleteBtn}
                            >
                                Yes, Delete Account
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}