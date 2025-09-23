import Navbar from "./component/Navbar"
import { AdminLogin } from "./page/AdminLogin"
import Home from "./page/startedpages/Home"
import { Routes, Route } from "react-router-dom";


import OwnerRegistration from "./page/startedpages/OwnerRegistration";
import SchoolRegistration from "./page/startedpages/SchoolRegistration";

const App = () => {
  return (
  <>
 
   <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/owner-registration" element={<OwnerRegistration />} />
            <Route path="/school-registration" element={<SchoolRegistration/>} />
            <Route path="/admin-login" element={<AdminLogin />} />
     </Routes>
  </>
    
  )
}

export default App