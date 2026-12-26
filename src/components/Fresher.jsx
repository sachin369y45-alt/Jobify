
import { useNavigate } from "react-router-dom"

const Fresher = () => {
 
  const navigate = useNavigate();
  return (
    <div className="h-55 w-90 bg-blue-200 rounded-3xl  transition-all duration-700 ease-in-out hover:scale-110 overflow-hidden py-5 px-4 mx-25 mt-20">
      <h1 className="text-2xl font-medium text-center ">Find Your Dream Job</h1>
      <p className="my-3 text-gray-600 mt-5">Discover opportunities that match your skills and take the next step in your carrer.</p>
      <button className="bg-black py-3 px-4 rounded-xl active:scale-95 cursor-pointer my-3 mx-6 w-70 text-white font-medium pt-3 mt-6"
      onClick={() => navigate('/jobseeker')}>Continue as Job Seeker </button>

    </div>
  )
}

export default Fresher
