import {Header} from "@/widgets/header/ui/Header";
import {Footer} from "@/widgets/footer/ui/Footer";
import styles from "./styles.module.scss"

interface Props{
    children: React.ReactNode
}

export default function FilmsLayout({children}:Props){
    return (
        <main className={styles.main}>
            <Header/>
            {children}
            <Footer/>
        </main>
    )
}