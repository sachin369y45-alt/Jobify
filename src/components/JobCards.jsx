import { useContext } from "react"
import Cards from "./Cards"
import { JobContext } from "../context/JobCardContext"


const JobCards = () => {
  const [JobCardData] = useContext(JobContext)
  console.log(JobCardData)
  return (
    <div className=" h-166 px-14 pt-4 overflow-hidden">
         <h1 className="text-2xl font-medium">Finding Jobs</h1>
         <div className="flex flex-wrap gap-12 pt-6 overflow-y-scroll [scrollbar-none] [&::-webkit-scrollbar]:hidden h-153">
          {
            JobCardData.map(function(elem,idx){
              
                return <div key = {idx}>
                  <Cards brandLogo = {elem.brandLogo} companyName = {elem.companyName} datePosted = {elem.datePosted} jobTitle = {elem.jobTitle} tag1 = {elem.tag1} tag2 = {elem.tag2} salary = {elem.salary} location = {elem.location} id = {elem.id}/>

                </div>
             })
          }
         </div>
     
    </div>
  )
}

export default JobCards
