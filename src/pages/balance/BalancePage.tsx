import { useDispatch, useSelector } from "react-redux";
import { increment , decrement, increaseGems, getReward } from "@/features/balance/model/balanceSlice";
import { useEffect } from "react";
import type { RootState } from "@/app/providers/store";

export default function BalancePage () {



const dispatch = useDispatch<any>()



const count = useSelector((state: RootState) => state.counter.value)
useEffect(() => {
    localStorage.setItem("count" , String(count))
    
}, [count])

const gems = useSelector((state: RootState) => state.counter.gems)
console.log(gems);

useEffect(() => {
    localStorage.setItem("gems", String(gems))
}, [gems])






    return (
        <> 
        <h1>balance</h1>
        <p>{count}</p>
        <button
        aria-label="Increment value"
        onClick={() => dispatch(increment())}
        >increase</button>

        <button
        aria-label="Decrement value"
        onClick={() => dispatch(decrement())}
        >decrement</button>
        
        <p>{gems}</p>
        <button
        aria-label="Increment gems"
        onClick={() => dispatch(increaseGems(20))}
        >inc</button>

        <button
        aria-label="Get reward"
        onClick={() => dispatch(getReward(10))}
        >get reward</button>
      
         </>
    )
}
