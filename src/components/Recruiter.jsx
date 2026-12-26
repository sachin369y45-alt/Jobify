import { useNavigate } from "react-router-dom"

const Recruiter = () => {
  const navigate = useNavigate();
  return (
    <div className="h-55
    w-90 bg-blue-200 rounded-3xl  transition-all duration-700 ease-in-out hover:scale-110 overflow-hidden py-5 px-4 mx-25">
        <h1 className="text-2xl font-medium text-center">Find the Right Talent</h1>
      <p className="my-3  text-gray-600">Connect with skilled professional, post job openings, and build your dream team.</p>
      <button className="bg-green-700 py-3 px-4 rounded-xl active:scale-95 cursor-pointer my-3 mx-6 w-70 text-white font-medium pt-3 mt-6" onClick={() => navigate('/recruiter')}>Continue as Recruiter
      </button>
    </div>
  )
}

export default Recruiter
