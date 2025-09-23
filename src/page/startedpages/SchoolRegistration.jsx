import React from 'react'
import Navbar from '../../component/Navbar'

const SchoolRegistration = () => {
  return (
    <div className='bg-primary-subtle' style={{ overflowX: 'hidden', height: "100vh" }}>
      

    <div>
        <Navbar/>
    </div>

     <div className="container mt-3 ">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-header bg-primary text-white text-center rounded-top-4">
              <h3 className="mb-0">School Registration</h3>
                <div className="text-center mb-4 mt-3">
                     <img src="src/assets/school.png" alt="Registration Illustration" className="img-fluid mb-3" style={{ maxWidth: "90px" }} />
                <p className="text-center px-3 ">When registering your Driving School with Skill Driver, it is necessary to verify whether your institution is a government-registered organization. This registration data is required to confirm the unique identity of your business and to provide you with a higher quality service.</p>
          </div>
            </div>
            <div className="card-body p-4">
              <form>
                {/* Registered Name */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Registered Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter school registered name"
                    required
                  />
                </div>

                {/* Registration No */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Registration No</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter registration number"
                    required
                  />
                </div>

                {/* Address */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Address</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Enter full address"
                    required
                  ></textarea>
                </div>

                {/* Office Contact Number */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Office Contact Number</label>
                  <input
                    type="tel"
                    className="form-control"
                    placeholder="Enter office phone number"
                    required
                  />
                </div>

                {/* Logo Upload */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Upload Logo</label>
                  <input type="file" className="form-control" accept="image/*" />
                </div>

                {/* Submit */}
                <div className="d-grid">
                  <button type="submit" className="btn btn-primary btn-lg">
                    Register School
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}

export default SchoolRegistration