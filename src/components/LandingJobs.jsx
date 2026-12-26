import { useContext } from "react"
import { Link } from "react-router-dom"
import { JobContext } from "../context/JobCardContext"
import Cards from "./Cards"

const LandingJobs = () => {
  const [JobCardData] = useContext(JobContext)

  const latestJobs = [...(JobCardData || [])]
    .sort((a, b) => new Date(b.datePosted) - new Date(a.datePosted))
    .slice(0, 6)

  return (
    <section className="bg-blue-100 px-6 md:px-14 py-14">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-blue-950">Explore Latest Opportunities</h1>
          <p className="text-gray-600 mt-2">Discover recent roles from companies hiring on Jobify.</p>
        </div>
        <Link
          to="/jobSeekerPage"
          className="self-start md:self-auto bg-blue-600 text-white px-6 py-2 rounded-xl font-medium transition-transform duration-300 ease-in-out hover:scale-105"
        >
          View All Jobs
        </Link>
      </div>

      {latestJobs.length === 0 ? (
        <div className="bg-white rounded-2xl px-6 py-16 text-center">
          <h2 className="text-xl font-semibold text-gray-700">No opportunities available yet</h2>
          <p className="text-sm text-gray-500 mt-2">Check back soon for new job postings.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {latestJobs.map((job) => (
            <Cards
              key={job.id}
              brandLogo={job.brandLogo}
              companyName={job.companyName}
              datePosted={job.datePosted}
              jobTitle={job.jobTitle}
              tag1={job.tag1}
              tag2={job.tag2}
              salary={job.salary}
              location={job.location}
              id={job.id}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default LandingJobs
