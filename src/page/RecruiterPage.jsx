import { Outlet } from "react-router-dom"
import Sidebar from "../components/Sidebar"
// import RecruiterDashboard from "./RecruiterDashboard"

const RecruiterPage = () => {
  return (
    <div className="h-screen flex overflow-hidden">
       <Sidebar />
       <div className="flex-1 h-screen flex flex-col">
        
         <Outlet/>
       </div>
    </div>
  )
}

export default RecruiterPage
