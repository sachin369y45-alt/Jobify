import { useContext, useState } from "react"
import { JobContext } from "../context/JobCardContext"
import PostedDate from "../components/PostedDate"
import 'remixicon/fonts/remixicon.css';

const Applicants = () => {
  const [JobCardData,,,,applications,setApplications] = useContext(JobContext)
  const [searchApplicant,setSearchApplicant] = useState('')
  const [selectedStatus,setSelectedStatus] = useState('All')
  const [selectedJob,setSelectedJob] = useState('All')

  const applicantRows = applications.map((application) => {
    const job = (JobCardData || []).find((job) => job.id === application.jobId)

    return {
      ...application,
      job
    }
  }).sort((a,b) => new Date(b.appliedAt) - new Date(a.appliedAt))

  const applicantStats = [
    {
      title : "Total Applicants",
      value : applicantRows.length
    },
    {
      title : "Pending",
      value : applicantRows.filter((application) => application.status === "Pending").length
    },
    {
      title : "Shortlisted",
      value : applicantRows.filter((application) => application.status === "Shortlisted").length
    },
    {
      title : "Accepted",
      value : applicantRows.filter((application) => application.status === "Accepted").length
    },
    {
      title : "Rejected",
      value : applicantRows.filter((application) => application.status === "Rejected").length
    }
  ]

  const jobOptions = [{ value : "All", label : "All Jobs" }]
  const addedJobIds = new Set()

  applicantRows.forEach((application) => {
    const jobId = String(application.jobId)

    if(!addedJobIds.has(jobId)){
      addedJobIds.add(jobId)
      jobOptions.push({
        value : jobId,
        label : application.job?.jobTitle || "Deleted Job"
      })
    }
  })

  const filteredApplicants = applicantRows.filter((application) => {
    const search = searchApplicant.toLowerCase()
    const matchesSearch =
      (application.applicantName || "").toLowerCase().includes(search) ||
      (application.email || "").toLowerCase().includes(search) ||
      (application.mobile || "").includes(search) ||
      (application.job?.jobTitle || "").toLowerCase().includes(search) ||
      (application.job?.companyName || "").toLowerCase().includes(search)
    const matchesStatus = selectedStatus === 'All' || application.status === selectedStatus
    const matchesJob = selectedJob === 'All' || String(application.jobId) === selectedJob

    return matchesSearch && matchesStatus && matchesJob
  })

  const statusFilters = ["All","Pending","Shortlisted","Accepted","Rejected"]

  const updateApplicationStatus = (applicationId,newStatus) => {
    setApplications(prevApplications => 
      prevApplications.map((application) => 
        application.id === applicationId
          ? {...application,status:newStatus}
          : application
      )
    )
  }

  const getStatusClass = (status) => {
    switch(status){
      case "Pending":
        return "bg-blue-100 text-blue-700"
      case "Shortlisted":
        return "bg-purple-100 text-purple-700"
      case "Accepted":
        return "bg-green-100 text-green-700"
      case "Rejected":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-600"
    }
  }

  return (
    <div className="flex-1 min-h-0 flex flex-col">
      <div className="h-[6%] shrink-0">
        <h1 className="px-4 py-3 font-medium text-[18px]">Applicants</h1>
      </div>

      <div className="flex-1 bg-blue-100 min-h-0 flex flex-col">
        <div className="flex justify-between px-9 mt-3 shrink-0">
          <div>
            <h1 className="text-2xl font-semibold">Applicants</h1>
            <p className="text-[14px] font-medium text-gray-500">Review candidates who applied to your job postings.</p>
          </div>

          <div className="flex items-center gap-2 bg-white h-10 px-3 rounded-2xl border border-gray-300 self-center w-80">
            <i className="ri-search-line text-gray-500"></i>
            <input className="w-full outline-none text-sm" type="text" placeholder="Search name, email, mobile, job or company" value={searchApplicant} onChange={(e) => setSearchApplicant(e.target.value)}/>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 px-9 mt-5 shrink-0">
          {
            applicantStats.map((stat) => {
              return <div key={stat.title} className="bg-white rounded-2xl px-4 py-3">
                <h1 className="text-2xl font-bold text-gray-800">{stat.value}</h1>
                <p className="text-sm text-gray-500">{stat.title}</p>
              </div>
            })
          }
        </div>

        <div className="bg-white mx-9 mt-5 mb-5 rounded-2xl flex-1 min-h-0 flex flex-col">
          <div className="flex flex-wrap items-center gap-3 px-6 py-4 border-b border-gray-200 shrink-0">
            <div className="flex flex-wrap gap-2">
              {
                statusFilters.map((status) => {
                  return <button key={status} onClick={() => setSelectedStatus(status)} className={`${selectedStatus === status ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"} px-3 py-1.5 rounded-xl text-sm font-medium cursor-pointer`}>{status}</button>
                })
              }
            </div>

            <select value={selectedJob} onChange={(e) => setSelectedJob(e.target.value)} className="ml-auto bg-gray-100 text-gray-700 px-3 py-2 rounded-xl text-sm font-medium outline-none cursor-pointer">
              {
                jobOptions.map((option) => {
                  return <option key={option.value} value={option.value}>{option.label}</option>
                })
              }
            </select>
          </div>

          <div className="grid grid-cols-[1fr_1.4fr_1.1fr_1fr_0.75fr_0.75fr_1.6fr] items-center gap-4 px-6 py-4 border-b border-gray-200 text-xs font-semibold uppercase text-gray-500 shrink-0">
            <h1>Candidate</h1>
            <h1>Contact</h1>
            <h1>Applied For</h1>
            <h1>Company</h1>
            <h1>Applied On</h1>
            <h1>Status</h1>
            <h1>Actions</h1>
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto [scrollbar-none] [&::-webkit-scrollbar]:hidden">
            {applicantRows.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <h1 className="text-xl font-semibold text-gray-700">No applications yet</h1>
                <p className="mt-2 text-sm text-gray-500">Applicants will appear here after job seekers submit applications.</p>
              </div>
            ) : filteredApplicants.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <h1 className="text-xl font-semibold text-gray-700">No matching applicants</h1>
                <p className="mt-2 text-sm text-gray-500">Try a different search term or status filter.</p>
              </div>
            ) : (
              filteredApplicants.map((application) => (
                <div key={application.id} className="grid grid-cols-[1fr_1.4fr_1.1fr_1fr_0.75fr_0.75fr_1.6fr] items-center gap-4 px-6 py-4 border-b border-gray-100 text-sm">
                  <h1 className="font-semibold text-gray-800">{application.applicantName}</h1>

                  <div>
                    <h1 className="text-gray-600">{application.email}</h1>
                    <h1 className="text-gray-500">{application.mobile}</h1>
                  </div>

                  <h1 className="font-medium text-gray-700">{application.job ? application.job.jobTitle : "Deleted Job"}</h1>
                  <h1 className="text-gray-600">{application.job ? application.job.companyName : "—"}</h1>
                  <h1 className="text-gray-600"><PostedDate posted={application.appliedAt}/></h1>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusClass(application.status)}`}>{application.status}</span>

                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={() => updateApplicationStatus(application.id,"Shortlisted")} className="bg-purple-100 text-purple-700 px-2 py-1 rounded-lg text-xs font-medium cursor-pointer hover:bg-purple-200">Shortlist</button>
                    <button type="button" onClick={() => updateApplicationStatus(application.id,"Accepted")} className="bg-green-100 text-green-700 px-2 py-1 rounded-lg text-xs font-medium cursor-pointer hover:bg-green-200">Accept</button>
                    <button type="button" onClick={() => updateApplicationStatus(application.id,"Rejected")} className="bg-red-100 text-red-700 px-2 py-1 rounded-lg text-xs font-medium cursor-pointer hover:bg-red-200">Reject</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Applicants
