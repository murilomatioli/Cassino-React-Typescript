import bg from "../../assets/bg.jpg"
import { Roulette } from "./roulette"

export const Login = () => {
    return(        
        <div className="flex h-screen items-center" style={{ backgroundImage:  `url(${bg})`}}>
            <div className="bg-white shadow-lg rounded xl:w-1/2 mx-auto xl:h-[80%]">
                <h1 className="mx-auto mt-4 relative w-fit text-5xl font-bold tracking-widest after:mt-2 after:w-100% after:rounded after:block after:h-2 after:bg-amber-500">Cassino</h1>
            
                <Roulette />
            </div>
            
        </div>
    )
}