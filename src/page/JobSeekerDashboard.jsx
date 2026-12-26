import { Outlet } from "react-router-dom"
import Navbar from "../components/Navbar"



const JobSeekerDashboard = () => {
  return (
    <div className="jobseeker">
       <Navbar />
       <Outlet/>     
    </div>
  )
}

export default JobSeekerDashboard

