import { Game } from "@/shared/types/game";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"

type BalanceState = {
    value: number,


    gems: number
    
    purchasedGame: Record<string , Game>
}




const savedGame = localStorage.getItem("purchasedGame") 

const parsedGame = JSON.parse(savedGame || "{}")

console.log(parsedGame);


const initialState: BalanceState = {
    
    value: Number(localStorage.getItem("count") || 1000)  ,

    // id: null,
    // price: 0,
    // name: "",
    // img: "",
    gems: Number(localStorage.getItem("gems") || 1000) ,

    // purchasedGame: JSON.parse(savedGame || "{}")
    
    purchasedGame: parsedGame

}
console.log(initialState.purchasedGame);


// Асинхронный action

export const getReward = createAsyncThunk<number, number | void>(

    "reward/getReward",

    async () => {

        const result = await new Promise((resolve) => {

            setTimeout(() => {

                resolve(100);

            }, 2000);

        });

        return 100;

    }

);

const balanceSlice = createSlice({

    name:"counter",
    initialState,

    reducers:{
        "increment": (state) => {
            state.value += 300
        },
        "decrement":(state) => {
            state.value -= 300
        } ,
        "buyGame":(state , action) => {
    const allGamez = Object.values(state.purchasedGame)

    const game = allGamez[0]

    console.log("ИГРА:", {

        id: game?.id,

        name: game?.name,

        price: game?.price,

        img: game?.img

    })
                
            console.log('REDUCER BUY GAME');
            
                console.log("ACTION:" ,action.payload);
                console.log(state);

                

                console.log(action.payload);
                
                // const hasGame = allGames.some(game => game.id === action.payload.id)

                //     if(hasGame){
                //       //  console.log(state.purchasedGame[action.payload.id].status);
                        
                //        state.purchasedGame[action.payload.id].status = true
                //     } else{
                //       state.purchasedGame[action.payload.id].status = false
                //     }
                // console.log(hasGame);

            if(state.value >= action.payload.price ){
                state.gems += 1
            //    localStorage.setItem("gems", state.gems)
            //  state.purchasedGame[action.payload.id] = {...action.payload}

            // state.value -= action.payload.price 
                
// !                     const allGames = Object.values(state.purchasedGame)

                console.log(action.payload);
                 const allGames = Object.values(state.purchasedGame)
                
                const hasGame = allGames.some(game => game.id === action.payload.id)

                    if(hasGame){
                      //  console.log(state.purchasedGame[action.payload.id].status);
                        
                       state.purchasedGame[action.payload.id].status = true
                    } else{
                                                          state.value -= action.payload.price 
                                   state.purchasedGame[action.payload.id] = {...action.payload}
                      state.purchasedGame[action.payload.id].status = true


                    }
                console.log(hasGame);
                
               // state.status = hasGame
                
           // localStorage.setItem("count" , state.value)

            }

        } , 
        "increaseGems":(state , action) => {
      
            
            state.gems += action.payload
        },


    } ,

                    extraReducers: (builder) => {
            
            builder
            .addCase(buyGame , (state, action) => {
            console.log("BUILDER IS WORKING");

                console.log(state);
                
                state.gems += 100

            })

            .addCase(
                getReward.fulfilled,
                (state , action) => {
                state.gems += action.payload  
                }
            )


        }

})


export const {increment , decrement , buyGame, increaseGems} = balanceSlice.actions

export default balanceSlice.reducer
