import RestHeader from "./RestHeader"
import { Outlet } from "react-router"

export default function SecondaryHome(){

    return(
        <>
        <RestHeader></RestHeader>
        <Outlet></Outlet>  
        {/* ye outlet Restaurant ko render kar raha hai and baki sab ko bhi in App.js
        jis path me ham jayenge wo path outlet me aa jayega ex /city/delhi/:id */}
        </>
    )
}