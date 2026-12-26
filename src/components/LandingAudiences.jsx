import { Link } from "react-router-dom"
import "remixicon/fonts/remixicon.css"

const audiences = [
  {
    title: "For Job Seekers",
    description: "Find opportunities that match your skills and take the next step in your career.",
    points: [
      "Find opportunities that match your skills",
      "Explore jobs and build your career"
    ],
    cta: "Find Jobs",
    to: "/jobseeker",
    icon: "ri-user-search-line"
  },
  {
    title: "For Recruiters",
    description: "Discover talented candidates and hire the people who will grow your team.",
    points: [
      "Discover talented candidates",
      "Post jobs and manage applicants"
    ],
    cta: "Hire Talent",
    to: "/recruiter",
    icon: "ri-team-line"
  }
]

const LandingAudiences = () => {
  return (
    <section className="bg-blue-50 px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-950">Built for both sides of hiring</h2>
          <p className="mt-3 text-gray-600">
            Whether you are looking for your next role or searching for great talent, Jobify has a path for you.
          </p>
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-8">
          {audiences.map((audience) => (
            <div
              key={audience.title}
              className="bg-white rounded-3xl border border-blue-100 shadow-sm p-8 flex flex-col h-full"
            >
              <div className="h-12 w-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <i className={`${audience.icon} text-2xl`}></i>
              </div>

              <h3 className="mt-5 text-2xl font-semibold text-blue-950">{audience.title}</h3>
              <p className="mt-2 text-gray-600">{audience.description}</p>

              <ul className="mt-6 space-y-3 text-gray-700">
                {audience.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <i className="ri-checkbox-circle-fill text-blue-600 mt-0.5"></i>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={audience.to}
                className="mt-8 inline-flex items-center justify-center bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors duration-300"
              >
                {audience.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LandingAudiences
