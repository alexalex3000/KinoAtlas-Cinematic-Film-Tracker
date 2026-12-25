import styles from "./Verifed.module.scss";
import {BadgeCheck} from "lucide-react";

export default function Verifed() {
    return (
        <span className={styles.verifiedBadge}>
            <BadgeCheck size={12}/>
            <span>Verified</span>
        </span>
    )
}