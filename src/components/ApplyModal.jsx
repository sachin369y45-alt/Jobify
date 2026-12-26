import { useContext, useState } from "react";
import { JobContext } from "../context/JobCardContext";
import 'remixicon/fonts/remixicon.css';

const ApplyModal = (props) => {
  const [,, , ,applications,setApplications] = useContext(JobContext);
  const [formData,setFormData] = useState(() => {
    const seekers = JSON.parse(localStorage.getItem('jobseekerData') || '[]');
    const lastSeeker = seekers[seekers.length - 1];
    return {
      applicantName : lastSeeker?.name || "",
      email : lastSeeker?.email || "",
      mobile : lastSeeker?.mobile || ""
    };
  });

  function formSubmit(e){
    e.preventDefault();

    if(!/^\d{10}$/.test(formData.mobile)){
      alert('Number should be of 10 digit');
      return;
    }

    if(!/^\S+@\S+\.\S+$/.test(formData.email)){
      alert('Please enter a valid email address');
      return;
    }

    const alreadyApplied = applications.some((application) =>
      application.jobId === props.job.id &&
      application.email.toLowerCase() === formData.email.toLowerCase()
    );
    if(alreadyApplied){
      alert('You have already applied to this job');
      props.onClose();
      return;
    }

    const newApplication = {
      id : Date.now(),
      jobId : props.job.id,
      applicantName : formData.applicantName,
      email : formData.email,
      mobile : formData.mobile,
      status : 'Pending',
      appliedAt : new Date().toISOString()
    };

    setApplications([...applications,newApplication]);
    props.onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/45 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-8 shadow-xl w-96 text-center">
        <h1 className="text-2xl font-bold text-blue-950">Apply for {props.job.jobTitle}</h1>
        <p className="text-gray-500 mt-1">{props.job.companyName}</p>

        <form onSubmit={(e) => {formSubmit(e)}} className="flex flex-col gap-4 pt-5 text-left">
          <div className="flex flex-col gap-2">
            <label className="text-lg font-medium" htmlFor="applicantName">Full Name</label>
            <input className="border rounded py-0.5 px-3 w-full bg-white" type="text" placeholder="Enter your name" required
              value={formData.applicantName} onChange =
              {(e) => {
                setFormData({...formData,applicantName :e.target.value})
              }}/>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-lg font-medium" htmlFor="email">Email Address</label>
            <input className="border rounded py-0.5 px-3 w-full bg-white" type="email" placeholder="you@example.com" required
              value={formData.email} onChange =
              {(e) => {
                setFormData({...formData,email :e.target.value})
              }}/>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-lg font-medium" htmlFor="mobile">Mobile</label>
            <input className="border rounded py-0.5 px-3 w-full bg-white" type="tel" placeholder="Enter your mobile number" required
              value={formData.mobile} onChange =
              {(e) => {
                setFormData({...formData,mobile :e.target.value})
              }}/>
          </div>

          <div className="flex gap-4 mt-2 justify-center">
            <button className="bg-blue-800 py-2 px-8 cursor-pointer text-white font-medium rounded-xl active:scale-95 text-[17px]" type="submit">Submit Application</button>
            <button className="border border-gray-400 py-2 px-8 cursor-pointer text-gray-700 font-medium rounded-xl active:scale-95 text-[17px]" type="button" onClick={() => props.onClose()}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ApplyModal
