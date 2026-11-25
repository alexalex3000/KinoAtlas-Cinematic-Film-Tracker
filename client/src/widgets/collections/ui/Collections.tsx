import { ArrowRight, Layers, Plus } from "lucide-react";
import { Collection } from "@/entities/collection/model/types";
import { Film } from "@/entities/film/model/types";
import { CollectionCard } from "@/entities/collection/ui/CollectionCard/CollectionCard";
import styles from "./Collections.module.scss";

const POSTER_URL =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCsbU9jbXtHuhyJIK8FLBq9KdxZc1sYD_WVwjSUk1zNIDFrTXFYE81B2P3cvSxWjU2BemjP_kh3k_x4D-sV7eMbyJL1_2pye4gtNR1XfuZk0XEf8Et415lWWT0s1glBJUA0Nf3hQ9ZtjnBHMwyuMohzJX3rXZ0yo8kyE5W_vqp6dNDJSs6o4BlkqxLJa8cPAheHE7Ofu8t8XE70zHP0k16gHadp27Mu4luxqiqO9bDl";

const MOCK_FILM: Film = {
    id: "blade-runner-2049",
    title: "Blade Runner 2049",
    author: "Denis Villeneuve",
    date: new Date("2017-10-06"),
    duration: 164,
    postUrl: POSTER_URL,
    rating: 9.0,
    camera: "Anamorphic",
    genre: "Sci-Fi",
    country: "United States",
};

const MOCK_COLLECTIONS: Collection[] = [
    { id: "villeneuve-archive", ownerId: "user-1", films: [MOCK_FILM, MOCK_FILM, MOCK_FILM] },
    { id: "neo-noir-essentials", ownerId: "user-1", films: [MOCK_FILM, MOCK_FILM, MOCK_FILM, MOCK_FILM] },
    { id: "top-2024-picks", ownerId: "user-1", films: [MOCK_FILM, MOCK_FILM, MOCK_FILM] },
    { id: "rewatch-queue", ownerId: "user-1", films: [MOCK_FILM, MOCK_FILM, MOCK_FILM, MOCK_FILM, MOCK_FILM] },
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