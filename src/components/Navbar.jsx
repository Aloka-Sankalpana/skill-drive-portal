import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          <i className="bi bi-car-front-fill me-2"></i>SkillDrive
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link active" to="/">
                <i className="bi bi-house-door-fill me-1"></i>Home
              </Link>
            </li>

            {/* Login Dropdown */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                id="loginDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i className="bi bi-box-arrow-in-right me-1"></i>Login
              </a>
              <ul className="dropdown-menu dropdown-menu-dark" aria-labelledby="loginDropdown">
                <li><Link className="dropdown-item" to="/login-student">Student</Link></li>
                <li><Link className="dropdown-item" to="/login-teacher">Teacher</Link></li>
                <li><hr className="dropdown-divider" /></li>
                <li><Link className="dropdown-item" to="/admin-login">Admin</Link></li>
              </ul>
            </li>

            {/* Registration Dropdown */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                id="registerDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i className="bi bi-person-plus-fill me-1"></i>Register
              </a>
              <ul className="dropdown-menu dropdown-menu-dark" aria-labelledby="registerDropdown">
                <li><Link className="dropdown-item" to="/register-student">Student</Link></li>
                <li><Link className="dropdown-item" to="/register-teacher">Teacher</Link></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar