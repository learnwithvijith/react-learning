import useCounterStore from "../store/conterStore"

const Counter=()=>{
    const count = useCounterStore((state)=>state.count)
    const increment = useCounterStore((state)=>state.increment)
    const decrement = useCounterStore((state)=>state.decrement)
    return(
        <>
            <h2>Count : {count}</h2>

            <button onClick={increment}>increment</button>
              <button onClick={decrement}>decrement</button>
        </>
    )
}
export default Counter










