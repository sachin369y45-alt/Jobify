import { useContext } from "react"
import 'remixicon/fonts/remixicon.css';
import RecuiterCard from '../components/RecuiterCard';
import RecentJob from '../components/RecentJob';
import CandidateCard from '../components/CandidateCard';
import PostedDate from '../components/PostedDate';
import { Link } from 'react-router-dom';
import { JobContext } from "../context/JobCardContext";

const RecruiterDashboard = () => {
  const [JobCardData,,,,applications] = useContext(JobContext)
  const jobs = JobCardData || []
  const allApplications = applications || []

  const statsData = [
    {
      title: "Total Jobs Posted",
      value: jobs.length,
      icon: "ri-briefcase-line text-blue-700",
      description: "All job listings"
    },
    {
      title: "Total Applicants",
      value: allApplications.length,
      icon: "ri-group-line text-green-700",
      description: "Applications received"
    },
    {
      title: "Shortlisted Candidates",
      value: allApplications.filter((application) => application.status === "Shortlisted").length,
      icon: "ri-user-follow-line text-purple-600",
      description: "Candidates selected"
    },
    {
      title: "Active Jobs",
      value: jobs.filter((job) => job.status === "Active").length,
      icon: "ri-line-chart-line text-orange-600",
      description: "Currently accepting applications"
    }
  ];

  const recentApplicantRows = allApplications
    .map((application) => {
      return {
        ...application,
        job : jobs.find((job) => job.id === application.jobId)
      }
    })
    .sort((a,b) => new Date(b.appliedAt) - new Date(a.appliedAt))
    .slice(0,5)

  const recentJobRows = jobs
    .slice()
    .sort((a,b) => new Date(b.datePosted) - new Date(a.datePosted))
    .slice(0,5)
    .map((job) => {
      return {
        ...job,
        applicants : allApplications.filter((application) => application.jobId === job.id).length
      }
    })

  return (
  <div>  
     <div className="h-[6%] ">
       <h1 className="px-4 py-3 font-medium text-[18px] ">Dashboard</h1>
    </div>

   <div className='bg-blue-100 h-[94%]'>
      <div className="flex justify-between px-9  mt-3">
         <div>
           <h1 className="text-2xl font-bold">Welcome back, Sachin!</h1>
           <p className="text-[14px] text-gray-500 font-medium">Google Technologies <br />
              Here's an overview of your hiring activities today.</p>
         </div>
         <Link to="/recruiterPage/postJob" className='bg-blue-600 h-fit self-center px-4 py-1 rounded-xl cursor-pointer transition-transform duration-800 ease-in-out hover:scale-110 text-white font-medium'><i className="ri-add-line"></i> Create Job</Link>
      </div>
      <div className='flex gap-10'>
         {statsData.map((stats,index) => {
             return  <RecuiterCard key = {index} title = {stats.title} value = {stats.value} icon = {stats.icon} description = {stats.description} />
            })}
      </div>

      <div className='flex gap-4'>
        <div className='bg-white ml-9 mt-6 w-150 rounded-2xl'>
           <div className='flex justify-between px-2 py-3'>
             <h1 className='text-xl font-semibold'>Recent Job Listings</h1>
             <Link to="/recruiterPage/manageJob" className='mr-10 text-[14px] text-blue-500 cursor-pointer'>View All <i class="ri-arrow-right-long-line"></i></Link>
           </div>
          <div className="grid grid-cols-[1fr_1fr_1fr_1fr_1fr] 
                items-center gap-4 px-2 py-3 
                font-semibold uppercase">
            <h1>Job Title</h1>
            <h1>Job Type</h1>
            <h1>Applicants</h1>
            <h1>Posted</h1>
            <h1>Status</h1>
          </div>
          {recentJobRows.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-gray-500">No job postings yet.</div>
          ) : (
            recentJobRows.map((job,idx) => {
              return   <RecentJob key={job.id ?? idx} jobTitle = {job.jobTitle} jobType = {job.tag2} applicants = {job.applicants} posted = {<PostedDate posted={job.datePosted}/>} status = {job.status} />
            })
          )}
        </div>

            <div className='bg-white mt-6 w-150 rounded-2xl h-83'>
           <div className='flex justify-between px-2 py-3'>
             <h1 className='text-xl font-semibold'>Recent Applications</h1>
             <Link to="/recruiterPage/applicant" className='mr-10 text-[14px] text-blue-500 cursor-pointer'>View All <i className="ri-arrow-right-long-line"></i></Link>
           </div>
          <div className="grid grid-cols-[1fr_1fr_1fr_1fr]
                items-center gap-4 px-2 py-3 
                font-semibold uppercase">
            <h1>Candidate</h1>
            <h1>Applied For</h1>
            <h1>Applied On</h1>
            <h1>Status</h1>
          </div>
          {recentApplicantRows.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-gray-500">No applications yet.</div>
          ) : (
            recentApplicantRows.map((cand) => {
              return   <CandidateCard key={cand.id} candidate = {cand.applicantName} appliedFor = {cand.job ? cand.job.jobTitle : "Deleted Job"} appliedOn = {<PostedDate posted={cand.appliedAt}/>} status = {cand.status} />
            })
          )}
        </div>
      </div>

    </div>
  </div>  
  )
}

export default RecruiterDashboard
