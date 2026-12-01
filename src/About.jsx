import React from "react";
import "./About.css";
import founder from "./assets/founder.jpeg";

function About() {
  return (
    <section className="vrn-about" id="about">

      <div className="about-banner">
        <span>GET TO KNOW US</span>
        <h1>About VRN Engineering</h1>
        <p>Precision Engineering. Manufacturing Excellence.</p>
      </div>

      <div className="about-container">

        <div className="about-content">

          <span className="about-label">
            WHO WE ARE
          </span>

          <h2>
            Engineering Precision.
            <br />
            Delivering Excellence.
          </h2>

          <p>
            VRN Engineering is a precision manufacturing
            company based in Coimbatore, Tamil Nadu,
            specializing in CNC and VMC machined components.
          </p>

          <p>
            We manufacture and supply high-precision
            components with tight tolerances, serving
            various industries with customized CNC and
            VMC manufacturing solutions.
          </p>

          <p>
            Our focus is on quality, accuracy, reliability
            and customer satisfaction.
          </p>

        </div>

        <div className="founder-profile">

          <div className="founder-image">
            <img src={founder} alt="Company founder" />
          </div>

          <h3>Mr. R. Pazhanisamy</h3>
          <span>Founder – VRN Engineering</span>

        </div>

      </div>

      <div className="about-values">

        <div className="value-item">
          <h3>Our Mission</h3>
          <p>
            To deliver high-quality precision components
            that meet customer requirements.
          </p>
        </div>

        <div className="value-item">
          <h3>Our Vision</h3>
          <p>
            To become a trusted partner in precision
            engineering and manufacturing.
          </p>
        </div>

        <div className="value-item">
          <h3>Our Expertise</h3>
          <p>
            CNC machining, VMC machining and customized
            industrial components.
          </p>
        </div>

      </div>

    </section>
  );
}

export default About;