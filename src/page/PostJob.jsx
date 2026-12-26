import { useContext, useEffect, useState } from "react"
import { JobContext } from "../context/JobCardContext"
import FormSubmitted from "../components/FormSubmitted"


const PostJob = () => {
      
      const[JobCardData, setJobCardData] = useContext(JobContext)
      const [postJob,setPostJob] = useState({id: '',
                                               brandLogo: "",
                                               companyName: "",
                                               datePosted: new Date().toISOString(),
                                               jobTitle: "",
                                               tag1: "",
                                               tag2: "",
                                               salary: "",
                                               location: "",
                                               jobDescription: "",
                                               responsibilities: [],
                                              requirements: [],
                                              experience: "",
                                              qualifications: "",
                                              skills: [],
                                              benefits: [],
                                              applicants : 37,
                                              status : 'Active',
                                              applicationDeadline: ""
                                             })
      const [skill ,setSkill]  = useState('')
      const [requirement ,setRequirement]  = useState('')
      const [responsibility ,setResponsibility]  = useState('')
      const [benefit ,setBenefit]  = useState('')
      const[success,setSuccess] = useState(false)
  const add = (e) => {
        e.preventDefault()

        const copy1 = [...postJob.skills]  
        if(skill.length != 0){
             copy1.push(skill)
             setPostJob({...postJob,skills:copy1})
             setSkill('')
        }
               
        const copy2 = [...postJob.responsibilities]
        if(responsibility.length != 0){
          copy2.push(responsibility)
          setPostJob({...postJob,responsibilities: copy2})
          setResponsibility('')
        }

        const copy3 = [...postJob.benefits]
        if(benefit.length != 0){
          copy3.push(benefit)
          setPostJob({...postJob,benefits : copy3})
          setBenefit('')
        }
        const copy4 = [...postJob.requirements]
        if(requirement.length != 0){
          copy4.push(requirement)
          setPostJob({...postJob,requirements : copy4})
          setRequirement('')
        }
  }

  const remove = (e,idx,n) => {
     e.preventDefault()
     
     if(n === 1){
          let copy = [...postJob.skills]
            copy = copy.filter((skill,id) => id != idx )
            setPostJob({...postJob,skills:copy})

     }
     if(n === 3){
          let copy = [...postJob.requirements]
           copy = copy.filter((require,id) => id != idx )
           setPostJob({...postJob,requirements : copy})
     }
     if(n === 4){
          let copy = [...postJob.benefits]
           copy = copy.filter((benefit,id) => id != idx )
           setPostJob({...postJob,benefits : copy})
     }
     
  }
   
  
   const submit =(e) => {
      e.preventDefault();
      const copy = {...postJob,id : (JobCardData.length + 1) }
     //  const copy2 = [...jobCardId,copy]
     //  console.log(copy2)
      setJobCardData([...JobCardData,copy])
     //  localStorage.setItem('jobCardData',JSON.stringify(copy2))
      setPostJob({id: '',
                                               brandLogo: "",
                                               companyName: "",
                                               datePosted: new Date().toISOString(),
                                               jobTitle: "",
                                               tag1: "",
                                               tag2: "",
                                               salary: "",
                                               location: "",
                                               jobDescription: "",
                                               responsibilities: [],
                                              requirements: [],
                                              experience: "",
                                              qualifications: "",
                                              skills: [],
                                              benefits: [],
                                              applicants : 37,
                                              status : 'Active',
                                              applicationDeadline: ""
                        })
      setSuccess(true)                                       
     }
   useEffect(() => {
     //    console.log(jobCardId)
        localStorage.setItem('jobCardData',JSON.stringify(JobCardData))

   },[JobCardData])
     
  return (
   <div>  
      <div className="h-14 ">
       <h1 className="px-4 py-3 font-medium text-[18px] ">Post Job</h1>
    </div>
    <div className='border-t border-gray-400'>

      {success&&<FormSubmitted success= {success} setSuccess={setSuccess}/>}

       <h1 className='px-10 text-2xl mt-2 font-semibold'>Post a New Job</h1>
       <div className='overflow-y-auto h-160 [scrollbar-none] [&::-webkit-scrollbar]:hidden'>          
        <form onSubmit={(e) => {submit(e)}}>
             <div className='mx-10 border-2 h-90 mt-5 shadow-xl border-gray-300 rounded-xl'>
                  <div className='px-8 mt-4 flex justify-between'>
                    <div>
                      <h1 className='text-xl font-semibold'>Basic Information</h1>
                      <p className='text-gray-400 font-medium'>Establish the core identity of the position.</p>
                    </div>
                    <h1 className="text-green-400 font-semibold">Active</h1>
                  </div>
                    <div className='flex flex-wrap px-8 mt-4  gap-8'>
                        <div className='flex flex-col'>
                            <label className='text-sm font-semibold text-gray-700' htmlFor="text">COMPANY NAME</label>
                            <input className='mt-2 py-2 w-90 rounded-xl border-2 border-gray-300 shadow px-2 outline-none' type="text" placeholder='Enter Company Name' value={postJob.companyName} onChange={(e) => setPostJob({...postJob,companyName: e.target.value})} required />
                       </div>
                        <div className='flex flex-col'>
                            <label className='text-sm font-semibold text-gray-700' htmlFor="text">JOB TITLE</label>
                            <input className='mt-2 py-2 w-90 rounded-xl border-2 border-gray-300 shadow px-2 outline-none' type="text" placeholder='e.g. Senior Frontened Engineer' required value={postJob.jobTitle} onChange={(e) => setPostJob({...postJob,jobTitle: e.target.value})}/>
                       </div>
                       <div className='flex flex-col'>
                            <label className='text-sm font-semibold text-gray-700' htmlFor="text">SALARY</label>
                            <input className='mt-2 py-2 w-90 rounded-xl border-2 border-gray-300 shadow px-2 outline-none' type="text" placeholder='$ 60/hr' required value={postJob.salary} onChange={(e) => setPostJob({...postJob,salary: e.target.value})}/>
                       </div>
                       <div className='flex flex-col'>
                            <label className='text-sm font-semibold text-gray-700' htmlFor="text">LOCATION</label>
                            <input className='mt-2 py-2 w-90 rounded-xl border-2 border-gray-300 shadow px-2 outline-none' type="text" placeholder='jaipur,Rajasthan' required value={postJob.location} onChange={(e) => setPostJob({...postJob,location: e.target.value})}/>
                       </div>
                       <div className='flex flex-col'>
                            <label className='text-sm font-semibold text-gray-700' htmlFor="text">COMPANY LOGO</label>
                            <input className='mt-2 py-2 w-90 rounded-xl border-2 border-gray-300 shadow px-2 outline-none' type="url" placeholder='https://example.com' required value={postJob.brandLogo} onChange={(e) => setPostJob({...postJob,brandLogo: e.target.value})}/>
                       </div>
                       <div className='leading-13 mr-25'>
                            <h1 className='text-sm font-semibold text-gray-700' htmlFor="text">WORK MODE</h1>
                            <div className='flex gap-6'>
                                <label><input type="radio" name='workMode' value='Remote'  checked={postJob.tag1 === "Remote"} onChange={() => setPostJob({...postJob,tag1 : 'Remote'})}/> Remote</label>
                                <label><input type="radio" name='workMode' value='Hybrid'  checked={postJob.tag1 === "Hybrid"} onChange={() => setPostJob({...postJob,tag1 : 'Hybrid'})}/> Hybrid</label>
                                <label><input type="radio" name='workMode' value='On-site'  checked={postJob.tag1 === "On-site"} onChange={() => setPostJob({...postJob,tag1 : 'On-site'})}/> On-site</label>
                            </div>
                       </div>
                       <div className='leading-13 '>
                            <h1 className='text-sm font-semibold text-gray-700' htmlFor="text">JOB TYPE</h1>
                            <div className='flex gap-6'>
                                <label><input type="radio" name='jobType'  checked={postJob.tag2 === "Full Time"} onChange={() => setPostJob({...postJob,tag2 : 'Full Time'})} /> Full Time</label>
                                <label><input type="radio" name='jobType'  checked={postJob.tag2 === "Part Time"} onChange={() => setPostJob({...postJob,tag2 : 'Part Time'})} /> Part Time</label>
                                <label><input type="radio" name='jobType'  checked={postJob.tag2 === "Internship"} onChange={() => setPostJob({...postJob,tag2 : 'Internship'})} /> Internship</label>
                                <label><input type="radio" name='jobType'  checked={postJob.tag2 === "Contract"} onChange={() => setPostJob({...postJob,tag2 : 'Contract'})} /> Contract</label>
                                <label><input type="radio" name='jobType'  checked={postJob.tag2 === "Freelance"} onChange={() => setPostJob({...postJob,tag2 : 'Freelance'})} /> Freelance</label>
                            </div>
                       </div>
                       <div className='flex flex-col'>
                            <label className='text-sm font-semibold text-gray-700' htmlFor="text">DEADLINE</label>
                            <input className='mt-2 py-1 w-30 rounded-xl border-2 border-gray-300 shadow px-2 outline-none text-center' type="text" placeholder='2026-05-18' required value={postJob.applicationDeadline} onChange={(e) => setPostJob({...postJob,applicationDeadline: e.target.value})}/>
                       </div>
                       <div className='flex flex-col '>
                            <label className='text-sm font-semibold text-gray-700' htmlFor="text">EXPERIENCE</label>
                            <input className='mt-2 py-1 w-30 rounded-xl border-2 border-gray-300 shadow px-2 outline-none text-center' type="text" placeholder='1-2 Year' required value={postJob.experience} onChange={(e) => setPostJob({...postJob,experience: e.target.value})}/>
                       </div>

                    </div>

             </div>
             <div className='mx-10 border-2 h-24 mt-5 shadow-xl border-gray-300 rounded-xl px-4' >
                       <div className='flex flex-col gap-2 '>
                         <h1 className=' font-semibold text-gray-700 text-xl' >REQUIRED SKILLS</h1>
                         <div className='flex gap-4 items-center mt-1 h-10 '>
                              <input className='h-8 w-50 rounded-xl border-2 border-gray-300 shadow px-2 outline-none' type="text" placeholder='Add Skills' value={skill} onChange={(e) => setSkill(e.target.value)} required = {postJob.skills.length === 0}/>
                              <button className='bg-gray-600 text-white font-semibold px-2 h-8 flex items-center rounded-xl cursor-pointer active:scale-95' onClick={(e) => add(e)} >Add</button>
                              {
                                  postJob.skills.map((skill,idx) => {
                                        return <div key={idx}className="flex item-center gap-2">
                                                 <div className="flex bg-blue-400 h-8 items-center rounded-xl px-2 justify-center">
                                                   <h1 >{skill}</h1>
                                                   <i className="ri-close-line" onClick={(e) => remove(e,idx,1)}></i>
                                                </div>
                                               </div> 
                                   })
                              }
                         </div>
                       </div>
             </div>
             <div className='mx-10 border-2 h-24 mt-5 shadow-xl border-gray-300 rounded-xl px-4' >
                       <div className='flex flex-col gap-2 '>
                         <h1 className=' font-semibold text-gray-700 text-xl' >QUALIFICATION DETAILS</h1>
                         <div className='flex gap-4 items-center mt-1 h-10 '>
                              <input className='h-8 min-w-100 w-auto rounded-xl border-2 border-gray-300 shadow px-2 outline-none' type="text" placeholder="Bachelor's degree in Graphic Design or equivalent." value={postJob.qualifications} onChange={(e) => setPostJob({...postJob,qualifications:e.target.value})} />                         
                         </div>
                       </div>
             </div>
             <div className='mx-10 border-2 min-h-24 h-auto mt-5 shadow-xl border-gray-300 rounded-xl px-4' >
                       <div className='flex flex-col gap-2 '>
                         <h1 className=' font-semibold text-gray-700 text-xl' >RESPONSIBLITIES</h1>
                         <div className='flex gap-4 items-center mt-1 h-10 '>
                              <input className='h-8 w-100 rounded-xl border-2 border-gray-300 shadow px-2 outline-none' type="text" placeholder='Develop software applications.' value={responsibility} onChange={(e) => setResponsibility(e.target.value)} required = {postJob.responsibilities.length === 0}/>
                              <button className='bg-gray-600 text-white font-semibold px-2 h-8 flex items-center rounded-xl cursor-pointer active:scale-95 outline-none' onClick={(e) => add(e)} >Add</button>
                         </div>
                         <div >
                              {
                                   postJob.responsibilities.map((rbty,index) => 
                                        <div key= {index} className="flex h-8 items-center w-full justify-between px-4 my-2">
                                                   <h1 className="text-[18px] font-semibold text-gray-600">{rbty}</h1>
                                                   <button className="bg-blue-500 text-white font-semibold px-2 rounded-2xl cursor-pointer" onClick={(e) => remove(e,index,2)}>Remove</button>
                                                 </div>                                               
                                   )
                              }
                         </div>
                       </div>
             </div>
             <div className='mx-10 border-2 min-h-24 h-auto mt-5 shadow-xl border-gray-300 rounded-xl px-4' >
                       <div className='flex flex-col gap-2 '>
                         <h1 className=' font-semibold text-gray-700 text-xl' >REQUIREMENTS</h1>
                         <div className='flex gap-4 items-center mt-1 h-10 '>
                              <input className='h-8 w-100 rounded-xl border-2 border-gray-300 shadow px-2 outline-none' type="text" placeholder='Strong knowledge of programming.' value={requirement} onChange={(e) => setRequirement(e.target.value)} required = {postJob.requirements.length === 0}/>
                              <button className='bg-gray-600 text-white font-semibold px-2 h-8 flex items-center rounded-xl cursor-pointer active:scale-95 outline-none' onClick={(e) => add(e)} >Add</button>
                         </div>
                         <div >
                              {
                                   postJob.requirements.map((require,index) => 
                                        <div key= {index} className="flex h-8 items-center w-full justify-between px-4 my-2">
                                                   <h1 className="text-[18px] font-semibold text-gray-600">{require}</h1>
                                                   <button className="bg-blue-500 text-white font-semibold px-2 rounded-2xl cursor-pointer" onClick={(e) => remove(e,index,3)}>Remove</button>
                                                 </div>                                             
                                   )
                              }
                         </div>
                       </div>
             </div>
             <div className='mx-10 border-2 min-h-24 h-auto mt-5 shadow-xl border-gray-300 rounded-xl px-4' >
                       <div className='flex flex-col gap-2 '>
                         <h1 className=' font-semibold text-gray-700 text-xl' >BENEFITS</h1>
                         <div className='flex gap-4 items-center mt-1 h-10 '>
                              <input className='h-8 w-100 rounded-xl border-2 border-gray-300 shadow px-2 outline-none' type="text" placeholder='Health insurance' value={benefit} onChange={(e) => setBenefit(e.target.value)} required = {postJob.benefits.length === 0}/>
                              <button className='bg-gray-600 text-white font-semibold px-2 h-8 flex items-center rounded-xl cursor-pointer active:scale-95 outline-none' onClick={(e) => add(e)}>Add</button>
                         </div>
                         <div >
                              {
                                   postJob.benefits.map((pros,index) => 
                                        <div key= {index} className="flex h-8 items-center w-full justify-between px-4 my-2">
                                                   <h1 className="text-[18px] font-semibold text-gray-600">{pros}</h1>
                                                   <button className="bg-blue-500 text-white font-semibold px-2 rounded-2xl cursor-pointer" onClick={(e) => remove(e,index,4)}>Remove</button>
                                                 </div>
                                               
                                   )
                              }
                         </div>
                       </div>
             </div>
             <div className='mx-10 border-2 h-80 mt-5 shadow-xl border-gray-300 rounded-xl' >
               <div className='px-8 mt-4'>
                <h1 className='text-xl font-semibold'>Role Discription</h1>
                <p className='text-gray-400 font-medium'>Describe the mission and the impact this role will have</p>
               </div>
               
                    <textarea className='mx-8 px-3 mt-4 w-280 h-50 pt-2 outline-none border-2 shadow-2xl border-gray-300 rounded-2xl'
                         name="description"
                         placeholder="Write a detailed description of the job..."
                        required value={postJob.jobDescription} onChange={(e) => setPostJob({...postJob,jobDescription: e.target.value})}/>
               
             </div>
             <button type="submit" className='ml-[92%] bg-blue-600 text-white font-semibold text-[17px] py-1 px-2 cursor-pointer rounded-xl my-4 active:scale-90'>Submit</button>
        </form>
       </div>
      
    </div>
  </div>  
  )
}

export default PostJob


