import { Routes, Route } from "react-router-dom";
import { Login } from "../pages/main/main";
export const Rotas = () => {
    return(
        <Routes>
            <Route path="/" element={<Login/>}></Route>
        </Routes>
    )

}