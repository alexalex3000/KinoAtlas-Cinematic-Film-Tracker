import { ArrowRight, Layers, Plus } from "lucide-react";
import { Collection } from "@/entities/collection/model/types";
import { CollectionCard } from "@/entities/collection/ui/CollectionCard/CollectionCard";
import styles from "./Collections.module.scss";
import {MOCK_FILMS} from "@/entities/film/model/constants";

const MOCK_COLLECTIONS: Collection[] = [
    { id: "villeneuve-archive", ownerId: "user-1", films: [MOCK_FILMS[0], MOCK_FILMS[0], MOCK_FILMS[0]] },
    { id: "neo-noir-essentials", ownerId: "user-1", films: [MOCK_FILMS[0], MOCK_FILMS[0], MOCK_FILMS[0], MOCK_FILMS[0]] },
    { id: "top-2024-picks", ownerId: "user-1", films: [MOCK_FILMS[0], MOCK_FILMS[0], MOCK_FILMS[0]] },
    { id: "rewatch-queue", ownerId: "user-1", films: [MOCK_FILMS[0], MOCK_FILMS[0], MOCK_FILMS[0], MOCK_FILMS[0], MOCK_FILMS[0]] },
];

export function Collections() {
    return (
        <section className={styles.section}>
            <div className={styles.header}>
                <div className={styles.titleGroup}>
                    <Layers size={18} className={styles.titleIcon} />
                    <h2 className={styles.title}>Curated Collections</h2>
                </div>

                <button type="button" className={styles.viewAll}>
                    <span>View All ({MOCK_COLLECTIONS.length})</span>
                    <ArrowRight size={14} className={styles.arrowIcon} />
                </button>
            </div>

            <div className={styles.grid}>
                {MOCK_COLLECTIONS.map((collection) => (
                    <CollectionCard key={collection.id} collection={collection} />
                ))}

                <button type="button" className={styles.newListCard}>
          <span className={styles.plusBox}>
            <Plus size={20} />
          </span>
                    <span className={styles.newListSub}>Create personal set</span>
                </button>
            </div>
        </section>
    );
}

//TODO расскидать по компонентам, общая обертка, в ней кнопка и сами коллекции, все хранится в сторе, оживить добавление (реализуем через Zustand)