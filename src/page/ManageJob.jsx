import { Link } from "react-router-dom"
import RecuiterCard from "../components/RecuiterCard";
import { useContext, useState } from "react";
import { JobContext } from "../context/JobCardContext";
import AllJob from "../components/AllJob";

const ManageJob = () => {
  const[selectedButton,setSelectedButton] = useState('All jobs')
  const [searchJob,setSearchJob] = useState('')
  const[JobCardData] = useContext(JobContext)
  const jobs = JobCardData || []
  
  const manageJobStats = [
    {
      title: "Filled Jobs",
    value: jobs.filter((job) => job.status === "Filled").length,
    icon: "ri-star-line text-purple-600",
    description: "Positions marked as filled"
  },
  {
    title: "Active Jobs",
    value: jobs.filter((job) => job.status === "Active").length,
    icon: "ri-checkbox-circle-line  text-green-700",
    description: "Currently accepting applications"
  },
  {
    title: "Paused Jobs",
    value: jobs.filter((job) => job.status === "Paused").length,
    icon: "ri-pause-circle-line text-orange-400",
    description: "Temporarily paused listings"
  },
  {
    title: "Closed Jobs",
    value: jobs.filter((job) => job.status === "Closed").length,
    icon: "ri-lock-line text-red-600",
    description: "No longer accepting applications"
  }
];
   
  return (
   <div> 
     <div className="h-[6%] ">
       <h1 className="px-4 py-3 font-medium text-[18px] ">Manage Jobs</h1>
    </div>
    <div className="flex-1 bg-blue-100 h-[94%]">
       <div className="flex mt-4 justify-between px-4">
        <div>
          <h1 className="text-3xl font-semibold">Manage Jobs</h1>
          <h1 className="text-[14px]  font-medium text-gray-500">Manage and track all your job postings on one place</h1>
        </div>
        <Link to="/recruiterPage/postJob" className="self-center-safe bg-blue-600 text-white font-medium py-1 px-2 rounded-xl active:scale-90"><i className="ri-add-line"></i> Create Job</Link>
       </div>

        <div className='flex gap-10'>
         {manageJobStats.map((stats,index) => {
             return  <RecuiterCard key = {index} title = {stats.title} value = {stats.value} icon = {stats.icon} description = {stats.description} />
            })}
        </div>

        <div className="flex gap-10 mt-5 px-10 font-medium text-[17px]">
            <button onClick={() => setSelectedButton('All jobs')} className={`${selectedButton == 'All jobs'?"bg-white text-blue-600 px-2 rounded-2xl cursor-pointer":"bg-gray-500 px-2 rounded-2xl text-white cursor-pointer" } `}>All jobs</button>
            <button onClick={() => setSelectedButton('Active')} className={`${selectedButton == 'Active'?"bg-white text-blue-600 px-2 rounded-2xl cursor-pointer":"bg-gray-500 px-2 rounded-2xl text-white cursor-pointer" } `}>Active</button>
            <button onClick={() => setSelectedButton('Paused')} className={`${selectedButton == 'Paused'?"bg-white text-blue-600 px-2 rounded-2xl cursor-pointer":"bg-gray-500 px-2 rounded-2xl text-white cursor-pointer" } `}>Paused</button>
            <button onClick={() => setSelectedButton('Closed')} className={`${selectedButton == 'Closed'?"bg-white text-blue-600 px-2 rounded-2xl cursor-pointer":"bg-gray-500 px-2 rounded-2xl text-white cursor-pointer" } `}>Closed</button>
            <button onClick={() => setSelectedButton('Filled')} className={`${selectedButton == 'Filled'?"bg-white text-blue-600 px-2 rounded-2xl cursor-pointer":"bg-gray-500 px-2 rounded-2xl text-white cursor-pointer" } `}>Filled</button>
            <div className="bg-white w-94 h-10 absolute left-200 top-91 px-2 rounded-2xl border flex items-center gap-2">
                <i className="ri-search-line text-xl"></i>
                <input  className="w-80 outline-none"
                   type="text"
                  placeholder="Search by job title, company or location..."
                  value={searchJob}
                  onChange={(e) => setSearchJob(e.target.value)}
                    />
            </div>
        </div>
          
        <div className=" w-250 ">
         <div className="grid grid-cols-[1fr_1fr_1fr_1fr_1fr]                     
                items-center gap-4 px-10 pt-5 
                font-semibold uppercase">
            <h1>Job Title</h1>
            <h1>Type</h1>
            <h1>Applicants</h1>
            <h1>Posted</h1>
            <h1>Status</h1>
          </div>
          <div className="overflow-y-auto h-70  [scrollbar-none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ">
            {jobs.filter(job => {
              return (job.status == selectedButton||selectedButton == "All jobs")&&
              (job.jobTitle.toLowerCase().includes(searchJob.toLowerCase())||job.location.toLowerCase().includes(searchJob.toLowerCase())||
              job.companyName.toLowerCase().includes(searchJob.toLowerCase()))}).map((job,idx) => {
               return <AllJob  key= {idx} idx = {job.id} jobTitle = {job.jobTitle} Type ={job.tag2} applicants = {job.applicants} status = {job.status} posted ={job.datePosted} />
            })}

          </div>

        </div>
    </div>
  </div>  
  )
}

export default ManageJob
