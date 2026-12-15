import {Header} from "@/widgets/header/ui/Header";
import {Footer} from "@/widgets/footer/ui/Footer";
import styles from "./styles.module.scss"
import {userApi} from "@/entities/user/api/user.api";
import {redirect} from "next/navigation";
import {UserProvider} from "@/shared/providers/UserProvider";

interface Props{
    children: React.ReactNode
}

export default async function FilmsLayout({children}:Props){
    let user = null
    let userStats = null

    try{
        const userData = await userApi.getMe()
        const userStatsData = await userApi.getMyStats()

        if(!userData?.success || !userStatsData?.success){
            throw new Error("User does not exist")
        }

        user = userData.data.user
        userStats = userStatsData.data.stats
    } catch (e){
        redirect("/login?logout=1")
    }

    return (
        <UserProvider user={user} userStats={userStats}>
            <main className={styles.main}>
                <Header/>
                {children}
                <Footer/>
            </main>
        </UserProvider>
    )
}