import React, { useState, useEffect } from "react";

import {
  ArrowRight,
  Pause,
  Play,
} from "lucide-react";

import "./Products.css";

import product1 from "./assets/product1.jpeg";
import product2 from "./assets/product2.jpeg";
import product3 from "./assets/product3.jpeg";
import product4 from "./assets/product4.jpeg";

const products = [
  {
    id: "01",
    image: product1,
    name: "Precision Machined Components",
    category: "PRECISION MACHINING",
    description:
      "High-precision machined components designed for accuracy, reliability and industrial applications.",
  },
  {
    id: "02",
    image: product2,
    name: "Flanged Components",
    category: "CNC & VMC MACHINING",
    description:
      "Precision-engineered flanged components manufactured to meet specific industrial requirements.",
  },
  {
    id: "03",
    image: product3,
    name: "Threaded Components",
    category: "PRECISION ENGINEERING",
    description:
      "Machined threaded components designed for accurate fitting and reliable performance.",
  },
  {
    id: "04",
    image: product4,
    name: "Custom Machined Components",
    category: "CUSTOM MANUFACTURING",
    description:
      "Customized CNC and VMC machined components manufactured according to customer specifications.",
  },
];

function Products() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const [visibleCount, setVisibleCount] = useState(
    window.innerWidth <= 768 ? 1 : 2
  );

  const maxIndex = products.length - visibleCount;

  /* RESPONSIVE SCREEN SIZE */

  useEffect(() => {
    const handleResize = () => {
      const count =
        window.innerWidth <= 768 ? 1 : 2;

      setVisibleCount(count);

      setCurrent((prev) =>
        Math.min(prev, products.length - count)
      );
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, []);

  /* FAST AUTOMATIC SLIDER */

  useEffect(() => {
    if (
      paused ||
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) return;

    const timer = setInterval(() => {
      setCurrent((prev) =>
        prev >= maxIndex ? 0 : prev + 1
      );
    }, 2500);

    return () => clearInterval(timer);

  }, [paused, maxIndex]);

  return (
    <section className="vrn-products" id="products">

      {/* PRODUCTS BANNER */}

      <div className="products-banner">

        <span>PRECISION MANUFACTURING</span>

        <h1>Our Products</h1>

        <p>
          Engineered for Accuracy.
          Manufactured for Performance.
        </p>

      </div>

      {/* PRODUCTS INTRODUCTION */}

      <div className="products-intro">

        <span className="products-label">
          OUR PRODUCT RANGE
        </span>

        <h2>
          Precision Components.
          <br />
          Reliable Performance.
        </h2>

        <p>
          Explore our range of high-precision CNC
          and VMC machined components, manufactured
          to meet diverse industrial requirements.
        </p>

      </div>

      {/* AUTOMATIC PRODUCT SLIDER */}

      <div className="product-slider">

        <div className="slider-window">

          <div
            className="slider-track"
            style={{
              transform: `translateX(-${
                current * (100 / visibleCount)
              }%)`,
            }}
          >

            {products.map((product) => (

              <div
                className="product-slide"
                key={product.id}
                style={{
                  flexBasis: `${100 / visibleCount}%`,
                }}
              >

                <article className="product-card">

                  {/* PRODUCT IMAGE */}

                  <div className="product-image">

                    <span className="product-number">
                      {product.id}
                    </span>

                    <img
                      src={product.image}
                      alt={product.name}
                    />

                  </div>

                  {/* PRODUCT DETAILS */}

                  <div className="product-content">

                    <span className="product-category">
                      {product.category}
                    </span>

                    <h3>{product.name}</h3>

                    <p>{product.description}</p>

                  </div>

                </article>

              </div>

            ))}

          </div>

        </div>

        {/* PAUSE AND PLAY CONTROL */}

        <div className="slider-dots">

          <button
            type="button"
            className="slider-pause"
            onClick={() =>
              setPaused((prev) => !prev)
            }
            aria-label={
              paused
                ? "Play slideshow"
                : "Pause slideshow"
            }
          >

            {paused ? (
              <Play size={15} />
            ) : (
              <Pause size={15} />
            )}

          </button>

        </div>

      </div>

      {/* CUSTOM MANUFACTURING SECTION */}

      <div className="products-cta">

        <div>

          <span>
            CUSTOM MANUFACTURING SOLUTIONS
          </span>

          <h2>
            Looking for Customized Components?
          </h2>

          <p>
            Connect with VRN Engineering for your
            precision manufacturing requirements.
          </p>

        </div>

        <a
          href="#contact"
          className="products-contact"
        >
          Contact Us
          <ArrowRight size={22} />
        </a>

      </div>

    </section>
  );
}

export default Products;