import { useContext, useState } from "react"
import { useParams } from "react-router-dom"
import { JobContext } from "../context/JobCardContext"
import ApplyModal from "../components/ApplyModal"
import PostedDate from "../components/PostedDate"

const JobDescription = () => {
  const {id} = useParams()

  const [JobCardData,,jobCardId,setJobCardId] = useContext(JobContext);
  const [showApply,setShowApply] = useState(false);
  const Data = JobCardData.find((elem) => 
            elem.id === Number(id)
  )
  const isSaved = jobCardId.includes(Data.id);

  const saveJob = () => {
    if(isSaved){
      return;
    }

    const copy = [...jobCardId,Data.id];
    setJobCardId(copy);
    localStorage.setItem('savedCard',JSON.stringify(copy))
  }
  
  return (
    <div key={Data.id} className="mx-[20%]">
        <div className="bg-white h-33 w-170 mt-2 ml-20 rounded-2xl flex gap-8">
              <div className=" h-30 w-30 rounded-full ml-3 mt-1 overflow-hidden flex justify-center items-center">
                 <img className="object-contain" src={Data.brandLogo} alt="" />
              </div>
              <div className="mt-4">
                <h1 className="font-medium text-gray-700 text-xl">{Data.companyName}</h1>
                <h1 className="font-bold text-2xl">{Data.jobTitle}</h1>
                <div className="flex gap-5 text-[14px] text-gray-600 mt-1">
                  <h1>{Data.location}</h1>
                  <h1>{Data.tag1}</h1>
                  <h1>{Data.tag2}</h1>
                  </div>
                <div className="flex gap-5 text-[14px] text-gray-600 mt-1">
                  <h1><PostedDate posted = {Data.datePosted}/></h1>
                  <h1>{Data.salary}</h1>
                </div>
              </div>
              
        </div>
        
        <div className="flex gap-1">
          <div className="bg-white mt-1 ml-20 w-120 h-129 rounded-2xl pt-3 pl-5">
            <div>
              <h1 className="font-medium text-xl">Job Description</h1>
              <h1 className="text-[14px] w-115 font-medium text-gray-600 ">{Data.jobDescription}</h1>
            </div>
            <div>
              <h1 className="font-medium text-xl mt-2">Responsibilities</h1>
              {
                Data.responsibilities.map((elem) => {
                  return <h1 className="text-[14px] w-150 font-medium text-gray-600">{elem}</h1>
                })
              }
            </div>
            <div>
              <h1 className="font-medium text-xl mt-2">Requirements</h1>
              {
                Data.requirements.map((elem) => {
                  return <h1 className="text-[14px] w-150 font-medium text-gray-600">{elem}</h1>
                })
              }
            </div>
            <div>
              <h1 className="font-medium text-xl mt-2">Required Skills</h1>
              <div className="flex gap-8 mt-2">
              { 
                Data.skills.map((elem) => {
                  return <h1 key={elem.id} className="text-[14px] font-medium text-gray-600 bg-blue-200 px-2 py-1 rounded-3xl">{elem}</h1>
                })
              }
              </div>
                <div>
              <h1 className="font-medium text-xl mt-2">Benefits</h1>
              {
                Data.benefits.map((elem) => {
                  return <h1 className="text-[14px] w-150 font-medium text-gray-600">{elem}</h1>
                })
              }
                </div>
            </div>

          </div>

          <div className="w-50 rounded-2xl mt-1 h-129 bg-white px-4 pt-4">
             <h1 className="font-bold text-[18px]">Job Summary</h1>

             <div className="ml-4 mt-2">
              <h1 className="font-medium text-gray-500">Company</h1>
              <h1 className="font-bold">{Data.companyName}</h1>
             </div>
             <div className="ml-4 mt-2">
              <h1 className="font-medium text-gray-500">Salary</h1>
              <h1 className="font-bold">{Data.salary}</h1>
             </div>
             <div className="ml-4 mt-2">
              <h1 className="font-medium text-gray-500">Location</h1>
              <h1 className="font-bold">{Data.location}</h1>
             </div>
             <div className="ml-4 mt-2">
              <h1 className="font-medium text-gray-500">Job Type</h1>
              <h1 className="font-bold">{Data.tag2}</h1>
             </div>
             <div className="ml-4 mt-2">
              <h1 className="font-medium text-gray-500">Work Mode</h1>
              <h1 className="font-bold">{Data.tag1}</h1>
             </div>
             <div className="ml-4 mt-2">
              <h1 className="font-medium text-gray-500">Deadline</h1>
              <h1 className="font-bold">{Data.applicationDeadline}</h1>
             </div>

             <button onClick={() => setShowApply(true)} className="bg-blue-600 text-white px-10 py-2 rounded-xl mt-4 font-medium cursor-pointer transition-transform duration-900 ease-in-out hover:scale-110 ">Apply Now</button>
             <button onClick={saveJob} className={`border-blue-800 border px-12 py-2 rounded-xl mt-2 font-medium cursor-pointer transition-transform duration-900 ease-in-out hover:scale-110 ${isSaved ? "bg-blue-800 text-white" : ""}`}>{isSaved ? "Saved" : "Save Job"}</button>
          </div>
        </div>
        {showApply && <ApplyModal job = {Data} onClose = {() => setShowApply(false)}/>}
    </div>
  )
}

export default JobDescription
