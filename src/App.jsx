import LandingPage from "./components/LandingPage"
import {Routes,Route} from 'react-router-dom'
import JobSeekerSign from "./page/JobSeekerSign"
import RecruiterSignin from "./page/RecruiterSignin"
import JobCards from "./components/JobCards"
import JobSeekerDashboard from "./page/JobSeekerDashboard"
import JobDescription from "./page/JobDescription"
import SavedJobs from "./page/SavedJobs"
import FindJob from "./page/FindJob"
import RecruiterPage from "./page/RecruiterPage"
import RecruiterDashboard from "./page/RecruiterDashboard"
import ManageJob from "./page/ManageJob"
import PostJob from "./page/PostJob"
import Applicants from "./page/Applicants"
import CompanyProfile from "./page/CompanyProfile"


const App = () => {
  return (
    <div className ='parent'>
       <Routes>
        <Route path="/" element = {<LandingPage/>}/>
        <Route path = "/recruiter" element = {<RecruiterSignin />}/>
        <Route path = "/jobseeker" element = {<JobSeekerSign />}></Route>
        
        <Route path="/jobSeekerPage" element ={<JobSeekerDashboard />}> 
           <Route index element={<JobCards/>}/>
           <Route path="/jobSeekerPage/jobDetail/:id" element= {<JobDescription/>}/>
           <Route path="/jobSeekerPage/Savedjobs" element = {<SavedJobs/>} />
           <Route path="/jobSeekerPage/findJob" element= {<FindJob />}/>
        </Route>
        <Route path="/recruiterPage" element = {<RecruiterPage />}>
               <Route index element= {<RecruiterDashboard/>}/>
               <Route path="/recruiterPage/manageJob" element= {<ManageJob/>}/>
               <Route path="/recruiterPage/postJob" element={<PostJob />}/>
               <Route path="/recruiterPage/applicant" element={<Applicants />}/>
               <Route path="/recruiterPage/companyProfile" element={<CompanyProfile/>}/>
        </Route>
        
       </Routes>
    </div>
  )
}

export default App
