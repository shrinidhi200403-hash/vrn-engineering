
import React, { useState, useEffect } from "react";

import {
  ArrowRight,
  Settings,
  ShieldCheck,
  Layers,
  Factory,
  Menu,
  X,
} from "lucide-react";

import heroImage from "./assets/hero.png";

import About from "./About";
import Products from "./Products";
import Customers from "./Customers";
import Contact from "./Contact";
import Footer from "./assets/Footer";

import "./App.css";

// Navigation Items

const navItems = [
  "Home",
  "About",
  "Products",
  "Customers",
  "Contact",
];

// Get Active Page

function getActivePage() {
  const hash = window.location.hash
    .slice(1)
    .toLowerCase();

  return (
    navItems.find(
      (item) => item.toLowerCase() === hash
    ) || "Home"
  );
}

function App() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(getActivePage);

  // Handle Browser Navigation

  useEffect(() => {

    const handleHashChange = () => {
      setActive(getActivePage());
      setMenuOpen(false);
      window.scrollTo(0, 0);
    };

    window.addEventListener(
      "hashchange",
      handleHashChange
    );

    return () => {
      window.removeEventListener(
        "hashchange",
        handleHashChange
      );
    };

  }, []);

  // Handle Page Navigation

  const handleNavigation = (page) => {
    setActive(page);
    setMenuOpen(false);
    window.scrollTo(0, 0);
  };

  // Home Page Features

  const features = [
    {
      icon: Settings,
      title: "Precision Machining",
      description: "Accurate and reliable components",
    },
    {
      icon: ShieldCheck,
      title: "Quality Focus",
      description: "Consistent quality for higher performance",
    },
    {
      icon: Layers,
      title: "Custom Components",
      description: "As per your specific requirements",
    },
    {
      icon: Factory,
      title: "Industrial Solutions",
      description: "For automotive and manufacturing sectors",
    },
  ];

  return (

    <div className="website">

      {/* =========================
          HEADER & NAVIGATION
      ========================= */}

      <header className="header">

        <a
          href="#home"
          className="brand"
          onClick={() => handleNavigation("Home")}
        >

          <img
            src={`${import.meta.env.BASE_URL}vrn-logo.png`}
            alt="VRN Engineering"
            className="logo"
          />

        </a>

        <nav
          className={`navigation ${
            menuOpen ? "open" : ""
          }`}
        >

          {navItems.map((item) => (

            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={active === item ? "active" : ""}
              aria-current={
                active === item ? "page" : undefined
              }
              onClick={() => handleNavigation(item)}
            >
              {item}
            </a>

          ))}

        </nav>

        {/* Mobile Menu Button */}

        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </header>

      {/* =========================
          MAIN CONTENT
      ========================= */}

      <main>

        {/* =========================
            HOME PAGE
        ========================= */}

        {active === "Home" && (

          <>

            {/* Hero Section */}

            <section className="hero" id="home">

              <div className="hero-container">

                <div className="hero-content">

                  <div className="hero-label">
                    ADVANCED PRECISION ENGINEERING
                    <span></span>
                  </div>

                  <h1>
                    Engineered for
                    <br />
                    Precision.

                    <span className="highlight">
                      Built for Performance.
                    </span>

                  </h1>

                  <p>
                    High precision CNC and VMC components
                    for automotive and industrial
                    applications.
                  </p>

                  <a
                    href="#products"
                    className="explore-button"
                    onClick={() =>
                      handleNavigation("Products")
                    }
                  >
                    Explore Products
                    <ArrowRight size={24} />
                  </a>

                </div>

                {/* Hero Image */}

                <div className="hero-visual">

                  <div className="image-accent"></div>

                  <div className="image-frame">

                    <div className="image-mask">

                      <img
                        src={heroImage}
                        alt="Precision CNC machining"
                      />

                    </div>

                  </div>

                </div>

              </div>

            </section>

            {/* =========================
                FEATURES SECTION
            ========================= */}

            <section className="features-section">

              <div className="features-container">

                {features.map((feature) => {

                  const Icon = feature.icon;

                  return (

                    <div
                      className="feature-item"
                      key={feature.title}
                    >

                      <div className="feature-icon">

                        <Icon
                          size={43}
                          strokeWidth={1.8}
                        />

                      </div>

                      <div className="feature-content">

                        <h3>{feature.title}</h3>

                        <p>{feature.description}</p>

                      </div>

                    </div>

                  );

                })}

              </div>

            </section>

          </>

        )}

        {/* =========================
            ABOUT PAGE
        ========================= */}

        {active === "About" && <About />}

        {/* =========================
            PRODUCTS PAGE
        ========================= */}

        {active === "Products" && <Products />}

        {/* =========================
            CUSTOMERS PAGE
        ========================= */}

        {active === "Customers" && <Customers />}

        {/* =========================
            CONTACT PAGE
        ========================= */}

        {active === "Contact" && <Contact />}

      </main>

      {/* =========================
          COMMON FOOTER - ALL PAGES
      ========================= */}

      <Footer />

    </div>

  );

}

export default App;
