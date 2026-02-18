import { useEffect, useState } from "react"
import diamond from "../../assets/diamond.png"
import cherry from "../../assets/cherry.png"
import coin from "../../assets/coin.png"
import { Route } from "react-router-dom"

const Slots = 3

interface Slot { //1 - cereja; 2 - diamante; 3 - moeda
    id: number;
    img: string;
}

export const Roulette = () => {
    const [rouletteArray, setRouletteArray] = useState<Slot[]>([]);
    
    useEffect(() => {
        const array = new Uint16Array(Slots)
        window.crypto.getRandomValues(array)    

    }, [])

    const Play = () => {
        setRouletteArray([])

        const array = new Uint16Array(Slots)
        window.crypto.getRandomValues(array)

        const finalArray = array.map((num) => {
            return num % 3
        })


        for(let i = 0; i < finalArray.length; i++){
            let slot: Slot
            switch(finalArray[i]){
                case 0:
                    slot = {
                        id: 1,
                        img: cherry
                    }
                    setRouletteArray(prev => [...prev, slot])
                    break;
                case 1:
                    slot = {
                        id: 2,
                        img: diamond
                    }
                    setRouletteArray(prev => [...prev, slot])
                    break;
                case 2:
                    slot = {
                        id: 3,
                        img: coin
                    }
                    setRouletteArray(prev => [...prev, slot])
                    break;
            }
        }
    }

    useEffect(() => {
        if(rouletteArray.length > 0)
            CheckWin(rouletteArray)
    }, [rouletteArray])

    const CheckWin = (Array: Slot[]) => {
        let aux = Array[0].id
        console.log(Array[0].id)
        for(let i = 1; i < Array.length;i++)
            if(Array[i].id != aux){
                return console.log("Perdeu!")
            }
        console.log("Venceu")
    }

    return(
        <>
        <div className="w-[80%] rounded shadow mt-10 h-1/3 items-center mx-auto text-center border-zinc-900 border-1 grid grid-cols-3 grid-rows-1">
            <div className="flex border-1 h-full border-zinc-900 items-center justify-center">
                { rouletteArray.length > 0
                    ? <div className="w-2/3 h-2/3 bg-contain" style={{ backgroundImage: `url(${rouletteArray[0].img})`}}></div> 
                    : <div className="w-2/3 h-2/3 bg-contain" style={{ backgroundImage: `url(${diamond})`}}></div>
                }
                
            </div>
            <div className="flex border-1 h-full border-zinc-900 items-center justify-center">
                { rouletteArray.length > 0
                    ? <div className="w-2/3 h-2/3 bg-contain" style={{ backgroundImage: `url(${rouletteArray[1].img})`}}></div> 
                    : <div className="w-2/3 h-2/3 bg-contain" style={{ backgroundImage: `url(${cherry})`}}></div>
                }
            </div>
            <div className="flex border-1 h-full border-zinc-900 items-center justify-center">
                { rouletteArray.length > 0
                    ? <div className="w-2/3 h-2/3 bg-contain" style={{ backgroundImage: `url(${rouletteArray[2].img})`}}></div> 
                    : <div className="w-2/3 h-2/3 bg-contain" style={{ backgroundImage: `url(${coin})`}}></div>
                }
            </div>
        </div>
        <button onClick={() => Play()} className="mt-10 block cursor-pointer after:bg-radial after:from-green-400 after:to-green-600 after:size-30 after:rounded-full after:mx-auto after:block bg-radial from-yellow-400 to-yellow-200 rounded-full size-34 mx-auto"></button>
        </>
    )

}