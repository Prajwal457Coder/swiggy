import { useSelector } from "react-redux"

export default function Checkout(){
     
    const items = useSelector(state=>state.cartslice.items);

    return(
        <div>
          {
            items.map(value=> <div className="text-5xl">{value.name}</div>)
          }
        </div>
    )
}
// jab ham different route pe jate hai to state variable apne value ko loose kar
// dete hai