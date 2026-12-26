import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'remixicon/fonts/remixicon.css';

const JobSeekerSign = () => {
  const [formData,setFormData] = useState({ name : "",
    email : "",
    password : "",
    mobile : "",
    confirmPassword : ""
  })
  const [jobseekerData,setJobSeekerData] = useState(() => {
                                                 return JSON.parse(localStorage.getItem('jobseekerData') || '[]')
                                               });    
                                               
  const navigate = useNavigate();                                        
   function formSubmit(e){
    e.preventDefault();
    
    if(formData.mobile.length !== 10){
      alert('Number should be of 10 digit');
      return;
    }
    
    if(formData.password !== formData.confirmPassword){
      alert('Passwords do not match!');
      return ;
    }
    const copyData = [...jobseekerData];
         copyData.push(formData);
         setJobSeekerData(copyData);
        

    localStorage.setItem('jobseekerData',JSON.stringify(copyData));
         
    setFormData({...formData,name : '',email : '',password : '',mobile : '',confirmPassword : ''});
     navigate('/jobSeekerPage')
  }
 

        return (
    <div className="h-screen bg-white flex overflow-hidden">
        <div className="h-160 w-200  ">
          <img className="object-contain pl-6" src="https://i.pinimg.com/736x/12/f8/17/12f817fdb50c34fb38da033038762758.jpg" alt="" />
        </div>
      <div className="div2">
           <h1 className="text-center text-4xl font-bold pt-4 text-blue-950">Create Your Account</h1>
           <p className="text-center text-[15px] text-gray-600">Get, what you deserve</p>
        
        <form onSubmit={(e => {
            formSubmit(e)
                 })} className="flex flex-col gap-5 pt-6">
            <div className="flex flex-col gap-2">
                <label className="text-xl font-medium" htmlFor="name">Full Name</label>
                 <i className="ri-user-fill absolute pt-10 pl-1 text-gray-600"></i>
                 <input className="border rounded py-0.5 px-6 w-90 bg-white" type="text" placeholder="Enter your name" required value={formData.name} onChange =
                 {(e) => {
                   setFormData({...formData,name :e.target.value})                 
                 }}/>
            </div>
            
            <div className="flex flex-col gap-2">
                <label className="text-xl font-medium"  htmlFor="email">Email Address</label>
                <i className="ri-mail-fill absolute pt-10 pl-1 text-gray-600"></i>
                <input className="border rounded   py-0.5 px-6 w-90 bg-white"  type="email" placeholder="you@example.com" required
                value={formData.email} onChange =
                 {(e) => {
                   setFormData({...formData,email :e.target.value})                  
                 }} />
            </div>

            <div className="flex flex-col gap-2" >
                <label className="text-xl font-medium" htmlFor="mobile">Mobile</label>
                <i className="ri-phone-fill pt-10 pl-1 text-gray-600 absolute "></i>
                <input  className="border rounded   py-0.5 px-6 w-90 bg-white" type="tel" placeholder="Enter your mobile number" required
                value={formData.mobile} onChange =
                 {(e) => {
                   setFormData({...formData,mobile :e.target.value})                  
                 }}/>
            </div>

           <div className="flex flex-col gap-2">
                <label className="text-xl font-medium"  htmlFor="password">Password</label>
                <i className="ri-lock-fill pt-10 pl-1 text-gray-600 absolute"></i>
                <input  className="border rounded   py-0.5 px-6 w-90 bg-white" type="password" placeholder="******" required
                value={formData.password} onChange =
                 {(e) => {
                   setFormData({...formData,password :e.target.value})              
                 }}/>
           </div>

            <div className="flex flex-col gap-2" >
                <label className="text-xl font-medium" htmlFor="confirmPassword">Confirm Password</label>
                 <i className="ri-lock-fill pt-10 pl-1 text-gray-600 absolute "></i>
                <input  className="border rounded   py-0.5 px-6 w-90 bg-white" type="password" placeholder="******" required
                  value={formData.confirmPassword} onChange =
                 {(e) => {
                   setFormData({...formData,confirmPassword :e.target.value})              
                 }}/>
            </div>

             <button className="bg-blue-800 py-2 mt-5 w-90 items-center cursor-pointer text-white font-medium rounded-xl active:scale-95 text-[18px] " type="submit"  >Sign up</button>
        </form>
      </div>
    </div>
  )
}

export default JobSeekerSign
