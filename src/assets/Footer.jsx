
import React from "react";

import {
  MapPin,
  Phone,
  Mail,
  ChevronRight,
} from "lucide-react";

import "./Footer.css";

export default function Footer() {

  const quickLinks = [
    { name: "Home", link: "#home" },
    { name: "About Us", link: "#about" },
    { name: "Products", link: "#products" },
    { name: "Contact Us", link: "#contact" },
  ];

  const products = [
    "CNC Components",
    "VMC Components",
    "Threaded Components",
    "Custom Machined Parts",
  ];

  return (
    <footer className="vrn-footer">

      {/* MAIN FOOTER */}

      <div className="vrn-footer-main">

        {/* BACKGROUND WAVE */}

        <div
          className="vrn-footer-wave"
          aria-hidden="true"
        >

          <svg
            viewBox="0 0 1440 180"
            preserveAspectRatio="none"
          >

            <path
              d="M0 110 C400 220 1050 220 1440 0 L1440 180 L0 180 Z"
              fill="#dceaf7"
            />

            <path
              d="M0 135 C450 230 1100 190 1440 55 L1440 180 L0 180 Z"
              fill="#c5ddf2"
            />

          </svg>

        </div>

        <div className="vrn-footer-container">

          {/* COMPANY LOGO */}

          <div className="vrn-footer-brand">

            <img
              src={`${import.meta.env.BASE_URL}vrn-logo.png`}
              alt="VRN Engineering"
              className="vrn-footer-logo"
            />

            <p className="vrn-footer-tagline">
              Engineering Precision. Delivering Excellence.
            </p>

            <p className="vrn-footer-description">
              Manufacturers of high-precision CNC and VMC
              machined components for industrial applications.
            </p>

          </div>

          {/* QUICK LINKS */}

          <div className="vrn-footer-column">

            <h3>Quick Links</h3>

            <div className="vrn-footer-line" />

            <ul>

              {quickLinks.map((item) => (

                <li key={item.name}>

                  <a href={item.link}>

                    <ChevronRight size={17} />

                    <span>{item.name}</span>

                  </a>

                </li>

              ))}

            </ul>

          </div>

          {/* OUR PRODUCTS */}

          <div className="vrn-footer-column">

            <h3>Our Products</h3>

            <div className="vrn-footer-line" />

            <ul>

              {products.map((product) => (

                <li key={product}>

                  <a href="#products">

                    <ChevronRight size={17} />

                    <span>{product}</span>

                  </a>

                </li>

              ))}

            </ul>

          </div>

          {/* CONTACT INFORMATION */}

          <div className="vrn-footer-column">

            <h3>Contact Information</h3>

            <div className="vrn-footer-line" />

            <div className="vrn-footer-contact">

              {/* ADDRESS */}

              <div className="vrn-footer-contact-item">

                <MapPin size={22} />

                <span>
                  137/1, A2B Om Sakthi Nagar,
                  <br />
                  Chinnavedampatti, Coimbatore - 641047.
                </span>

              </div>

              {/* PHONE */}

              <a
                href="tel:+919865303065"
                className="vrn-footer-contact-item"
              >

                <Phone size={20} />

                <span>+91 98653 03065</span>

              </a>

              {/* EMAIL */}

              <a
                href="mailto:vrnpazhani@gmail.com"
                className="vrn-footer-contact-item"
              >

                <Mail size={21} />

                <span>vrnpazhani@gmail.com</span>

              </a>

            </div>

          </div>

        </div>

      </div>

      {/* COPYRIGHT SECTION */}

      <div className="vrn-footer-bottom">

        <p>
          © {new Date().getFullYear()} VRN Engineering.
          All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}
