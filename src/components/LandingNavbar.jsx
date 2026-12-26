import { useState } from "react"
import { Link } from "react-router-dom"
import logo from "../images/logo.jpeg"
import "remixicon/fonts/remixicon.css"

const mobileLinks = [
  { label: "Find Jobs", to: "/jobseeker" },
  { label: "Hire Talent", to: "/recruiter" }
]

const LandingNavbar = () => {
  const [open, setOpen] = useState(false)
  const [audienceOpen, setAudienceOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-blue-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={() => {
            setOpen(false)
            setAudienceOpen(false)
          }}
        >
          <img src={logo} alt="Jobify logo" className="h-9 w-9 rounded-lg object-cover" />
          <span className="text-2xl font-bold text-blue-950">Jobify</span>
        </Link>

        <div className="hidden lg:flex items-center">
          <div className="relative flex items-center">
            <div
              className={`absolute right-full top-1/2 -translate-y-1/2 mr-4 flex gap-2 transition-all duration-500 ease-out ${
                audienceOpen
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-6 pointer-events-none"
              }`}
              aria-hidden={!audienceOpen}
            >
              <Link
                to="/jobseeker"
                onClick={() => setAudienceOpen(false)}
                className="whitespace-nowrap rounded-xl border border-blue-200 bg-white px-4 py-2 text-blue-950 font-medium hover:bg-blue-50 transition-colors duration-300"
              >
                Find Jobs
              </Link>
              <Link
                to="/recruiter"
                onClick={() => setAudienceOpen(false)}
                className="whitespace-nowrap rounded-xl border border-blue-200 bg-white px-4 py-2 text-blue-950 font-medium hover:bg-blue-50 transition-colors duration-300"
              >
                Hire Talent
              </Link>
            </div>

            <button
              type="button"
              aria-expanded={audienceOpen}
              aria-haspopup="true"
              onClick={() => setAudienceOpen((prev) => !prev)}
              className="relative z-10 bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition-colors duration-300"
            >
              Get Started
            </button>
          </div>
        </div>

        <button
          type="button"
          className="lg:hidden text-blue-950 p-2"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((prev) => !prev)}
        >
          <i className={open ? "ri-close-line text-2xl" : "ri-menu-line text-2xl"}></i>
        </button>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-blue-100 bg-white px-4 py-4 flex flex-col gap-3 font-medium text-blue-950">
          {mobileLinks.map((link) => (
            <Link
              key={link.to + link.label}
              to={link.to}
              className="py-2 hover:text-blue-600 transition-colors duration-300"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/jobseeker"
            className="bg-blue-600 text-white px-5 py-2 rounded-xl text-center hover:bg-blue-700 transition-colors duration-300"
            onClick={() => setOpen(false)}
          >
            Get Started
          </Link>
        </div>
      )}
    </header>
  )
}

export default LandingNavbar
