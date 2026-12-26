import { Link } from "react-router-dom"
import logo from "../images/logo.jpeg"
import "remixicon/fonts/remixicon.css"

const jobSeekerLinks = [
  { label: "Find Jobs", to: "/jobseeker" },
  { label: "Get Started", to: "/jobseeker" }
]

const recruiterLinks = [
  { label: "Hire Talent", to: "/recruiter" },
  { label: "Recruiter Dashboard", to: "/recruiterPage" }
]

const LandingFooter = () => {
  return (
    <footer className="bg-blue-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <img src={logo} alt="Jobify logo" className="h-10 w-10 rounded-lg object-cover" />
            <span className="text-2xl font-bold">Jobify</span>
          </div>
          <p className="mt-4 text-blue-200 leading-6">
            Jobify helps job seekers discover opportunities and helps recruiters find the right talent.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-lg">For Job Seekers</h2>
          <ul className="mt-4 space-y-3 text-blue-200">
            {jobSeekerLinks.map((link) => (
              <li key={link.to + link.label}>
                <Link to={link.to} className="hover:text-white transition-colors duration-300">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-lg">For Recruiters</h2>
          <ul className="mt-4 space-y-3 text-blue-200">
            {recruiterLinks.map((link) => (
              <li key={link.to + link.label}>
                <Link to={link.to} className="hover:text-white transition-colors duration-300">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-lg">Explore</h2>
          <ul className="mt-4 space-y-3 text-blue-200">
            <li>
              <Link to="/" className="hover:text-white transition-colors duration-300">Home</Link>
            </li>
            <li>
              <Link to="/jobseeker" className="hover:text-white transition-colors duration-300">Find Jobs</Link>
            </li>
            <li>
              <Link to="/recruiter" className="hover:text-white transition-colors duration-300">Hire Talent</Link>
            </li>
            <li>
              <Link to="/jobseeker" className="hover:text-white transition-colors duration-300">Get Started</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-blue-200">
          <p>© {new Date().getFullYear()} Jobify. All rights reserved.</p>
          <p>Find work. Hire talent. Grow together.</p>
        </div>
      </div>
    </footer>
  )
}

export default LandingFooter
