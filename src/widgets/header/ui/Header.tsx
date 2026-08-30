import { useSelector } from "react-redux"
import styles from "./Header.module.css"
import type { RootState } from "@/app/providers/store"

export default function Header () {

    const count = useSelector((state: RootState) => state.counter.value)
     const gems = useSelector((state: RootState) => state.counter.gems)
    return (
           <ul className={styles.nav}>
                <li><a href="/">main</a></li>
                <li><a href="/catalog">catalog</a></li>
                <li><a href="/profile">profile</a></li>
                <li><a href="/balance">balance</a></li>
                <li>current balance {count} </li>
                <li>current gems {gems}</li>
           </ul>
           
    )
}
