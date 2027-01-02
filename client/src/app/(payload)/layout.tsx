import { Suspense } from "react";
import { Header } from "@/widgets/header/ui/Header";
import { Footer } from "@/widgets/footer/ui/Footer";
import styles from "./styles.module.scss";
import { userServerApi } from "@/entities/user/api/user-server.api";
import {redirect} from "next/navigation";
import { UserProvider } from "@/shared/providers/UserProvider";

async function AuthGate({ children }: { children: React.ReactNode }) {
    const [userData, userStatsData] = await Promise.all([
        userServerApi.getMe(),
        userServerApi.getMyStats(),
    ]);

    if ((!userData?.success && (userData?.status === 401 || userData?.status === 403)) || (!userStatsData?.success && (userStatsData?.status === 401 || userStatsData?.status === 403))) {
        redirect("/login?logout=1");
    }

    if(!userData?.success || !userStatsData?.success){

        //TODO сделать страничку с ошибкой сервера
        return (
            <div>
                SERVER ERROR
            </div>
        )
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