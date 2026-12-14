"use client";

import { useState } from "react";
import { CircleUserRound, Code2 } from "lucide-react";
import styles from "./ProfileConnected.module.scss";

const MOCK_EMAIL = "curator@kinoatlas.film";

export function ProfileConnected() {
    const [googleConnected, setGoogleConnected] = useState(true);
    const [githubConnected, setGithubConnected] = useState(false);

    const providers = [
        {
            id: "google",
            name: "Google",
            icon: CircleUserRound,
            connected: googleConnected,
            connectedSubtitle: MOCK_EMAIL,
            disconnectedSubtitle: "Link Google for one-click archival sign in",
            onToggle: () => setGoogleConnected((prev) => !prev),
        },
        {
            id: "github",
            name: "GitHub",
            icon: Code2,
            connected: githubConnected,
            connectedSubtitle: MOCK_EMAIL,
            disconnectedSubtitle: "Sync filmographic scripts & open datasets",
            onToggle: () => setGithubConnected((prev) => !prev),
        },
    ] as const;

    return (
        <section id="connected-accounts" className={styles.card}>
            <div className={styles.header}>
                <h2 className={styles.title}>Connected OAuth Accounts</h2>
                <p className={styles.subtitle}>
                    Link external identity providers for streamlined archival access.
                </p>
            </div>

            <div className={styles.list}>
                {providers.map((provider) => {
                    const Icon = provider.icon;

                    return (
                        <div key={provider.id} className={styles.row}>
                            <div className={styles.left}>
                                <div
                                    className={`${styles.iconBox} ${
                                        provider.connected ? styles.iconBoxConnected : ""
                                    }`}
                                >
                                    <Icon size={20} strokeWidth={1.75} />
                                </div>

                                <div className={styles.meta}>
                                    <div className={styles.titleRow}>
                                        <span className={styles.providerName}>{provider.name}</span>
                                        <span
                                            className={`${styles.statusBadge} ${
                                                provider.connected
                                                    ? styles.statusConnected
                                                    : styles.statusDisconnected
                                            }`}
                                        >
                      {provider.connected ? "Connected" : "Not Connected"}
                    </span>
                                    </div>
                                    <p className={styles.rowSubtitle}>
                                        {provider.connected
                                            ? provider.connectedSubtitle
                                            : provider.disconnectedSubtitle}
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={provider.onToggle}
                                className={`${styles.actionBtn} ${
                                    provider.connected
                                        ? styles.disconnectBtn
                                        : styles.connectBtn
                                }`}
                            >
                                {provider.connected ? "Disconnect" : "Connect"}
                            </button>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}