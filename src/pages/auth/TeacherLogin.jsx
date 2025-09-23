import React from 'react';
import Navbar from '../../components/Navbar';
import { Link } from 'react-router-dom';

const TeacherLogin = () => {
  return (
    <div className='bg-success-subtle' style={{ minHeight: "100vh" }}>
      <Navbar />
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10">
            <div className="card shadow-lg" style={{ borderRadius: "1rem" }}>
              <div className="row g-0">

                {/* Left Side: Decorative Panel */}
                <div className="col-lg-6 d-none d-lg-flex flex-column justify-content-center align-items-center text-white p-5"
                     style={{
                       background: "linear-gradient(135deg, #198754, #20c997)",
                       borderTopLeftRadius: "1rem",
                       borderBottomLeftRadius: "1rem"
                     }}>
                  <h2 className="fw-bold mb-4 text-center">Teacher Login</h2>
                  <div className="text-center">
                    <img src="/src/assets/male-auto-instructor-takes-exam-600nw-1512769127.webp" alt="Login Illustration" className="img-fluid mb-3" style={{ maxWidth: "200px", borderRadius: "50%" }} />
                  </div>
                  <p className="text-center px-3">
                    Welcome back, instructor. Access your schedule and manage your students.
                  </p>
                </div>

                {/* Right Side: Form */}
                <div className="col-12 col-lg-6">
                  <div className="card-body p-md-5">
                    <h2 className="fw-bold mb-4 text-center d-lg-none">Teacher Login</h2>
                    <form>
                      <div className="mb-3">
                        <label htmlFor="username" className="form-label">Username</label>
                        <input type="text" className="form-control" id="username" placeholder="Enter your username" required />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input type="password" className="form-control" id="password" placeholder="Enter your password" required />
                      </div>
                      <div className="d-flex justify-content-between align-items-center mb-4">
                        <div className="form-check">
                          <input className="form-check-input" type="checkbox" value="" id="rememberMe" />
                          <label className="form-check-label" htmlFor="rememberMe">
                            Remember me
                          </label>
                        </div>
                        <a href="#!" className="text-decoration-none">Forgot password?</a>
                      </div>
                      <button type="submit" className="btn btn-success w-100">Login</button>
                    </form>
                    <div className="text-center mt-4">
                      <span className="text-secondary">Don't have an account? </span>
                      <Link to="/register-teacher" className="text-decoration-none">Register</Link>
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

export default TeacherLogin;
