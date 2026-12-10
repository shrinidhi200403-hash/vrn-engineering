import React, { useState, useEffect } from "react";

import {
  MapPin,
  Handshake,
  Award,
  Settings,
  Users,
} from "lucide-react";

import cncImage from "./assets/cnc-machine.jpg";

import "./Customers.css";

const values = [
  {
    icon: Handshake,
    title: "Trusted Collaboration",
  },
  {
    icon: Award,
    title: "Quality Commitment",
  },
  {
    icon: Settings,
    title: "Precision Manufacturing",
  },
  {
    icon: Users,
    title: "Long-term Partnerships",
  },
];

export default function Customers() {

  // BACKEND CUSTOMER DATA

  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    fetch("http://127.0.0.1:8000/api/customers/", {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load customers");
        }

        return response.json();
      })
      .then((data) => {
        setCustomers(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          console.error("Customer API Error:", err);
          setError("Unable to load customers.");
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  return (
    <section className="vc-section" id="customers">

      {/* CNC BACKGROUND */}

      <div
        className="vc-background"
        style={{
          backgroundImage: `url(${cncImage})`,
        }}
      />

      <div className="vc-overlay" />

      <div className="vc-top-light" />

      <div className="vc-content">

        {/* HEADING */}

        <div className="vc-heading">

          <span className="vc-eyebrow">
            TRUSTED PARTNERS
          </span>

          <h1>
            Our Valuable{" "}
            <span>Customers</span>
          </h1>

          <div className="vc-line" />

          <p>
            Long-term partnerships built on quality,
            precision and engineering excellence.
          </p>

        </div>

        {/* LOADING MESSAGE */}

        {loading && (
          <p style={{
            textAlign: "center",
            color: "#ffffff",
          }}>
            Loading customers...
          </p>
        )}

        {/* ERROR MESSAGE */}

        {error && (
          <p style={{
            textAlign: "center",
            color: "#ffffff",
          }}>
            {error}
          </p>
        )}

        {/* EMPTY CUSTOMER LIST */}

        {!loading && !error && customers.length === 0 && (
          <p style={{
            textAlign: "center",
            color: "#ffffff",
          }}>
            No customers available.
          </p>
        )}

        {/* CONTINUOUS MOVING CUSTOMER CARDS */}

        <div className="vc-slider">

          <div className="vc-track">

            {[0, 1].map((group) => (

              <div
                className="vc-group"
                key={group}
                aria-hidden={group === 1}
              >

                {customers.map((customer) => (

                  <article
                    className="vc-card"
                    key={customer.id}
                    aria-label={customer.name}
                  >

                    {/* METALLIC SHINE */}

                    <div className="vc-card-shine" />

                    {/* COMPANY LOGO */}

                    <div className="vc-logo-box">

                      {customer.logo ? (
                        <img
                          src={customer.logo}
                          alt={`${customer.name} logo`}
                          className="vc-logo"
                          draggable={false}
                          style={
                            customer.name.includes("LPT")
                              ? {
                                  transform: "scale(1.6)",
                                  transformOrigin: "center",
                                  objectFit: "contain",
                                }
                              : undefined
                          }
                        />
                      ) : (
                        <span>{customer.name}</span>
                      )}

                    </div>

                    {/* COMPANY DESCRIPTION */}

                    <p className="vc-description">
                      {customer.description}
                    </p>

                    <div className="vc-card-line" />

                    {/* LOCATION */}

                    <div className="vc-location">

                      <MapPin
                        size={15}
                        strokeWidth={1.8}
                      />

                      <span>
                        {customer.location?.toUpperCase()}
                      </span>

                    </div>

                  </article>

                ))}

              </div>

            ))}

          </div>

        </div>

        {/* PARTNERSHIP VALUES */}

        <div className="vc-values">

          {values.map((value) => {

            const Icon = value.icon;

            return (

              <div
                className="vc-value"
                key={value.title}
              >

                <Icon
                  size={30}
                  strokeWidth={1.6}
                />

                <span>{value.title}</span>

              </div>

            );

          })}

        </div>

      </div>

      <div className="vc-bottom-light" />

    </section>
  );
}