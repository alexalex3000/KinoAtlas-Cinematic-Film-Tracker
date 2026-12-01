"use client";

import { useState } from "react";
import { ChevronDown, Users } from "lucide-react";
import styles from "./FilmActors.module.scss";
import Image from "next/image";

const INITIAL_COUNT = 6;

const CAST_LIST = [
    {
        name: "Ryan Gosling",
        role: "K / Joe",
        photo:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBG-2qttZXNtSLGM7qDSu8LkkeBNHIXv0gbUa0rIHJtjrICSm6L0x3X9c0hLi_rXYUskQN0kNbopzZ4noggb5mDF84obRWEJgq7eDsJ1bkM5J0fSj3loWP4CndxtCHuavjHI-O_uvB_VGPUXqwPdKFl18AidMoZbxQoC5ifhmCpY1wtUeWGTgK1CKiUH0qHzs0avBPcQwh-hKWnoSBFZy9p4ABiS8aCkqQ-8cKlgtGD",
    },
    {
        name: "Harrison Ford",
        role: "Rick Deckard",
        photo:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCbh4BpoumdCr7MOUGb1tB150IR-T5I4AJsWgtfCSx24uSPyi9-Px-ZudbFKQyDcWSBlKSZBDyIl7Imnqn5Zhb16KR4vjCtzJnjlgnDvUrlz8WcleL0oBLH1Lx_C6Gxo1VoUMqCvl3XwixUnAKpb7KS_QjtvbUm1kw8y09e_JGLLS8uWV1XEQRlqvEqp1ETsFtDVAqBKsfRG6Dv9_oy_g_fVrARbllTXSt0ArU8KrjZ",
    },
    {
        name: "Ana de Armas",
        role: "Joi",
        photo:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDkVxcmAhgFymXH4cjLxPScQT3glnjhYq1zh8ceddIKmoe0CVI2Vkb7dH5bneRh2sCNpVCYUehBx7JXPOgH0WmKo2XLEk0pnmbeWUHicJIpkMMQeySZsZhQSLqbFECiphVOlbl8WVHgm9B0EC4tL1PJJ51-Gi5KDk9e9HVDkjq8CIfyYMlLAfmcaHIRfCn6boA-aOhgMUK7kmeC3FSUuPqlqoJjqZb_i88FPX_F4oYu",
    },
    {
        name: "Sylvia Hoeks",
        role: "Luv",
        photo:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAqi1ZuAl29QEd7YX3UT-TI9m4UxeewZunrxH1tmDfHVdepEeAWg_iHffrbI-_9KUuxGBqTRUZ583r4cUoZq7yWtbDnfzSyoueMsbj1nHu7Wwl7h_qO5futMThhik3kBsxgZncFh_Bu-36tTLaOpV3gjAZS_XN5D4Bktk-Eb8PZvqjoP7GMqAIE6SMONXApdSjZDqjoQWKbrnS0CCOrQbB_otn0MlAM6IElTkTPhPwX",
    },
    {
        name: "Denis Villeneuve",
        role: "Director",
        badge: "DIR",
        accent: true,
        photo:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBDDUoRY-QIzTf6J5rSF-ZGtoSnKtoFT6EZGwKiz2UIH7gjU3j6onNM_m_9ag2mHsFDQ41mUui0S0WNi50bAr20beqNm_XWWrgHizmnnQGK3FM8YtBtYE43sJpZAGKb9EsZCivphRu2GlvNuzFgvqawGTUpU8jDB6joH0XqmM8h-UBHy655z3RVBLZiCJXc946MVlYNNKY-CJ0Gocw6mJmzIW4HrmOaNqRoKl217u1r",
    },
    {
        name: "Hans Zimmer",
        role: "Original Score",
        badge: "OST",
        photo:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBG-2qttZXNtSLGM7qDSu8LkkeBNHIXv0gbUa0rIHJtjrICSm6L0x3X9c0hLi_rXYUskQN0kNbopzZ4noggb5mDF84obRWEJgq7eDsJ1bkM5J0fSj3loWP4CndxtCHuavjHI-O_uvB_VGPUXqwPdKFl18AidMoZbxQoC5ifhmCpY1wtUeWGTgK1CKiUH0qHzs0avBPcQwh-hKWnoSBFZy9p4ABiS8aCkqQ-8cKlgtGD",
    },
    {
        name: "Jared Leto",
        role: "Niander Wallace",
        photo:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCbh4BpoumdCr7MOUGb1tB150IR-T5I4AJsWgtfCSx24uSPyi9-Px-ZudbFKQyDcWSBlKSZBDyIl7Imnqn5Zhb16KR4vjCtzJnjlgnDvUrlz8WcleL0oBLH1Lx_C6Gxo1VoUMqCvl3XwixUnAKpb7KS_QjtvbUm1kw8y09e_JGLLS8uWV1XEQRlqvEqp1ETsFtDVAqBKsfRG6Dv9_oy_g_fVrARbllTXSt0ArU8KrjZ",
    },
    {
        name: "Robin Wright",
        role: "Lt. Joshi",
        photo:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDkVxcmAhgFymXH4cjLxPScQT3glnjhYq1zh8ceddIKmoe0CVI2Vkb7dH5bneRh2sCNpVCYUehBx7JXPOgH0WmKo2XLEk0pnmbeWUHicJIpkMMQeySZsZhQSLqbFECiphVOlbl8WVHgm9B0EC4tL1PJJ51-Gi5KDk9e9HVDkjq8CIfyYMlLAfmcaHIRfCn6boA-aOhgMUK7kmeC3FSUuPqlqoJjqZb_i88FPX_F4oYu",
    },
    {
        name: "Dave Bautista",
        role: "Sapper Morton",
        photo:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAqi1ZuAl29QEd7YX3UT-TI9m4UxeewZunrxH1tmDfHVdepEeAWg_iHffrbI-_9KUuxGBqTRUZ583r4cUoZq7yWtbDnfzSyoueMsbj1nHu7Wwl7h_qO5futMThhik3kBsxgZncFh_Bu-36tTLaOpV3gjAZS_XN5D4Bktk-Eb8PZvqjoP7GMqAIE6SMONXApdSjZDqjoQWKbrnS0CCOrQbB_otn0MlAM6IElTkTPhPwX",
    },
    {
        name: "Mackenzie Davis",
        role: "Mariette",
        photo:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBDDUoRY-QIzTf6J5rSF-ZGtoSnKtoFT6EZGwKiz2UIH7gjU3j6onNM_m_9ag2mHsFDQ41mUui0S0WNi50bAr20beqNm_XWWrgHizmnnQGK3FM8YtBtYE43sJpZAGKb9EsZCivphRu2GlvNuzFgvqawGTUpU8jDB6joH0XqmM8h-UBHy655z3RVBLZiCJXc946MVlYNNKY-CJ0Gocw6mJmzIW4HrmOaNqRoKl217u1r",
    },
    {
        name: "Roger Deakins",
        role: "Cinematography",
        badge: "DP",
        accent: true,
        photo:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBG-2qttZXNtSLGM7qDSu8LkkeBNHIXv0gbUa0rIHJtjrICSm6L0x3X9c0hLi_rXYUskQN0kNbopzZ4noggb5mDF84obRWEJgq7eDsJ1bkM5J0fSj3loWP4CndxtCHuavjHI-O_uvB_VGPUXqwPdKFl18AidMoZbxQoC5ifhmCpY1wtUeWGTgK1CKiUH0qHzs0avBPcQwh-hKWnoSBFZy9p4ABiS8aCkqQ-8cKlgtGD",
    },
    {
        name: "Hampton Fancher",
        role: "Screenplay",
        photo:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCbh4BpoumdCr7MOUGb1tB150IR-T5I4AJsWgtfCSx24uSPyi9-Px-ZudbFKQyDcWSBlKSZBDyIl7Imnqn5Zhb16KR4vjCtzJnjlgnDvUrlz8WcleL0oBLH1Lx_C6Gxo1VoUMqCvl3XwixUnAKpb7KS_QjtvbUm1kw8y09e_JGLLS8uWV1XEQRlqvEqp1ETsFtDVAqBKsfRG6Dv9_oy_g_fVrARbllTXSt0ArU8KrjZ",
    },
];

