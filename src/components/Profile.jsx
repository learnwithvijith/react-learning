
import { useContext } from "react"
import { UserContext } from "../context/UserContext"


const Profile = ()=>{
    const {user,setUser} = useContext(UserContext)
    return(
        <>
        <h2>Profile</h2>
        <button onClick={()=>setUser('Smith')}>Change User</button>
        </>
    )
}

export default Profile