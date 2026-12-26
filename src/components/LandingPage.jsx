import { useEffect } from "react"
import LandingNavbar from "./LandingNavbar"
import LandingHero from "./LandingHero"
import LandingAudiences from "./LandingAudiences"
import LandingFooter from "./LandingFooter"

const LandingPage = () => {
  useEffect(() => {
    document.documentElement.classList.add("landing-scrollbar-hidden")
    return () => {
      document.documentElement.classList.remove("landing-scrollbar-hidden")
    }
  }, [])

  return (
    <div className="min-h-screen bg-white flex flex-col overflow-x-hidden">
      <LandingNavbar />
      <main className="flex-1">
        <LandingHero />
        <LandingAudiences />
      </main>
      <LandingFooter />
    </div>
  )
}

export default LandingPage