//TODO типизировать актера

export function FilmActors() {
    const [isExpanded, setIsExpanded] = useState(false);

    const visibleCast = isExpanded ? CAST_LIST : CAST_LIST.slice(0, INITIAL_COUNT);

    return (
        <section className={styles.section}>
            <div className={styles.header}>
                <div className={styles.titleGroup}>
                    <Users size={18} className={styles.titleIcon} />
                    <h2 className={styles.title}>Key Creative Personnel &amp; Cast</h2>
                </div>

                <button
                    type="button"
                    onClick={() => setIsExpanded((prev) => !prev)}
                    className={styles.toggleBtn}
                >
          <span>
            {isExpanded ? "Show Less" : `Full Ensemble (${CAST_LIST.length})`}
          </span>
                    <ChevronDown
                        size={15}
                        className={
                            isExpanded
                                ? `${styles.chevron} ${styles.chevronOpen}`
                                : styles.chevron
                        }
                    />
                </button>
            </div>

            <div className={styles.grid}>
                {visibleCast.map((person) => (
                    <div key={person.name} className={styles.card}>
                        <div className={styles.photoWrap}>
                            <Image
                                src={person.photo}
                                alt={person.name}
                                fill
                                sizes="(max-width: 768px) 50vw, (max-width: 1280px) 25vw, 20vw"
                                className={styles.photo}
                            />
                            {person.badge && (
                                <span className={styles.badge}>{person.badge}</span>
                            )}
                        </div>
                        <div className={styles.info}>
                            <div className={styles.name}>{person.name}</div>
                            <div
                                className={person.accent ? styles.roleAccent : styles.role}
                            >
                                {person.role}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}