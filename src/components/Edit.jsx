import { useContext, useState } from "react"
import { JobContext } from "../context/JobCardContext"
import PostedDate from "./PostedDate"

const Edit = (props) => {
  const [JobCardData,setJobCardData] = useContext(JobContext)
  const [edit,setEdit] = useState({jobTitle :'',location:'',tag1:'',tag2:'',salary:'',skills : ['','','','',''] })
  
  const Data = JobCardData.find((elem) => 
            elem.id === (props.id)
  )
  const eddited = (e) => {
    
    e.preventDefault()
    const copy = JobCardData.map((elem) => {
             if(elem.id === props.id){
      
                return {...elem,jobTitle : edit.jobTitle,
                                tag1 : edit.tag1,
                                tag2 : edit.tag2,
                                salary : edit.salary,
                                location : edit.location,
                                skills : edit.skills}
             }
             return elem
    })
    setJobCardData(copy)
    localStorage.setItem('jobCardData',JSON.stringify(copy))
  }
  return (
    <div key={Data.id} className={`${props.comp === false ? 'hidden':'fixed inset-0 bg-black/45 backdrop-blur-sm z-50'}`}>
       
        <div  className="mx-[20%] mt-9">
          <form onSubmit={(e) => {
            eddited(e)
          }} action="">

        <div className="bg-white h-33 w-180 mt-2 ml-20 rounded-2xl flex gap-8">
              <div className=" h-30 w-30 rounded-full ml-3 mt-1 overflow-hidden flex justify-center items-center">
                 <img className="object-contain" src={Data.brandLogo} alt="" />
              </div>
              <div className="mt-4">
                <h1 className="font-medium text-gray-700 text-xl">{Data.companyName}</h1>
                <input className="font-bold text-2xl px-2 border" type="text" placeholder={Data.jobTitle} value={edit.jobTitle} onChange={(e) => {setEdit({...edit,jobTitle : e.target.value})}}/>
                <div className="flex gap-5 text-[14px] text-gray-600 mt-1">
                  <h1 className="text-[14px] ">{Data.location}</h1>
                  <h1 className="text-[14px]">{Data.tag1}</h1>
                  <h1 className="text-[14px]">{Data.tag2}</h1>
                  </div>
                <div className="flex gap-5 text-[14px] text-gray-600 mt-1">
                  <h1><PostedDate posted = {Data.datePosted}/></h1>
                   <h1 className="text-[14px]">{Data.salary}</h1>
                </div>
              </div>
              
        </div>
        
        <div className="flex gap-1">
          <div className="bg-white mt-1 ml-20 w-130 h-129 rounded-2xl pt-3 pl-5">
            <div>
              <h1 className="font-medium text-xl">Job Description</h1>
              <h1 className="text-[14px] w-115 font-medium text-gray-600 h-10 ">{Data.jobDescription}</h1>
            </div>
            <div>
              <h1 className="font-medium text-xl mt-2">Responsibilities</h1>
              {
                Data.responsibilities.map((elem,idx) => {
                  return  <h1 key= {idx} className="text-[14px] w-150 font-medium text-gray-600">{elem}</h1>
                })
              }
            </div>
            <div>
              <h1 className="font-medium text-xl mt-2">Requirements</h1>
              {
                Data.requirements.map((elem,idx) => {
                  return <h1 key= {idx} className="text-[14px] w-150 font-medium text-gray-600">{elem}</h1>
                })
              }
            </div>
            <div>
              <h1 className="font-medium text-xl mt-2">Required Skills</h1>
              <div className="flex gap-3 mt-2">
              { 
                Data.skills.map((elem,idx) => {
                  return <input type="text" placeholder={elem} key={idx} className="text-[13px] w-20 font-medium text-gray-600 bg-blue-200 text-center py-1 rounded-3xl border" value={edit.elem} onChange={(e) => {setEdit({...edit,skills : edit.skills.map((skill,i) => i === idx?e.target.value:skill)})}}/>
                })
              }
              </div>
                <div>
              <h1 className="font-medium text-xl mt-2">Benefits</h1>
              {
                Data.benefits.map((elem,idx) => {
                  return <h1 key= {idx} className="text-[14px] w-150 font-medium text-gray-600">{elem}</h1>
                })
              }
                </div>
            </div>

          </div>

          <div className="w-50 rounded-2xl mt-1 h-129 bg-white px-4 pt-5">
             <h1 className="font-bold text-[18px]">Job Summary</h1>

             <div className="ml-4 mt-4">
              <h1 className="font-medium text-gray-500">Company</h1>
              <h1 className="font-bold">{Data.companyName}</h1>
             </div>
             <div className="ml-4 mt-4">
              <h1 className="font-medium text-gray-500">Salary</h1>
              <input type="text" placeholder={Data.salary} className="text-[14px] w-14 px-1 border" value={edit.salary} onChange={(e) => {setEdit({...edit,salary : e.target.value})}}/>
             </div>
             <div className="ml-4 mt-4">
              <h1 className="font-medium text-gray-500">Location</h1>
              <input type="text" className="text-[14px] w-35 px-1 border" placeholder={Data.location} value={edit.location} onChange={(e) => {setEdit({...edit,location : e.target.value})}}/>
             </div>
             <div className="ml-4 mt-4">
              <h1 className="font-medium text-gray-500">Job Type</h1>
              <input type="text" className="text-[14px] w-20 px-1 border" placeholder={Data.tag2} value={edit.tag2} onChange={(e) => {setEdit({...edit,tag2 : e.target.value})}}/>
             </div>
             <div className="ml-4 mt-4">
              <h1 className="font-medium text-gray-500">Work Mode</h1>
              <input type="text" className="text-[14px] w-18 px-1 border" placeholder={Data.tag1} value={edit.tag1} onChange={(e) => {setEdit({...edit,tag1 : e.target.value})}}/>
             </div>
             <div className="ml-4 mt-4">
              <h1 className="font-medium text-gray-500">Deadline</h1>
              <h1 className="font-bold">{Data.applicationDeadline}</h1>
             </div>

             <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-xl mt-4 font-medium cursor-pointer active:scale-95">Apply Changes</button>
             <button onClick={() => {props.setComp(false) }} className="border-blue-800 border px-12 py-2 rounded-xl mt-2 font-medium cursor-pointer active:scale-90" >Closed</button>
          </div>
        </div>
          </form>
    </div>
    </div>
  )
}

export default Edit
