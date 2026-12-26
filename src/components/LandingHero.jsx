import logo from "../images/logo.jpeg"
import "remixicon/fonts/remixicon.css"

const LandingHero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 text-white min-h-[calc(100vh-4rem)] flex items-center">
      <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl"></div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16 lg:py-20 text-center">
        <img
          src={logo}
          alt="Jobify logo"
          className="h-16 w-16 rounded-2xl object-cover mx-auto shadow-lg"
        />

        <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
          Where Careers Grow and Great Teams Begin.
        </h1>

        <p className="mt-5 text-lg text-blue-100 max-w-3xl mx-auto">
          Jobify is a two-sided hiring platform. Candidates explore roles that match their skills, while recruiters post jobs, reach talented people, and manage applicants in one place.
        </p>

        <div className="mt-8 grid sm:grid-cols-2 gap-6 text-left max-w-4xl mx-auto">
          <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur p-6">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-indigo-400/20 flex items-center justify-center">
                <i className="ri-user-search-line text-xl"></i>
              </div>
              <h2 className="text-xl font-semibold">For Job Seekers</h2>
            </div>
            <p className="mt-3 text-blue-100">
              Find opportunities that match your skills and take the next step in your career.
            </p>
          </div>

          <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur p-6">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-indigo-400/20 flex items-center justify-center">
                <i className="ri-team-line text-xl"></i>
              </div>
              <h2 className="text-xl font-semibold">For Recruiters</h2>
            </div>
            <p className="mt-3 text-blue-100">
              Discover talented candidates, post jobs, and manage applicants with ease.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LandingHero
