import { useContext } from "react"
import { JobContext } from "../context/JobCardContext"

const Delete = (props) => {
  const[JobCardData,setJobCardData] = useContext(JobContext);
 
  const deletion = (e) => {
     e.preventDefault();
     const copy = JobCardData.filter((job) => job.id != props.id)

     setJobCardData(copy)
     localStorage.setItem('jobCardData',JSON.stringify(copy))
  }
  return (
    <div  className={`${props.dlt === false ? 'hidden':'fixed inset-0  z-50'}`}>
        <div className="h-60 w-120 bg-gray-500 mx-[40%] my-[20%] rounded-2xl text-center px-1">
            <h1 className="text-white pt-10 text-2xl font-semibold">Are you sure you want to delete this job listing?</h1>
            <div className="flex mt-11 justify-center gap-20">
                <button className="bg-black text-white px-4 py-1 rounded-xl text-xl cursor-pointer active:scale-95" onClick={(e) => {props.setDlt(false) ,deletion(e) }} >YES</button>
                <button className="bg-black text-white px-4 py-1 rounded-xl text-xl cursor-pointer active:scale-95" onClick={() => props.setDlt(false) }>NO</button>
            </div>
        </div>
    </div>
  )
}

export default Delete
