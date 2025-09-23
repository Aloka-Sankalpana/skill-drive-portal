import React from 'react'
import Navbar from '../../component/Navbar'

const OwnerRegistration = () => {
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
  
      <h2 className="text-center mb-4 d-none d-lg-block fw-bold">Owner Registration</h2>
         <div className="text-center mb-4">
                     <img src="src/assets/protection.png" alt="Registration Illustration" className="img-fluid mb-3" style={{ maxWidth: "220px" }} />
          </div>
          <p className="text-center px-3 d-none d-lg-block">Register your driving school securely and start managing students with ease.</p>
</div>



<div className="col-12 col-lg-6 border rounded text-secondary p-3">
<div className="col-12 col-lg-6 d-flex flex-column justify-content-center align-items-center text-white p-5  d-lg-none d-block"
     style={{
       background: "linear-gradient(135deg, #4e54c8, #8f94fb)", // purple gradient
       borderTopLeftRadius: "0.5rem",
       borderBottomLeftRadius: "0.5rem"
     }}>
   <h2 className="text-center mb-4 fw-bold">Owner Registration</h2>
  <div className="text-center mb-4">
    <img src="src/assets/protection.png" 
         alt="Registration Illustration" 
         className="img-fluid mb-3" 
         style={{ maxWidth: "50px" }} />
  </div>
    <p className="text-center px-3">Register your driving school securely and start managing students with ease.</p>
</div>

   <h2 className="text-center mb-4 d-none d-lg-block">Owner Registration</h2>
   
      <form>
              <div className="mb-3">
                <label htmlFor="ownerName" className="form-label">Owner Name</label>
                <input type="text" className="form-control" id="ownerName" placeholder="Enter your full name" required />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email address</label>
                <input type="email" className="form-control" id="email" placeholder="Enter your email" required />
              </div>

              <div className="mb-3">
                <label htmlFor="phone" className="form-label">Phone Number</label>
                <input type="tel" className="form-control" id="phone" placeholder="Enter your phone number" required />
                </div>

                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input type="password" className="form-control" id="password" placeholder="Create a password" required />
                </div>

                <div className="mb-3">
                    <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                    <input type="password" className="form-control" id="confirmPassword" placeholder="Confirm your password" required />
                </div>

                <div className="mb-3 form-check">
                    <input type="checkbox" className="form-check-input" id="terms" required />
                    <label className="form-check-label" htmlFor="terms">I agree to the terms and conditions</label>
                </div>

                <button type="submit" className="btn btn-primary w-100">Register</button>
            </form>
              </div>
            </div>
         </div>
        </div>
       </div>
    </div>
  )
}

export default OwnerRegistration