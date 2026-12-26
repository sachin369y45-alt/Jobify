import logo from '../images/logo.jpeg'
import 'remixicon/fonts/remixicon.css';

const Right = () => {
  return (
    <div className='h-full  w-[45%]'>
       <div className="h-full min-w-full bg-blue-950 pt-4 pl-2">
                  <div className="h-20 w-40 overflow-hidden  ">
                    <img className="object-center w-full h-full" src={logo} alt="" />
                  </div>

                   <div className="flex mt-6 ml-4 gap-4">
                    <h1 className="text-blue-300 text-2xl ">Welcome to </h1>
                    <h1 className="text-white text-3xl font-medium"> jobify</h1>
                   </div>

                  <div className="flex mt-5 mx-4  gap-7 items-center">
                   <h1 className="text-4xl font-medium text-white">Where</h1>
                   <h1 className="text-5xl font-bold transition-all duration-700 ease-in-out hover:scale-110 text-indigo-400">talent</h1>
                   <h1 className="text-4xl font-medium text-white">meets</h1>
                  </div>

                  <h1 className="pt-4 pl-6 pb-4 text-6xl font-bold text-indigo-400 transition-all duration-700 ease-in-out hover:scale-110 overflow-hidden">opportunity.</h1>
       
                 <div className="w-140 border-b-2 pb-7 border-b-blue-200 ml-7 mt-3">
                  <p className="text-gray-300 pl-5 pt-4 text-[17px]">Whether you are looking for your next career move or searching for the right people to grow your team, Jobify brings opportunities and talent together.</p>
                 </div>
                 
                 <div className='mt-15 flex h-40 gap-6 justify-between '>
                     <div className='text-white w-70 border-2 rounded-3xl ml-7 pt-3' >
                        <i className="ri-user-line pl-13 text-[17px] absolute pt-0.5"></i>
                        <h1 className='font-medium text-[18px] text-center'>For Job Seekers</h1>
                        <p className='text-gray-300 mt-4 px-4'>Discover exciting jobs,showcase your skills,and take the next step in your career.</p>
                     </div>
                     <div className='text-white w-70 border-2 rounded-3xl mr-10 pt-3'>
                        <i className="ri-team-line pl-14 text-[17px] absolute pt-0.5"></i>
                         <h1 className='font-medium text-[19px] text-center'>For Recruiters</h1>
                        <p className='text-gray-300 mt-4 px-4'>Find skilled candidates,post job openings,and build your dream team.</p>
                     </div>
                 </div>
        </div>
    </div>
  )
}

export default Right
