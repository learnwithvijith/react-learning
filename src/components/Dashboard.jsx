import Profile from  './Profile'
import { useContext } from "react"
import { UserContext } from "../context/UserContext"

const Dashboard = ()=>{
      const {age,setAge} = useContext(UserContext)
    return(
        <>
        <h2>Dashboard : {age} </h2>
        <button onClick={()=>setAge(40)}>onClick</button>
        <Profile/>
        </>
    )
}

export default Dashboard