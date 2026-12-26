import { useContext, useEffect } from "react"
import { JobContext } from "../context/JobCardContext"
import { useNavigate } from "react-router-dom"

const SavedJobs = () => {
  const navigate = useNavigate()
  const [JobCardData,,jobCardId,setJobCardId] = useContext(JobContext)
  const removeId = (id) => {
      setJobCardId(prev => prev.filter(item => item !== id))
  }
  useEffect(() => {
    localStorage.setItem('savedCard',JSON.stringify(jobCardId))
  },[jobCardId])
  return ( 
        <div className=" h-166 px-14 pt-4 overflow-hidden">
         <h1 className="text-2xl font-medium">Saved Jobs</h1>
         <div className="flex flex-wrap gap-12 pt-6 overflow-y-scroll [scrollbar-none] [&::-webkit-scrollbar]:hidden h-153">
          {
            jobCardId.map((id) => {
            
            const data = JobCardData.find((elem) => 
              elem.id === id
            )
            
                if(!data)
                  return null;

                  return <div key={data.id} className='h-70 w-60  bg-white rounded-2xl py-2 px-2'>
        <div className=' h-10 w-10 rounded-[50%] flex justify-between'>
            <img className=' object-cover ' src={data.brandLogo} alt="" />

            <i className="ri-bookmark-fill
             pl-37 py-1 text-2xl cursor-pointer" onClick={() => {
               removeId(data.id)
            }}></i>
        </div>

        <div className=' my-4 '>
            <h1 className='font-medium text-[18px]'>{data.companyName}</h1>
            <h3 className='text-[13px] text-gray-600'>{data.datePosted}</h3>
            <h1 className='text-xl font-medium pt-2'>{data.jobTitle}</h1>

            <div className='flex gap-3 py-3'>
                <h1 className='bg-gray-300 px-2  rounded py-1'>{data.tag1}</h1>
                <h1 className='bg-gray-300 px-2  rounded py-1'>{data.tag2}</h1>
            </div>

             <h1 className='border border-b-mist-100 mt-4'></h1>

             <div className='flex justify-between px-2'>
                <div>
                    <h1 className='font-medium text-xl'>{data.salary}</h1>
                    <p className='text-[12px] text-gray-500'>{data.location}</p>
                </div>
                
                <div className='bg-black text-white text-center mt-3 px-3 py-1 rounded font-bold transition-transform duration-600 ease-in-out hover:scale-110 cursor-pointer' onClick={() => navigate(`/jobSeekerPage/jobDetail/${data.id}`)}>
                    Apply 
                </div>
             </div>
            
        </div>
    </div>
                
              
            })
          }
         </div>
     
    </div>
  )
}

export default SavedJobs
