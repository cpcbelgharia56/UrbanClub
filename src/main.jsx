import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './index.css'
import App from './App.jsx'
import Demo1 from './Demo1.jsx'
import Login from './Login.jsx'
import LoginUser from './LoginUser.jsx'
import Dashboard from './dashboard/Dashboard.jsx'
import Demo2 from './Demo2.jsx'
//import ProviderDashboard from './providerDashboard/Dashboard.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App></App>

   {/* <Dashboard></Dashboard> */}
   {/*<Dashboard></Dashboard>*/}
  </StrictMode>,
)
