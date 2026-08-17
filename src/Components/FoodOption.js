import { imageGridCards } from "../Utils/FoodData"
import Foodcard from "./FoodCard"

export default function FoodOption(){

    return (
        <>
          <div className="lg:max-w-7xl md:max-w-4xl sm:max-w-3xl px-3  container mx-auto 
           flex flex-wrap  mt-7  md:mt-20 gap-3 justify-center  lg:justify-start">
            {
                imageGridCards.map((foodData)=><Foodcard key={foodData.id} foodData={foodData}></Foodcard>)
            }
          </div>
        </>
    )
}

