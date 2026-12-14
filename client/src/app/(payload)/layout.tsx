import {Header} from "@/widgets/header/ui/Header";
import {Footer} from "@/widgets/footer/ui/Footer";
import styles from "./styles.module.scss"
import {userApi} from "@/entities/user/api/user.api";
import {useUserStore} from "@/entities/user/model/user-store";
import {redirect} from "next/navigation";
import {UserProvider} from "@/shared/providers/UserProvider";

interface Props{
    children: React.ReactNode
}

export default async function FilmsLayout({children}:Props){
    let user = null

    try{
        const userData = await userApi.getMe()

        if(!userData?.success){
            throw new Error("User does not exist")
        }

        user = userData.data.user
    } catch (e){
        redirect("/login")
    }

    return (
        <UserProvider user={user}>
            <main className={styles.main}>
                <Header/>
                {children}
                <Footer/>
            </main>
        </UserProvider>
    )
}