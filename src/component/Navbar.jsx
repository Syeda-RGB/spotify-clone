import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpotify } from '@fortawesome/free-brands-svg-icons';
function Navbar() {
  return (
    
    <nav className="navbar navbar-expand-lg bg-black sticky-top px-6 py-2">
      <div className="container-fluid  justify-content-between align-items-center">

        {/* Left section */}
        <div className="d-flex align-items-center gap-3">
         <FontAwesomeIcon className='text-white faSpotify' icon={faSpotify} />
          <div className="bg-dark rounded-circle p-2 d-flex align-items-center justify-content-center">
            <i className="fas fa-home text-white"></i>
          </div>
        </div>

        {/* Center Search */}
        <div className="flex-grow-1 px-5">
          <div className="bg-dark d-flex align-items-center rounded-pill px-3 py-2">
            <i className="fas fa-search text-secondary me-2"></i>
            <input
  type="text"
  className="form-control bg-transparent custom-placeholder  border-0 ps-0"
  placeholder="What do want to play?"
/>

            <i className="fas fa-box-archive text-secondary ms-2"></i>
          </div>
        </div>

        {/* Right section */}
        <div className=" right_section  align-items-center gap-3">
          <button className="btn  rounded-pill fw-bold">Explore Premium</button>
          <span className="text-white">
            <i className="fas fa-download me-1"></i> Install App
          </span>
          <i className="fas fa-bell text-white"></i>
          <i className="fas fa-users text-white"></i>
          <div className="rounded-circle bg-secondary d-flex align-items-center justify-content-center text-white fw-bold" style={{ width: '32px', height: '32px' }}>
            A
          </div>
        </div>
      </div>
    </nav>
    

    

  );
}

export default Navbar;

