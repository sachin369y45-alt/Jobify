import { createContext, useEffect, useState } from "react"

export const JobContext = createContext(); 
const JobCardContext = (props) => {
  //   const jobCardData = [ {
  //   id: 1,
  //   brandLogo: "https://logo.clearbit.com/google.com",
  //   companyName: "Google",
  //   datePosted: "2026-11-24T10:00:00.000Z",
  //   jobTitle: "UX Designer",
  //   tag1: "Remote",
  //   tag2: "Full Time",
  //   salary: "$45/hr",
  //   location: "London, England",

  //   jobDescription:
  //     "We are looking for a creative UX Designer to design user-friendly and engaging digital experiences for our products.",

  //   responsibilities: [
  //     "Create wireframes and prototypes.",
  //     "Design user-friendly interfaces.",
  //     "Conduct user research and usability testing.",
  //     "Collaborate with developers and product managers."
  //   ],

  //   requirements: [
  //     "Strong understanding of UI/UX principles.",
  //     "Experience with Figma or Adobe XD.",
  //     "Knowledge of user research methods.",
  //     "Good communication and problem-solving skills."
  //   ],

  //   experience: "1-3 years",
  //   qualifications: "Bachelor's degree in Design or a related field.",
  //   skills: ["Figma", "UI Design", "UX Research", "Prototyping"],

  //   benefits: [
  //     "Flexible working hours",
  //     "Health insurance",
  //     "Paid leaves",
  //     "Learning opportunities"
  //   ],
  //   applicants : 34,
  //   status : 'Active',

  //   applicationDeadline: "2026-12-15"
  // },

  // {
  //   id: 2,
  //   brandLogo: "https://logo.clearbit.com/microsoft.com",
  //   companyName: "Microsoft",
  //   datePosted: "2026-11-25T10:00:00.000Z",
  //   jobTitle: "Frontend Developer",
  //   tag1: "Hybrid",
  //   tag2: "Full Time",
  //   salary: "$50/hr",
  //   location: "New York, USA",

  //   jobDescription:
  //     "Microsoft is seeking a Frontend Developer to build responsive and high-performance web applications.",

  //   responsibilities: [
  //     "Develop responsive web interfaces.",
  //     "Write clean and reusable code.",
  //     "Work with backend developers.",
  //     "Improve application performance."
  //   ],

  //   requirements: [
  //     "Strong knowledge of JavaScript.",
  //     "Experience with React.js.",
  //     "Understanding of HTML and CSS.",
  //     "Knowledge of Git and GitHub."
  //   ],

  //   experience: "1-2 years",
  //   qualifications: "Bachelor's degree in Computer Science or equivalent.",
  //   skills: ["HTML", "CSS", "JavaScript", "React", "Git"],

  //   benefits: [
  //     "Medical insurance",
  //     "Paid vacation",
  //     "Flexible work environment",
  //     "Career development"
  //   ],
  //    applicants : 3,
  //   status : 'Active',

  //   applicationDeadline: "2026-12-20"
  // },

  // {
  //   id: 3,
  //   brandLogo: "https://logo.clearbit.com/amazon.com",
  //   companyName: "Amazon",
  //   datePosted: "2026-11-23T10:00:00.000Z",
  //   jobTitle: "Backend Developer",
  //   tag1: "On-site",
  //   tag2: "Full Time",
  //   salary: "$55/hr",
  //   location: "Seattle, USA",

  //   jobDescription:
  //     "Join our engineering team to develop scalable backend systems and reliable APIs.",

  //   responsibilities: [
  //     "Build and maintain REST APIs.",
  //     "Design and manage databases.",
  //     "Write efficient server-side code.",
  //     "Identify and fix technical issues."
  //   ],

  //   requirements: [
  //     "Knowledge of Node.js and Express.js.",
  //     "Understanding of databases.",
  //     "Knowledge of REST APIs.",
  //     "Problem-solving abilities."
  //   ],

  //   experience: "2-4 years",
  //   qualifications: "Bachelor's degree in Computer Science.",
  //   skills: ["Node.js", "Express.js", "MongoDB", "REST API"],

  //   benefits: [
  //     "Health insurance",
  //     "Performance bonuses",
  //     "Paid leaves",
  //     "Employee discounts"
  //   ],
  //    applicants : 4,
  //   status : 'Active',

  //   applicationDeadline: "2026-12-18"
  // },

  // {
  //   id: 4,
  //   brandLogo: "https://logo.clearbit.com/netflix.com",
  //   companyName: "Netflix",
  //   datePosted: "2026-11-21T10:00:00.000Z",
  //   jobTitle: "UI Designer",
  //   tag1: "Remote",
  //   tag2: "Contract",
  //   salary: "$40/hr",
  //   location: "California, USA",

  //   jobDescription:
  //     "We need a talented UI Designer to create visually appealing interfaces for our digital platforms.",

  //   responsibilities: [
  //     "Create high-quality UI designs.",
  //     "Develop design systems.",
  //     "Prepare interactive prototypes.",
  //     "Work with UX designers and developers."
  //   ],

  //   requirements: [
  //     "Strong visual design skills.",
  //     "Experience with Figma.",
  //     "Understanding of typography and colors.",
  //     "Knowledge of responsive design."
  //   ],

  //   experience: "1-3 years",
  //   qualifications: "Degree or certification in Graphic or UI Design.",
  //   skills: ["Figma", "UI Design", "Typography", "Design Systems"],

  //   benefits: [
  //     "Remote working",
  //     "Flexible schedule",
  //     "Paid holidays",
  //     "Professional development"
  //   ],
  //   applicants : 14,
  //   status : 'Active',

  //   applicationDeadline: "2026-12-25"
  // },

  // {
  //   id: 5,
  //   brandLogo: "https://logo.clearbit.com/adobe.com",
  //   companyName: "Adobe",
  //   datePosted: "2026-11-26T10:00:00.000Z",
  //   jobTitle: "Graphic Designer",
  //   tag1: "On-site",
  //   tag2: "Full Time",
  //   salary: "$35/hr",
  //   location: "Toronto, Canada",

  //   jobDescription:
  //     "Adobe is looking for a creative Graphic Designer to develop engaging visual content and branding materials.",

  //   responsibilities: [
  //     "Create digital graphics and illustrations.",
  //     "Design marketing materials.",
  //     "Maintain brand consistency.",
  //     "Collaborate with marketing teams."
  //   ],

  //   requirements: [
  //     "Knowledge of Adobe Creative Suite.",
  //     "Strong creativity and visual skills.",
  //     "Understanding of branding.",
  //     "A good design portfolio."
  //   ],

  //   experience: "1-2 years",
  //   qualifications: "Bachelor's degree in Graphic Design or equivalent.",
  //   skills: ["Photoshop", "Illustrator", "InDesign", "Branding"],

  //   benefits: [
  //     "Health coverage",
  //     "Paid leaves",
  //     "Creative work environment",
  //     "Training programs"
  //   ],
  //    applicants : 31,
  //   status : 'Active',

  //   applicationDeadline: "2026-12-12"
  // },

  // {
  //   id: 6,
  //   brandLogo: "https://logo.clearbit.com/spotify.com",
  //   companyName: "Spotify",
  //   datePosted: "2026-11-22T10:00:00.000Z",
  //   jobTitle: "Data Analyst",
  //   tag1: "Hybrid",
  //   tag2: "Full Time",
  //   salary: "$42/hr",
  //   location: "Stockholm, Sweden",

  //   jobDescription:
  //     "We are searching for a Data Analyst who can transform complex data into useful business insights.",

  //   responsibilities: [
  //     "Analyze business data.",
  //     "Create dashboards and reports.",
  //     "Identify trends and patterns.",
  //     "Work with different business teams."
  //   ],

  //   requirements: [
  //     "Knowledge of SQL.",
  //     "Understanding of statistics.",
  //     "Experience with Excel or Power BI.",
  //     "Strong analytical skills."
  //   ],

  //   experience: "1-3 years",
  //   qualifications: "Bachelor's degree in Mathematics, Statistics, or Computer Science.",
  //   skills: ["SQL", "Python", "Excel", "Power BI"],

  //   benefits: [
  //     "Flexible working hours",
  //     "Health insurance",
  //     "Paid parental leave",
  //     "Learning budget"
  //   ],
  //     applicants : 34,
  //   status : 'Active',

  //   applicationDeadline: "2026-12-22"
  // },

  // {
  //   id: 7,
  //   brandLogo: "https://logo.clearbit.com/tesla.com",
  //   companyName: "Tesla",
  //   datePosted: "2026-11-20T10:00:00.000Z",
  //   jobTitle: "Software Engineer",
  //   tag1: "On-site",
  //   tag2: "Full Time",
  //   salary: "$60/hr",
  //   location: "Austin, USA",

  //   jobDescription:
  //     "Tesla is looking for a Software Engineer to develop reliable and efficient software solutions.",

  //   responsibilities: [
  //     "Develop software applications.",
  //     "Write maintainable code.",
  //     "Debug and optimize applications.",
  //     "Participate in code reviews."
  //   ],

  //   requirements: [
  //     "Strong knowledge of programming.",
  //     "Understanding of data structures and algorithms.",
  //     "Knowledge of software development principles.",
  //     "Experience with Git."
  //   ],

  //   experience: "2-4 years",
  //   qualifications: "Bachelor's degree in Computer Science or Engineering.",
  //   skills: ["C++", "Python", "Java", "DSA", "Git"],

  //   benefits: [
  //     "Health insurance",
  //     "Performance bonuses",
  //     "Employee stock options",
  //     "Career growth"
  //   ],
  //    applicants : 37,
  //   status : 'Active',

  //   applicationDeadline: "2026-12-28"
  // },

  // {
  //   id: 8,
  //   brandLogo: "https://logo.clearbit.com/airbnb.com",
  //   companyName: "Airbnb",
  //   datePosted: "2026-11-24T10:00:00.000Z",
  //   jobTitle: "Product Designer",
  //   tag1: "Remote",
  //   tag2: "Full Time",
  //   salary: "$48/hr",
  //   location: "Berlin, Germany",

  //   jobDescription:
  //     "Join Airbnb as a Product Designer and help create simple, useful, and memorable digital experiences.",

  //   responsibilities: [
  //     "Design end-to-end product experiences.",
  //     "Create prototypes and wireframes.",
  //     "Work with product managers.",
  //     "Collect and apply user feedback."
  //   ],

  //   requirements: [
  //     "Experience in product design.",
  //     "Strong Figma skills.",
  //     "Understanding of UX principles.",
  //     "Ability to work collaboratively."
  //   ],

  //   experience: "2-3 years",
  //   qualifications: "Degree in Design or a related discipline.",
  //   skills: ["Figma", "Product Design", "UX Research", "Prototyping"],

  //   benefits: [
  //     "Remote work",
  //     "Travel credits",
  //     "Health insurance",
  //     "Paid vacation"
  //   ],
  //    applicants : 7,
  //   status : 'Active',

  //   applicationDeadline: "2026-12-19"
  // },

  // {
  //   id: 9,
  //   brandLogo: "https://logo.clearbit.com/ibm.com",
  //   companyName: "IBM",
  //   datePosted: "2026-11-19T10:00:00.000Z",
  //   jobTitle: "Cloud Engineer",
  //   tag1: "Hybrid",
  //   tag2: "Full Time",
  //   salary: "$52/hr",
  //   location: "London, England",

  //   jobDescription:
  //     "IBM is hiring a Cloud Engineer to design, deploy, and maintain scalable cloud infrastructure.",

  //   responsibilities: [
  //     "Manage cloud infrastructure.",
  //     "Deploy and monitor applications.",
  //     "Maintain cloud security.",
  //     "Troubleshoot infrastructure issues."
  //   ],

  //   requirements: [
  //     "Knowledge of cloud computing.",
  //     "Understanding of AWS or Azure.",
  //     "Knowledge of Linux.",
  //     "Experience with Docker is preferred."
  //   ],

  //   experience: "2-5 years",
  //   qualifications: "Bachelor's degree in Computer Science or IT.",
  //   skills: ["AWS", "Azure", "Docker", "Linux", "Networking"],

  //   benefits: [
  //     "Medical insurance",
  //     "Flexible working",
  //     "Paid leaves",
  //     "Professional certifications"
  //   ],
  //    applicants : 33,
  //   status : 'Active',

  //   applicationDeadline: "2026-12-30"
  // },

  // {
  //   id: 10,
  //   brandLogo: "https://logo.clearbit.com/uber.com",
  //   companyName: "Uber",
  //   datePosted: "2026-11-23T10:00:00.000Z",
  //   jobTitle: "Mobile App Developer",
  //   tag1: "Remote",
  //   tag2: "Part Time",
  //   salary: "$38/hr",
  //   location: "Jaipur, India",

  //   jobDescription:
  //     "Uber is looking for a Mobile App Developer to build and improve mobile applications for its users.",

  //   responsibilities: [
  //     "Develop mobile application features.",
  //     "Fix bugs and improve performance.",
  //     "Integrate APIs.",
  //     "Collaborate with the design team."
  //   ],

  //   requirements: [
  //     "Knowledge of React Native or Flutter.",
  //     "Understanding of JavaScript or Dart.",
  //     "Knowledge of REST APIs.",
  //     "Understanding of mobile UI design."
  //   ],

  //   experience: "Fresher - 2 years",
  //   qualifications: "Bachelor's degree in Computer Science or equivalent.",
  //   skills: ["React Native", "JavaScript", "Flutter", "API Integration"],

  //   benefits: [
  //     "Flexible working hours",
  //     "Remote work",
  //     "Learning opportunities",
  //     "Performance incentives"
  //   ],
  //    applicants : 27,
  //   status : 'Active',

  //   applicationDeadline: "2026-12-17"
  // }]
  const [JobCardData, setJobCardData] = useState(JSON.parse(localStorage.getItem('jobCardData')));
    const [jobCardId,setJobCardId] = useState(() => {
       return JSON.parse(localStorage.getItem('savedCard')) || [] });
    const [applications,setApplications] = useState(() => {
       return JSON.parse(localStorage.getItem('applications')) || [] });

    // localStorage.setItem('jobCardData',JSON.stringify(jobCardData));

    useEffect(() => {
       localStorage.setItem('applications',JSON.stringify(applications))
    },[applications])

  return (
    <div>
      <JobContext.Provider value = {[JobCardData,setJobCardData,jobCardId,setJobCardId,applications,setApplications]}>
        {props.children}
      </JobContext.Provider>
    </div>
  )
}

export default JobCardContext
