import React, { useEffect, useState } from "react";

import {
  MapPin,
  Handshake,
  Award,
  Settings,
  Users,
} from "lucide-react";

// Correct image paths
import roots from "./assets/customers/roots.png";
import trident from "./assets/customers/trident.png";
import vision from "./assets/customers/vision.png";
import lpt from "./assets/customers/lpt.png";

import "./Customers.css";

// Local customer data
const localCustomers = [
  {
    id: 1,
    name: "ROOTS INDUSTRIES INDIA LIMITED",
    logo: roots,
    description:
      "Manufacturer of automotive horns and related products, serving the automotive industry.",
    location: "Coimbatore",
  },
  {
    id: 2,
    name: "TRIDENT ENGINEERS",
    logo: trident,
    description:
      "Manufacturer and exporter of commercial kitchen equipment and food processing machinery.",
    location: "Coimbatore",
  },
  {
    id: 3,
    name: "VISION TECH ENGINEERS",
    logo: vision,
    description:
      "Specializes in engineering design, product development and sheet metal fabrication solutions.",
    location: "Coimbatore",
  },
  {
    id: 4,
    name: "LAKSHMI PRECISION TECHNOLOGIES LTD",
    logo: lpt,
    description:
      "Specializes in precision-machined components, die casting and assemblies for textile and engineering industries.",
    location: "Coimbatore",
  },
];

const features = [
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

// Django Backend URL
const API_BASE = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "http://127.0.0.1:8000" : "")
).replace(/\/+$/, "");

export default function Customers() {
  const [customers, setCustomers] = useState(localCustomers);

  useEffect(() => {
    if (!API_BASE) return;

    const controller = new AbortController();

    const fetchCustomers = async () => {
      try {
        const response = await fetch(
          `${API_BASE}/api/customers/`,
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Customer API unavailable");
        }

        const data = await response.json();

        const list = Array.isArray(data)
          ? data
          : data.results || [];

        const activeCustomers = list.filter(
          (customer) => customer.is_active !== false
        );

        setCustomers(activeCustomers);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.log("Using local customer data");
          setCustomers(localCustomers);
        }
      }
    };

    fetchCustomers();

    return () => controller.abort();
  }, []);

  const getFallbackLogo = (name = "") => {
    const company = name.toLowerCase();

    if (company.includes("roots")) return roots;
    if (company.includes("trident")) return trident;
    if (company.includes("vision")) return vision;

    if (
      company.includes("lakshmi") ||
      company.includes("lpt")
    ) {
      return lpt;
    }

    return "";
  };

  const getLogo = (customer) => {
    const logo = customer.logo;

    if (!logo) {
      return getFallbackLogo(customer.name);
    }

    if (
      logo.startsWith("http://") ||
      logo.startsWith("https://")
    ) {
      return logo;
    }

    if (logo.startsWith("/media/")) {
      return `${API_BASE}${logo}`;
    }

    if (logo.startsWith("media/")) {
      return `${API_BASE}/${logo}`;
    }

    return logo;
  };

  return (
    <section id="customers" className="customers-section">

      <div className="customers-overlay" />

      <div className="customers-container">

        {/* Heading */}

        <div className="customers-heading">
          <h2>
            Our Valuable <span>Customers</span>
          </h2>

          <div className="customers-heading-line" />

          <p>
            Long-term partnerships built on quality,
            precision and engineering excellence.
          </p>
        </div>

        {/* Static Customer Cards */}

        <div className="customers-grid">

          {customers.map((customer) => (
            <article
              className="customer-card"
              key={customer.id}
            >

              {/* Metallic Shine */}

              <div className="customer-shine" />

              {/* Company Logo */}

              <div className="customer-logo-box">

                <img
                  src={getLogo(customer)}
                  alt={customer.name}
                  className="customer-logo"
                  loading="lazy"
                  onError={(event) => {
                    const fallback = getFallbackLogo(
                      customer.name
                    );

                    if (
                      fallback &&
                      event.currentTarget.getAttribute("src") !== fallback
                    ) {
                      event.currentTarget.src = fallback;
                    }
                  }}
                />

              </div>

              <div className="customer-divider" />

              {/* Description */}

              <p className="customer-description">
                {customer.description}
              </p>

              {/* Location */}

              <div className="customer-location">
                <MapPin size={18} strokeWidth={2} />

                <span>
                  {customer.location || "Coimbatore"}
                </span>
              </div>

            </article>
          ))}

        </div>

        {/* Bottom Features */}

        <div className="customers-features">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                className="customer-feature"
                key={feature.title}
              >
                <Icon size={30} strokeWidth={1.6} />

                <h4>{feature.title}</h4>
              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}