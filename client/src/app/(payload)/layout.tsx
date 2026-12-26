import { Suspense } from "react";
import { Header } from "@/widgets/header/ui/Header";
import { Footer } from "@/widgets/footer/ui/Footer";
import styles from "./styles.module.scss";
import { userApi } from "@/entities/user/api/user.api";
import { redirect } from "next/navigation";
import { UserProvider } from "@/shared/providers/UserProvider";

async function AuthGate({ children }: { children: React.ReactNode }) {
    const [userData, userStatsData] = await Promise.all([
        userApi.getMe(),
        userApi.getMyStats(),
    ]);

    if (!userData?.success || !userStatsData?.success) {
        redirect("/login?logout=1");
    }

    return (
        <UserProvider user={userData.data.user} userStats={userStatsData.data.stats}>
            {children}
        </UserProvider>
    );
}

export default function FilmsLayout({ children }: { children: React.ReactNode }) {
    return (
        <Suspense fallback={null}>
            <AuthGate>
                <main className={styles.main}>
                    <Header />
                    {children}
                    <Footer />
                </main>
            </AuthGate>
        </Suspense>
    );
}