import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import JobCardContext from './context/JobCardContext.jsx'

createRoot(document.getElementById('root')).render(
   <BrowserRouter>
     <JobCardContext>
        <App />
     </JobCardContext>
   </BrowserRouter>
    
)
