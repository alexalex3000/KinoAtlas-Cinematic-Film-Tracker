import Link from "next/link";
import { Collection } from "@/entities/collection/model/types";
import styles from "./CollectionCard.module.scss";
import {CollectionPoster} from "@/shared/ui/collection-poster/CollectionPoster";

interface Props {
    collection: Collection;
}

export function CollectionCard({ collection }: Props) {
    const posters: [string, string, string] = [
        collection.films[0]?.postUrl ?? "",
        collection.films[1]?.postUrl ?? "",
        collection.films[2]?.postUrl ?? "",
    ];

    return (
        <Link href={`/library/collections/${collection.id}`} className={styles.card}>
            <CollectionPoster posters={posters} />

            <div className={styles.info}>
                <h3 className={styles.title}>Denis Villeneuve Archive</h3>
                <div className={styles.meta}>
                    <span>{collection.films.length} films</span>
                    <span className={styles.updated}>Updated 3d ago</span>
                </div>
            </div>
        </Link>
    );
}