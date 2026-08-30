import styles from "@/shared/ui/buttonBuy/ButtonBuy.module.css"
import { buyGame } from "@/features/balance/model/balanceSlice"
import { useDispatch, useSelector } from "react-redux"
import { useLocation, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import type { RootState } from "@/app/providers/store"
import { Game } from "@/shared/types/game"



type Props = {
    id: number ,
    price: number ,
    name: string,
    img: string
}



export default function ButtonBuy ({id , name , price , img}: Props) {

const location = useLocation()

const navigate = useNavigate()

// const idM = useSelector((state: RootState) => {
//         const meow =  Object.values(state.counter.purchasedGame)
//     const end = meow.map((item) => item.id ===)
//     return end
// })

// console.log(idM);
const idINeed = useSelector((state:RootState) => state.counter.purchasedGame)

console.log(idINeed);


const status = useSelector((state: RootState) =>state.counter.purchasedGame[id]?.status)
//     {
//     const meow =  Object.values(state.counter.purchasedGame)
//     const end = meow[0].status
//     return end
//     state.counter.purchasedGame
// }


console.log(status);


const purchasedGame: Game = {
    id: id ,
    price: price,
    name:name ,
    img:img,
    status: false
}
    const dispatch = useDispatch()

// const users = {
       
//     ids:["user1" , "user2" , "user3"] ,
    

//     entities: {
// user1:{ id: 'user1', name: 'Alex', age: 20 },
// user2 :{ id: 'user2', name: 'Bob', age: 25 },
// user3:{ id: 'user3', name: 'John', age: 30 },
//     }

// }
    // console.log(users.entities["user2"]);
    // console.log(users.ids[0]);
    
    

















//     const products = [
//   { id: 'p1', name: 'iPhone', price: 1000 },
//   { id: 'p2', name: 'MacBook', price: 2000 },
//   { id: 'p3', name: 'iPad', price: 800 },
// ]



// const normalizedProducts = {
    
//     ids:["p1", "p2", "p3"],

//     entities:{
// p1: { id: 'p1', name: 'iPhone', price: 1000 } ,
// p2: { id: 'p2', name: 'MacBook', price: 2000 } ,
// p3: { id: 'p3', name: 'iPad', price: 800 } , 
//     }

    

    
// }
// console.log(normalizedProducts.entities["p3"]);
// console.log(normalizedProducts.ids[1]);


const count = useSelector((state: RootState) => state.counter.value)
useEffect(() => {
    localStorage.setItem("count" , String(count))
    
}, [count])

const gems = useSelector((state: RootState) => state.counter.gems)

useEffect(() => {
    localStorage.setItem("gems", String(gems))
}, [gems])




      const buyAndNavigate  = (purchasedGame: Game)  => {
       // console.log("BUY AND NAVIAGET FUNCTON");
        ///console.log('DISPATCH', purchasedGame);
        //     «Как я могу получить результат проверки hasGame прямо в момент нажатия кнопки?»
        dispatch(buyGame(purchasedGame))

                       if(status === true){
            alert("already in cart")
                        navigate("/catalog")
            
        } else {
                    navigate("/cart" , {
            state:{
                id: id , 
                price: price , 
                name: name ,
                img: img ,
              
            } 
        })
            }



  {
        // navigate("/cart" , {
        //     state:{
        //         id: id , 
        //         price: price , 
        //         name: name ,
        //         img: img ,
              
        //     } 
        // })
        }

    }

    return (
        <>
        <button 
        className={styles.buy}
        onClick={() => 
             buyAndNavigate(purchasedGame)
            }
        >buy</button>
        </>
    )
}
