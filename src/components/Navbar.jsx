
import { useContext } from "react"
import { UserContext } from "../context/UserContext"


const Navbar = ()=>{
    console.log('Navbar')
    const {user} = useContext(UserContext)

    return(
        <>
        <h2>Navbar</h2>
        <h3>User : {user} </h3>
        </>
    )
}

export default Navbar