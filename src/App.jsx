import { useState } from 'react'
import {
    BrowserRouter as Router,
    Routes,
    Route,
} from "react-router-dom";

import Dashboard from './dashboard/Dashboard';
import ProviderDashboard from './providerDashboard/Dashboard';
import Service from './dashboard/Service';
import Help from './Help';
import Navbar from './dashboard/Navbar';
import Footer from './dashboard/Footer';
import Demo1 from './Demo1';
import About from './dashboard/About';
import SecondSearch from './dashboard/SecondSearch';
import Login from './Login';
import LoginUser from './LoginUser';
import Edit from './dashboard/Edit';
import Demo2 from './Demo2';
import DisplaySearchedServices from './dashboard/DisplaySearchedServices'; // ✅ Import new page
import PrivateRoute from './PrivateRoute';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path='/' element={<Dashboard />}/>
          <Route path='/services' element={<Service />} />
          <Route path='/about' element={<About />} />
          <Route path='/help' element={<Help />} />
          <Route path='/search' element={<SecondSearch />} />
          <Route path='/display' element={<DisplaySearchedServices />} /> {/* ✅ New Route */}
          <Route path='/register' element={<Demo1 />} />
          <Route path='/login' element={<Login />} />
           <Route path='/login/user' element={<LoginUser />} />
          <Route path='/edit' element={<Edit />} />
           <Route path='/register/user' element={<Demo2 />} />

            <Route path="/providerDashboard/Dashboard" element={<ProviderDashboard></ProviderDashboard>}
      />
        </Routes>
        <Footer />
      </Router>
    </>
  )
}

export default App
