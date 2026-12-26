import { Link } from "react-router-dom"


const Navbar = () => {
  return (
    <div className="flex justify-between bg-white py-4 px-7 ">
        <h1 className="text-2xl font-bold">Jobify</h1>
        <div className="flex gap-15 font-medium underline cursor-pointer ">
             <Link to = "/jobSeekerPage" className="transition-transform duration-300 ease-in-out hover:scale-110">Home</Link>
            <Link to="/jobSeekerPage/findJob" className="transition-transform duration-300 ease-in-out hover:scale-110">Find Jobs</Link>
            <Link className="transition-transform duration-300 ease-in-out hover:scale-110" to="/jobSeekerPage/Savedjobs">Saved Jobs</Link>
            <h1 className="transition-transform duration-300 ease-in-out hover:scale-110">Profile</h1>
        </div>
    </div>
  )
}

export default Navbar
