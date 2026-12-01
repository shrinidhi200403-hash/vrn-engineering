import React, { useState } from "react";
import "./Customers.css";

const customers = [
  {
    id: "01",
    name: "ROOTS INDUSTRIES INDIA LIMITED",
    location: "COIMBATORE",
  },
  {
    id: "02",
    name: "TRIDENT ENGINEERS",
    location: "COIMBATORE",
  },
  {
    id: "03",
    name: "VISION TECH ENGINEERS",
    location: "COIMBATORE",
  },
  {
    id: "04",
    name: "LAKSHMI PRECISION TECHNOLOGIES LTD (LPT)",
    location: "COIMBATORE",
  },
];

function Customers() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="customers-page">

      {/* Customer Heading */}
      <div className="customers-banner">
        <div className="customers-decoration"></div>

        <span className="customers-subtitle">
          BUILT ON TRUST
        </span>

        <h1>Our Valuable Customers</h1>

        <div className="customers-heading-line"></div>
      </div>

      {/* Automatic Scrolling */}
      <div className="customers-slider">

        <div
          className={`customers-track ${
            paused ? "customers-paused" : ""
          }`}
        >
          {[0, 1].map((group) => (
            <div
              className="customers-group"
              key={group}
              aria-hidden={group === 1}
            >
              {customers.map((customer) => (
                <div
                  className="customer-card"
                  key={customer.id}
                >
                  <span className="customer-number">
                    {customer.id}
                  </span>

                  <div className="customer-card-content">
                    <h3>{customer.name}</h3>

                    <div className="customer-line"></div>

                    <p>{customer.location}</p>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

      </div>

      {/* Pause and Resume */}
      <div className="customers-controls">
        <button
          className="customers-pause-btn"
          onClick={() => setPaused(!paused)}
        >
          {paused ? "▶  Resume" : "Ⅱ  Pause"}
        </button>
      </div>

    </section>
  );
}

export default Customers;