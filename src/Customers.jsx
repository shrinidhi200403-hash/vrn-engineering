import React, { useRef } from "react";

import {
  MapPin,
  Handshake,
  Award,
  Settings,
  Users,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import cncImage from "./assets/cnc-machine.jpg";

import rootsLogo from "./assets/customers/roots.png";
import tridentLogo from "./assets/customers/trident.png";
import visionLogo from "./assets/customers/vision.png";
import lptLogo from "./assets/customers/lpt.png";

import "./Customers.css";

// CUSTOMER DETAILS

const customers = [
  {
    id: 1,
    name: "ROOTS INDUSTRIES INDIA LIMITED",
    logo: rootsLogo,
    description:
      "Manufacturer of automotive horns and related products, serving the automotive industry.",
    location: "Coimbatore",
  },
  {
    id: 2,
    name: "TRIDENT ENGINEERS",
    logo: tridentLogo,
    description:
      "Manufacturer and exporter of commercial kitchen equipment and food processing machinery.",
    location: "Coimbatore",
  },
  {
    id: 3,
    name: "VISION TECH ENGINEERS",
    logo: visionLogo,
    description:
      "Specializes in engineering design, product development and sheet metal fabrication solutions.",
    location: "Coimbatore",
  },
  {
    id: 4,
    name: "LAKSHMI PRECISION TECHNOLOGIES LTD (LPT)",
    logo: lptLogo,
    description:
      "Specializes in precision-machined components, die casting and assemblies for textile and engineering industries.",
    location: "Coimbatore",
  },
];

// PARTNERSHIP VALUES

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
  const sliderRef = useRef(null);

  // MANUAL BUTTON SCROLLING

  const moveSlider = (direction) => {
    const slider = sliderRef.current;

    if (!slider) return;

    const card = slider.querySelector(".vc-card");
    const track = slider.querySelector(".vc-track");

    if (!card || !track) return;

    const gap =
      parseFloat(window.getComputedStyle(track).columnGap) || 0;

    const distance =
      card.getBoundingClientRect().width + gap;

    const maxScroll =
      slider.scrollWidth - slider.clientWidth;

    if (maxScroll <= 1) return;

    // RIGHT BUTTON

    if (
      direction === 1 &&
      slider.scrollLeft >= maxScroll - 5
    ) {
      slider.scrollTo({
        left: 0,
        behavior: "smooth",
      });

      return;
    }

    // LEFT BUTTON

    if (
      direction === -1 &&
      slider.scrollLeft <= 5
    ) {
      slider.scrollTo({
        left: maxScroll,
        behavior: "smooth",
      });

      return;
    }

    slider.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  };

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
            Our Valuable <span>Customers</span>
          </h1>

          <div className="vc-line" />

          <p>
            Long-term partnerships built on quality,
            precision and engineering excellence.
          </p>

        </div>

        {/* CUSTOMER SLIDER */}

        <div className="vc-slider-wrapper">

          {/* LEFT ARROW */}

          <button
            type="button"
            className="vc-arrow vc-prev"
            onClick={() => moveSlider(-1)}
            aria-label="Previous customer"
          >
            <ChevronLeft
              size={26}
              strokeWidth={2}
            />
          </button>

          {/* CUSTOMER CARDS */}

          <div
            className="vc-slider"
            ref={sliderRef}
          >

            <div className="vc-track">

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

                    <img
                      src={customer.logo}
                      alt={`${customer.name} logo`}
                      className={
                        customer.id === 4
                          ? "vc-logo vc-lpt-logo"
                          : "vc-logo"
                      }
                      draggable={false}
                    />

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
                      {customer.location.toUpperCase()}
                    </span>

                  </div>

                </article>

              ))}

            </div>

          </div>

          {/* RIGHT ARROW */}

          <button
            type="button"
            className="vc-arrow vc-next"
            onClick={() => moveSlider(1)}
            aria-label="Next customer"
          >
            <ChevronRight
              size={26}
              strokeWidth={2}
            />
          </button>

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

                <span>
                  {value.title}
                </span>

              </div>

            );

          })}

        </div>

      </div>

      <div className="vc-bottom-light" />

    </section>
  );
}