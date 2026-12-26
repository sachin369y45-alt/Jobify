
const RecentJob = (props) => {
  return (
    <div className="grid grid-cols-[1fr_1fr_1fr_1fr_1fr] 
                items-center gap-4 px-2 py-3 
                 text-gray-500 text-xs 
                font-semibold uppercase">
       <h1>{props.jobTitle}</h1>
       <h1>{props.jobType}</h1>
       <h1>{props.applicants}</h1>
       <h1>{props.posted}</h1>
       <h1 className={`${props.status === "Active"? "text-green-500" :props.status == "Paused"?"text-orange-300":"text-red-500"}`}>{props.status}</h1>
    </div>
  )
}

export default RecentJob
