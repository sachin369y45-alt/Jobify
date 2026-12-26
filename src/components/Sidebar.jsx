import { NavLink } from "react-router-dom";
import "remixicon/fonts/remixicon.css";

const navLinkClass = ({ isActive }) =>
  `transition-all duration-300 ease-in-out rounded-lg ${isActive ? "scale-[1.03] bg-blue-200 px-2 py-0 leading-9 -mx-2" : ""}`;

const Sidebar = () => {
  return (
    <div className="w-55 h-screen border-r border-r-gray-300">
      <h1 className="mx-9 pt-3 text-4xl font-bold text-blue-600">jobify</h1>
      <div className="  px-8 my-6 font-medium leading-10  flex flex-col">
        <NavLink to="/recruiterPage" end className={navLinkClass}>
          <i className="ri-home-line"></i> Dashboard
        </NavLink>

        <NavLink to="/recruiterPage/manageJob" className={navLinkClass}>
           <i className="ri-briefcase-line"></i> Manage Jobs
        </NavLink>

        <NavLink to="/recruiterPage/postJob" className={navLinkClass}><i className="ri-add-circle-line"></i> Post Jobs</NavLink>

        <NavLink to="/recruiterPage/applicant" className={navLinkClass}>
          <i className="ri-group-line"></i> Applicants
        </NavLink>
        
        <NavLink to="/recruiterPage/companyProfile" className={navLinkClass}>
          <i className="ri-account-circle-line"></i> Company Profile
        </NavLink>
        

        <div className="mt-90">
          <h1 className="cursor-pointer">
            <i className="ri-settings-3-line"></i> Setting
          </h1>
          <h1>
            <i className="ri-logout-box-line"></i> Logout
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
