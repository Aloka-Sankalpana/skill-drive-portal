import React from 'react'
import Navbar from '../../component/Navbar'
import Footer from '../../component/footer'
import SchoolCard from '../../component/SchoolCard'
import OwnerRegistration from './OwnerRegistration';
import { Link } from "react-router-dom";

const schools = [
    {
      name: "Smart Drive Academy",
      location: "Colombo",
      image: "src/assets/school1.jpg"
    },
    {
      name: "Safe Wheels",
      location: "Kandy",
      image: "src/assets/school2.jpg"
    },
    {
      name: "SkillDrive Pro",
      location: "Galle",
      image: "src/assets/school3.jpg"
    }
  ];

const Home = () => {

  return (
    
    
   <div className="bg-primary-subtle" style={{ overflowX: 'hidden' }} >
  <Navbar/>
  <div className="container bg-primary-subtle">
    <div className="row">
      <div className="col-12 col-lg-6 d-flex flex-column justify-content-center align-items-start p-5">
        <h1 className='display-1 fw-bold'>Welcome to Skill Drive</h1>
        <h2 className='mb-4 fst-italic'>Your Journey to Safe and Skilled Driving.</h2>
        <p className='lead mb-4'>
          Click 'Get Started' to register your school and gain access to our powerful Student Management System – manage students, track progress, and grow your driving school efficiently.
        </p>
        <Link to="/owner-registration"  className="btn btn-primary btn-lg">Get Started</Link>
      </div>
      <div className="col-12 col-lg-6 p-5 text-center text-lg-start">
        <img
          src="src/assets/male-auto-instructor-takes-exam-600nw-1512769127.webp"
          alt="Skill Development"
          className="img-fluid"
        />
      </div>
    </div>
  </div>
  
  <div>
    <div className="text-center mb-5">
      <h2 className="fw-bold">Why Choose Skill Drive?</h2>
      <p className="lead">
        Empowering Driving Schools with Technology and Expertise.
      </p>
    </div>
  </div>

<div>
    <div className="container my-5 bg-white p-4 rounded shadow-sm">
        <h2 className="text-center mb-4">Registered Driving Schools</h2>
        <div className="row">
          {schools.map((school, index) => (
            <div key={index} className="col-12 col-md-4 d-flex justify-content-center">
              <SchoolCard
                name={school.name}
                location={school.location}
                image={school.image}
              />
            </div>
          ))}
        </div>
      </div>
  </div>

  <div>
    <Footer/>
  </div>
</div>
   
  )
}

export default Home