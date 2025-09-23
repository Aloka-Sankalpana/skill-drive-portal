import React from 'react'
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'

export const AdminLogin = () => {
  return (
    
    <div className='bg-primary-subtle' style={{ overflowX: 'hidden', height: "100vh" }}>
        <Navbar/>
        <div className="container mt-5 ">
           <div className='d-flex justify-content-center align-items-center" style={{ height: "80vh" }}'>
              <div className="col-12 col-lg-8 bg-light border rounded shadow">
              <div className='row'>
               
               


<div className="col-12 col-lg-6 d-flex flex-column justify-content-center align-items-center text-white p-5 d-none d-lg-block"
     style={{
       background: "linear-gradient(135deg, #4e54c8, #8f94fb)", // purple gradient
       borderTopLeftRadius: "0.5rem",
       borderBottomLeftRadius: "0.5rem"
     }}>
  
      <h2 className="text-center mb-4 d-none d-lg-block fw-bold">Admin Login</h2>
         <div className="text-center mb-4">
                     <img src="src/assets/protection.png" alt="Registration Illustration" className="img-fluid mb-3" style={{ maxWidth: "220px" }} />
          </div>
          <p className="text-center px-3 d-none d-lg-block">Login your driving school securely and start managing students with ease.</p>
</div>



<div className="col-12 col-lg-6 border rounded text-secondary p-3">
<div className="col-12 col-lg-6 d-flex flex-column justify-content-center align-items-center text-white p-5  d-lg-none d-block"
     style={{
       background: "linear-gradient(135deg, #4e54c8, #8f94fb)", // purple gradient
       borderTopLeftRadius: "0.5rem",
       borderBottomLeftRadius: "0.5rem"
     }}>
   <h2 className="text-center mb-4 fw-bold">Admin Login</h2>
  <div className="text-center mb-4">
    <img src="src/assets/protection.png" 
         alt="Registration Illustration" 
         className="img-fluid mb-3" 
         style={{ maxWidth: "50px" }} />
  </div>
    <p className="text-center px-3">Login your driving school securely and start managing students with ease.</p>
</div>

   <h2 className="text-center mb-4 d-none d-lg-block">Admin Login</h2>
   
      <form>
             <div className="mb-3 mt-5">
                <label htmlFor="email" className="form-label">Email address</label>
                <input type="email" className="form-control" id="email" placeholder="Enter your email" required />
              </div>
             <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input type="password" className="form-control" id="password" placeholder="Create a password" required />
              </div>

            <div className='row mb-3'>
                <div className='col-6'>
                    <div className="form-check">
                        <input className="form-check-input" type="checkbox" id="rememberMe" />
                        <label className="form-check-label" htmlFor="rememberMe">
                            Remember Me
                        </label>
                    </div>
                </div>
                <div className='col-6 text-end'>
                    <a href="#" className="text-decoration-none">Forgot Password?</a>
                </div>
            </div>
                <button type="submit" className="mt-3 btn btn-primary w-100 mb-3">Login</button>
            </form>
            <div className="text-center mb-3">
                <span className="text-secondary">Don't have an account? </span>
                <Link to="/owner-registration" className="text-decoration-none">Register</Link>
                </div>
              </div>
              
            </div>
         </div>
        </div>
       </div>
    </div>
  )
}
