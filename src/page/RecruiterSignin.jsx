import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'remixicon/fonts/remixicon.css';

const RecruiterSignin = () => {
  const [formData,setFormData] = useState({ name : "",
    email : "",
    company : "",
    jobTitle : "",
    password : "",
    confirmPassword : ""
  })
  const [recruiterData,setRecruiterData] = useState(() => {
    return JSON.parse(localStorage.getItem('recruiterData') || '[]')
  });    
  
  const navigate = useNavigate();
  
  function formSubmit(e){
    e.preventDefault();
    
    if(formData.password !== formData.confirmPassword){
         alert('Passwords do not match!');
         return ;
        }
    const copyData = [...recruiterData];
         copyData.push(formData);
         setRecruiterData(copyData);
        

    localStorage.setItem('recruiterData',JSON.stringify(copyData));
         
    setFormData({...formData,name : '',email : '',company : '',jobTitle : '',password : '',confirmPassword : ''});
    navigate('/recruiterPage')
  }
  return (
    <div className="div3">
         <div className="bg-blue-600 h-165 w-110 rounded-l-xl overflow-hidden">
           <img className="object-cover h-full w-full" src="https://i.pinimg.com/736x/fe/00/4b/fe004b043b56fe0568270bbcf2c67bd2.jpg" alt="" />
           
           <div className="absolute  top-15 left-80">
            
             <h1 className="text-7xl pl-8 pt-2 font-medium transition-transform duration-800 ease-in-out hover:scale-110">Hire,</h1>
             <h1 className="text-8xl pl-30 pt-5 font-bold text-purple-700 transition-transform duration-900 ease-in-out hover:scale-110">Right</h1>
             <h1 className="text-7xl pl-10 pt-5 font-medium transition-transform duration-800 ease-in-out hover:scale-110">Talent</h1>

            <div className="mt-50 leading-9 pl-9 text-[17px]" >
             <h1> <i className="ri-check-line text-blue-500 "></i>  Discover skilled candidates</h1>
             <h1><i className="ri-check-line text-blue-500"></i> Post jobs with ease</h1>
             <h1><i className="ri-check-line text-blue-500"></i> Grow your team faster</h1>
            </div>
           </div>

         </div>
         <div  className=" rounded-r-xl overflow-hidden h-165 w-120 bg-gray-300 pl-10">
              <h1 className="text-center text-3xl font-bold pt-3 text-emerald-950">Create Recruiter Account</h1>
              <form onSubmit={(e => {
                               formSubmit(e)
                             })}  className="flex flex-col gap-5 pt-4">
                   <div className="flex flex-col gap-2">
                       <label className="text-xl font-medium" htmlFor="name">Recruiter Name</label>
                       <i className="ri-user-fill absolute pt-10 pl-1 text-gray-600"></i>
                       <input className="border rounded   py-0.5 px-6 w-90 bg-white" type="text" placeholder="Enter your name" required value={formData.name} onChange =
                         {(e) => {
                           setFormData({...formData,name :e.target.value})                 
                          }} />
                    </div>
          
                    <div className="flex flex-col gap-2">
                      <label className="text-xl font-medium"  htmlFor="email">Work Email</label>
                      <i className="ri-mail-fill absolute pt-10 pl-1 text-gray-600"></i>
                     <input className="border rounded   py-0.5 px-6 w-90 bg-white"  type="email" placeholder="you@example.com" required value={formData.email} onChange =
                           {(e) => {
                              setFormData({...formData,email :e.target.value})                 
                           }}/>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xl font-medium"  htmlFor="text">Company Name</label>
                      <i className="ri-bar-chart-2-fill absolute pt-10 pl-1 text-gray-600"></i>
                      <input className="border rounded   py-0.5 px-6 w-90 bg-white"  type="text" placeholder="Enter your company name" required value={formData.company} onChange =
                            {(e) => {
                                 setFormData({...formData,company :e.target.value})                 
                             }}/>
                    </div>

                    <div className="flex flex-col gap-2" >
                       <label className="text-xl font-medium" htmlFor="text">Job Title</label>
                       <i className="ri-briefcase-fill
                       absolute pt-10 pl-1 text-gray-600"></i>
                       <input  className="border rounded   py-0.5 px-6 w-90 bg-white" type="text" placeholder="eg. HR Manager,Talent Acquisition" required value={formData.jobTitle} onChange =
                           {(e) => {
                                setFormData({...formData,jobTitle :e.target.value})                 
                           }}/>
                    </div>

                    <div className="flex flex-col gap-2">
                       <label className="text-xl font-medium"  htmlFor="password">Password</label>
                       <i className="ri-lock-fill pt-10 pl-1 text-gray-600 absolute"></i>
                       <input  className="border rounded   py-0.5 px-6 w-90 bg-white" type="password" placeholder="******" required  value={formData.password} onChange =
                                {(e) => {
                                  setFormData({...formData,password :e.target.value})              
                                }}/>
                    </div>

                    <div className="flex flex-col gap-2" >
                        <label className="text-xl font-medium" htmlFor="confirmPassword">Confirm Password</label>
                         <i className="ri-lock-fill pt-10 pl-1 text-gray-600 absolute "></i>
                        <input  className="border rounded   py-0.5 px-6 w-90 bg-white" type="password" placeholder="******" required  value={formData.confirmPassword} onChange =
                                 {(e) => {
                                   setFormData({...formData,confirmPassword :e.target.value})              
                                 }}/>
                    </div>

                     <button className="bg-teal-800 py-2 mt-4 w-90 items-center cursor-pointer text-white font-medium rounded-xl active:scale-95 text-[18px] "  type="submit">Sign up</button>
              </form>
         </div>
    </div>
  )
}

export default RecruiterSignin
