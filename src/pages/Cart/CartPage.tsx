import { useLocation } from "react-router-dom"
import styles from "@/pages/Cart/CartPage.module.css"
import { useSelector } from "react-redux"
import type { RootState } from "@/app/providers/store"
import { useEffect } from "react"
import { Game } from "@/shared/types/game"

export default function CartPage () {

const location = useLocation()



if(!location.state){

    return null

}


// const productId = location.state.id
// const productName = location.state.name
// const productPrice = location.state.price
// const productImg = location.state.img


// console.log(location);
// console.log(productId);
// console.log(location.state.id);

// const idSlice = useSelector((state) => state.counter.name)
// const priceSlice = useSelector((state) => state.counter.price)
// const nameSlice = useSelector((state) => state.counter.name)
// const imgSlice = useSelector((state) => state.counter.img )

const purchasedGame = useSelector((state: RootState) => state.counter.purchasedGame)
console.log(purchasedGame);



useEffect(() => {
    localStorage.setItem("purchasedGame", JSON.stringify(purchasedGame))
}, [purchasedGame])



    return (
        <>
        <h1>cart</h1>

        {Object.values(purchasedGame).map((game) => 
             <div key= {game.id}className={styles.img}>
            <p>{game.name}</p>
           <p>{game.price}</p>
           <img src={game.img} alt="" className={styles.productCardInCart} />
        </div>
)}


        </>

    )
}
