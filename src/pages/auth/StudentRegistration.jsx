import React from 'react';
import Navbar from '../../components/Navbar';
import { Link } from 'react-router-dom';

const StudentRegistration = () => {
  return (
    <div className='bg-primary-subtle' style={{ minHeight: "100vh" }}>
      <Navbar />
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10">
            <div className="card shadow-lg" style={{ borderRadius: "1rem" }}>
              <div className="row g-0">

                {/* Left Side: Decorative Panel */}
                <div className="col-lg-6 d-none d-lg-flex flex-column justify-content-center align-items-center text-white p-5"
                     style={{
                       background: "linear-gradient(135deg, #0d6efd, #6f42c1)",
                       borderTopLeftRadius: "1rem",
                       borderBottomLeftRadius: "1rem"
                     }}>
                  <h2 className="fw-bold mb-4 text-center">Student Registration</h2>
                  <div className="text-center">
                    <img src="/src/assets/school.png" alt="Registration Illustration" className="img-fluid mb-3" style={{ maxWidth: "200px" }} />
                  </div>
                  <p className="text-center px-3">
                    Join us to start your driving journey. Fill out your details to create an account.
                  </p>
                </div>

                {/* Right Side: Form */}
                <div className="col-12 col-lg-6">
                  <div className="card-body p-md-5">
                    <h2 className="fw-bold mb-4 text-center d-lg-none">Student Registration</h2>
                    <form>
                      <div className="mb-3">
                        <label htmlFor="fullName" className="form-label">Full Name</label>
                        <input type="text" className="form-control" id="fullName" placeholder="Enter your full name" required />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="nic" className="form-label">NIC</label>
                        <input type="text" className="form-control" id="nic" placeholder="Enter your NIC number" required />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="address" className="form-label">Address</label>
                        <input type="text" className="form-control" id="address" placeholder="Enter your address" required />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="mobile" className="form-label">Mobile Number</label>
                        <input type="tel" className="form-control" id="mobile" placeholder="Enter your mobile number" required />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="email" className="form-label">Email address</label>
                        <input type="email" className="form-control" id="email" placeholder="Enter your email" required />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input type="password" className="form-control" id="password" placeholder="Create a password" required />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                        <input type="password" className="form-control" id="confirmPassword" placeholder="Confirm your password" required />
                      </div>
                      <button type="submit" className="btn btn-primary w-100 mt-3">Register</button>
                    </form>
                    <div className="text-center mt-4">
                      <span className="text-secondary">Already have an account? </span>
                      <Link to="/login-student" className="text-decoration-none">Login</Link>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentRegistration;
