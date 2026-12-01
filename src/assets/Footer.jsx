import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="vrn-footer">

      <div className="footer-container">

        {/* COMPANY INFORMATION */}

        <div className="footer-company">

          <div className="footer-logo-box">
            <img
              src="/vrn-logo.png"
              alt="VRN Engineering"
              className="footer-logo"
            />
          </div>

          <p>
            Engineering Precision.
            Delivering Excellence.
          </p>

          <p>
            Manufacturers of high-precision CNC
            and VMC machined components for
            industrial applications.
          </p>

        </div>

        {/* QUICK LINKS */}

        <div className="footer-section">

          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#products">Products</a>
          <a href="#contact">Contact Us</a>

        </div>

        {/* PRODUCTS */}

        <div className="footer-section">

          <h3>Our Products</h3>

          <a href="#products">CNC Components</a>
          <a href="#products">VMC Components</a>
          <a href="#products">Threaded Components</a>
          <a href="#products">Custom Machined Parts</a>

        </div>

        {/* CONTACT INFORMATION */}

        <div className="footer-section">

          <h3>Contact Information</h3>

          <div className="footer-contact-item">
            <MapPin size={20} />

            <p>
              137/1, A2B Om Sakthi Nagar,
              Chinnavedampatti,
              Coimbatore - 641047.
            </p>
          </div>

          <div className="footer-contact-item">
            <Phone size={18} />

            <a href="tel:+919865303065">
              +91 98653 03065
            </a>
          </div>

          <div className="footer-contact-item">
            <Mail size={18} />

            <a href="mailto:vrnpazhani@gmail.com">
              vrnpazhani@gmail.com
            </a>
          </div>

        </div>

      </div>

      {/* COPYRIGHT */}

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} VRN Engineering.
          All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;