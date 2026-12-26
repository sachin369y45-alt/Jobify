import Fresher from "./Fresher"
import Recruiter from "./Recruiter"
import {Link} from 'react-router-dom'

const Left = () => {
  return (
  
    <div className="h-170 w-140 mt-7 ml-17 rounded-2xl flex flex-col pt-15 px-10 gap-5">
      <h1 className="text-5xl font-bold absolute top-12 left-180  ">Your next opportunity starts here</h1>
      
      
      <Fresher />
      <Recruiter />
      <div className="absolute bottom-10 flex gap-1 ml-10">
      <h3 className=" pl-30">Already have an account?</h3>
       <Link className="text-red-500 font-medium" to= "/userpage">Sign in</Link>
      </div>
    
    </div>
  )
}

export default Left
