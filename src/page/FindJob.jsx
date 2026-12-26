import { useContext, useState } from 'react'
import Cards from '../components/Cards'
import { JobContext } from '../context/JobCardContext'

const FindJob = () => {
  const [name,setName] = useState('')
  const [Jobtitle,setJobTitle] = useState('')
  const [JobType,setJobType] = useState('')
  const [WorkMode,setWorkMode] = useState('')
  const [Location,setLocation] = useState('')
  const [JobCardData] = useContext(JobContext)
  const filterJob = JobCardData.filter(job => 
                    job.companyName.toLowerCase().includes(name.toLowerCase())&&
                    job.jobTitle.toLowerCase().includes(Jobtitle.toLowerCase())&&
                    job.tag2.toLowerCase().includes(JobType.toLowerCase())&&
                    job.tag1.toLowerCase().includes(WorkMode.toLowerCase())
                    && job.location.toLowerCase().includes(Location.toLowerCase())
                  )
      
  return (
    <div className='flex '>
      <div className='h-162 px-3 bg-white my-2 ml-2 rounded-xl' >
       <h1 className='px-6 pt-5 text-2xl font-medium'>Filter</h1>
       <div className='flex flex-col px-6 pt-6'>
         <label className="text-xl font-medium" htmlFor="name">Company Name</label>
         <input className='border mt-3 w-60 px-2' type="text" placeholder='Enter Company Name' value={name}  onChange={(e) => {
          setName(e.target.value)
         }}/>
       </div>

       <div className='flex flex-col px-6 pt-6'>
         <label className="text-xl font-medium" htmlFor="name">Job Title</label>
         <input className='border mt-3 w-60 px-2 ' type="text" placeholder='Job Title' value={Jobtitle} onChange={(e) => {
          setJobTitle(e.target.value)
         }}/>
       </div>

       <div className='flex flex-col px-6 pt-6'>
         <label className="text-xl font-medium" htmlFor="name">Job Type</label>
         <input className='border mt-3 w-60 px-2' type="text" placeholder='Job Type' value={JobType} onChange={(e) => {
          setJobType(e.target.value)
         }}/>
        </div>

        <div className='flex flex-col px-6 pt-6'>
         <label className="text-xl font-medium" htmlFor="name">Work Mode</label>
         <input className='border mt-3 w-60 px-2' type="text" placeholder='Work Mode' value={WorkMode} onChange={(e) => {
          setWorkMode(e.target.value)
         }}/>
        </div>

        <div className='flex flex-col px-6 pt-6'>
         <label className="text-xl font-medium" htmlFor="name">Location</label>
         <input className='border mt-3 w-60 px-2' type="text" placeholder='Enter location' value={Location} onChange={(e) => {
          setLocation(e.target.value)
         }}/>
        </div>
        <button className='bg-black text-white mt-10 px-9 py-1 rounded-xl cursor-pointer mx-18 font-bold text-[18px] active:scale-95' onClick={() => {
          setName('')
          setJobTitle('')
          setJobType('')
          setWorkMode('')
        }}>Clear All</button>
      </div>
      
      <div>
        <div className='mx-5 mt-3 text-2xl font-medium'>Find your dream job here !</div>
       <div className='flex flex-wrap gap-12 pt-2 overflow-y-scroll [scrollbar-none] [&::-webkit-scrollbar]:hidden h-155 px-[3%] '>
        {filterJob.map((elem,idx) => {
          return <div key = {idx}>
                  <Cards brandLogo = {elem.brandLogo} companyName = {elem.companyName} datePosted = {elem.datePosted} jobTitle = {elem.jobTitle} tag1 = {elem.tag1} tag2 = {elem.tag2} salary = {elem.salary} location = {elem.location} id = {elem.id}/>
                 </div>
        })}
       </div>
      </div>
    </div>
  )
}

export default FindJob
