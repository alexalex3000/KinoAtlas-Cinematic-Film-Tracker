import { ProfileHero } from "@/widgets/profile-hero/ui/ProfileHero/ProfileHero";
import { ProfileNav } from "@/features/profile-nav/ui/ProfileNav/ProfileNav";
import { ProfileInfo } from "@/widgets/profile-info/ui/ProfileInfo/ProfileInfo";
import { ProfileConnected } from "@/widgets/profile-connected/ui/ProfileConnected/ProfileConnected";
import { ProfileSecurity } from "@/widgets/profile-security/ui/ProfileSecurity/ProfileSecurity";
import { DangerZone } from "@/features/danger-zone/ui/DangerZone/DangerZone";
import styles from "./styles.module.scss";

export default function ProfilePage() {
    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <ProfileHero />

                <div className={styles.settingsLayout}>
                    <ProfileNav />

                    <div className={styles.sections}>
                        <ProfileInfo />
                        <ProfileConnected />
                        <ProfileSecurity />
                        <DangerZone />
                    </div>
                </div>
            </div>
        </div>
    );
}