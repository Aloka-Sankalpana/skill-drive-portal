import React from 'react'

const SchoolCard = ({ name, location, image }) => {
  return (
     <div className="card shadow-sm mb-4" style={{ width: "18rem" }}>
      <img src={image} className="card-img-top" alt={name} />
      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <p className="card-text">{location}</p>
        <a href="#" className="btn btn-outline-primary btn-sm">
          View Details
        </a>
      </div>
    </div>
  )
}

export default SchoolCard