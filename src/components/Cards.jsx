import { useContext } from "react";
import { JobContext } from "../context/JobCardContext";
import { useNavigate } from 'react-router-dom';
import 'remixicon/fonts/remixicon.css';
import PostedDate from "./PostedDate";

const Cards = (props) => {
     const [,,jobCardId,setJobCardId] = useContext(JobContext);
     const navigate = useNavigate();
  
    const toggleSavedJob = (id) => {
      const copy = jobCardId.includes(id)
        ? jobCardId.filter((jobId) => jobId !== id)
        : [...jobCardId,id];

      setJobCardId(copy);
      localStorage.setItem('savedCard',JSON.stringify(copy))
    }

  return (
    <div className='h-70 w-60  bg-white rounded-2xl py-2 px-2'>
        <div className=' h-10 w-10 rounded-[50%] flex justify-between'>
            <img className=' object-cover ' src={props.brandLogo} alt="" />

            <i    className={`ri-bookmark-${jobCardId.includes(props.id) ? 'fill' : 'line'}  cursor-pointer pl-37 py-1 text-2xl`} onClick={() => {
                toggleSavedJob(props.id)
            }}></i>
        </div>

        <div className=' my-4 '>
            <h1 className='font-medium text-[18px]'>{props.companyName}</h1>
            <h3 className='text-[13px] text-gray-600'><PostedDate posted = {props.datePosted}/></h3>
            <h1 className='text-xl font-medium pt-2'>{props.jobTitle}</h1>

            <div className='flex gap-3 py-3'>
                <h1 className='bg-gray-300 px-2  rounded py-1'>{props.tag1}</h1>
                <h1 className='bg-gray-300 px-2  rounded py-1'>{props.tag2}</h1>
            </div>

             <h1 className='border border-b-mist-100 mt-4'></h1>

             <div className='flex justify-between px-2'>
                <div>
                    <h1 className='font-medium text-xl'>{props.salary}</h1>
                    <p className='text-[12px] text-gray-500'>{props.location}</p>
                </div>
                
                <div className='bg-black text-white text-center mt-3 px-3 py-1 rounded font-bold transition-transform duration-600 ease-in-out hover:scale-110 cursor-pointer' onClick={() => navigate(`/jobSeekerPage/jobDetail/${props.id}`)}>
                    Apply 
                </div>
             </div>
            
        </div>
    </div>
  )
}

export default Cards
