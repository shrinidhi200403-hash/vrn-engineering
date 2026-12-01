import React, { useState } from "react";

import {
  Mail,
  Phone,
  MapPin,
  Send,
  ArrowUpRight,
} from "lucide-react";

import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setStatus("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      "Manufacturing Enquiry - VRN Engineering"
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Company: ${formData.company}\n\n` +
      `Message:\n${formData.message}`
    );

    window.location.href =
      `mailto:vrnpazhani@gmail.com?subject=${subject}&body=${body}`;

    setStatus(
      "Complete and send your message using your email application."
    );
  };

  return (
    <section className="vrn-contact" id="contact">

      {/* CONTACT BANNER */}

      <div className="contact-banner">

        <span>GET IN TOUCH</span>

        <h1>Contact Us</h1>

        <p>
          Let's discuss your precision manufacturing
          requirements.
        </p>

      </div>

      {/* CONTACT MAIN SECTION */}

      <div className="contact-container">

        {/* LEFT SIDE CONTACT DETAILS */}

        <div className="contact-information">

          <span className="contact-label">
            CONNECT WITH US
          </span>

          <h2>
            Let's Build
            <br />
            Something Precise.
          </h2>

          <p className="contact-description">
            Connect with VRN Engineering for
            high-precision CNC and VMC components
            and customized manufacturing solutions.
          </p>

          {/* EMAIL */}

          <div className="contact-detail">

            <div className="contact-icon">
              <Mail size={25} />
            </div>

            <div className="contact-detail-content">

              <h3>Email Address</h3>

              <a href="mailto:vrnpazhani@gmail.com">
                vrnpazhani@gmail.com
                <ArrowUpRight size={15} />
              </a>

            </div>

          </div>

          {/* PHONE */}

          <div className="contact-detail">

            <div className="contact-icon">
              <Phone size={25} />
            </div>

            <div className="contact-detail-content">

              <h3>Phone Number</h3>

              <a href="tel:+919865303065">
                +91 98653 03065
              </a>

            </div>

          </div>

          {/* ADDRESS */}

          <div className="contact-detail">

            <div className="contact-icon">
              <MapPin size={25} />
            </div>

            <div className="contact-detail-content">

              <h3>Our Location</h3>

              <p>
                VRN Engineering,
                <br />
                137/1, A2B Om Sakthi Nagar,
                <br />
                Chinnavedampatti,
                <br />
                Coimbatore – 641047,
                <br />
                Tamil Nadu, India.
              </p>

            </div>

          </div>

        </div>

        {/* RIGHT SIDE CONTACT FORM */}

        <div className="contact-form-wrapper">

          <span className="contact-label">
            WRITE TO US
          </span>

          <h2>Send us a Message</h2>

          <p className="form-description">
            Share your requirements with our team.
          </p>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            {/* FULL NAME */}

            <div className="form-group">

              <label htmlFor="name">
                Full Name *
              </label>

              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />

            </div>

            {/* EMAIL ADDRESS */}

            <div className="form-group">

              <label htmlFor="email">
                Email Address *
              </label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                required
              />

            </div>

            {/* PHONE AND COMPANY */}

            <div className="form-row">

              <div className="form-group">

                <label htmlFor="phone">
                  Phone Number
                </label>

                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />

              </div>

              <div className="form-group">

                <label htmlFor="company">
                  Company Name
                </label>

                <input
                  id="company"
                  type="text"
                  name="company"
                  placeholder="Enter company name"
                  value={formData.company}
                  onChange={handleChange}
                />

              </div>

            </div>

            {/* MESSAGE */}

            <div className="form-group">

              <label htmlFor="message">
                Message *
              </label>

              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell us about your requirements..."
                value={formData.message}
                onChange={handleChange}
                required
              />

            </div>

            {/* SUBMIT BUTTON */}

            <button
              type="submit"
              className="contact-submit"
            >
              Send Message
              <Send size={19} />
            </button>

            {status && (
              <p className="contact-status" role="status">
                {status}
              </p>
            )}

          </form>


        </div>

      </div>

    </section>
  );
}

export default Contact;