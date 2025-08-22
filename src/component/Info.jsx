import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { FaInstagram, FaTwitter, FaFacebookF } from '@fortawesome/free-brands-svg-icons';

const Infoo = () => {
  return (
    <footer className="infoo-footer">
      <div className="infoo-container">
        <div className="infoo-column">
          <h4 className="infoo-heading">Company</h4>
          <ul className="infoo-list">
            <li>About</li>
            <li>Jobs</li>
            <li>For the Record</li>
          </ul>
        </div>

        <div className="infoo-column">
          <h4 className="infoo-heading">Communities</h4>
          <ul className="infoo-list">
            <li>For Artists</li>
            <li>Developers</li>
            <li>Advertising</li>
            <li>Investors</li>
            <li>Vendors</li>
          </ul>
        </div>

        <div className="infoo-column">
          <h4 className="infoo-heading">Useful links</h4>
          <ul className="infoo-list">
            <li>Support</li>
            <li>Free Mobile App</li>
            <li>Popular by Country</li>
          </ul>
        </div>

        <div className="infoo-column">
          <h4 className="infoo-heading">Spotify Plans</h4>
          <ul className="infoo-list">
            <li>Premium Individual</li>
            <li>Premium Duo</li>
            <li>Premium Family</li>
            <li>Premium Student</li>
            <li>Spotify Free</li>
          </ul>
        </div>

        <div className="infoo-socials">
          {/* <FaInstagram className="infoo-icon" />
          <FaTwitter className="infoo-icon" />
          <FaFacebookF className="infoo-icon" /> */}
        </div>
      </div>



     
    </footer>
  );
};

export default Infoo;
