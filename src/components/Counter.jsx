import { useDispatch, useSelector } from "react-redux"
import { decrement, increment } from "../features/counterSlice"

const Counter =()=>{

    const count = useSelector(
        state=>state.counter.value
    )
    const dispatch = useDispatch()


    return(
        <>
            <h2>Count Value  : {count} </h2>

            <button onClick={()=>dispatch(increment())}>Increment</button>
               <button onClick={()=>dispatch(decrement())}>Decrement</button>

        </>
    )
}

export default Counter