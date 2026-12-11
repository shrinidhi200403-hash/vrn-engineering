import React, { useState } from "react";

import {
  Layers,
  Factory,
  Ruler,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  Package,
  Settings,
} from "lucide-react";

import ProductCard from "./ProductCard";

import {
  components,
  machinery,
  instruments,
} from "./productData";

// NEW PRECISION INSTRUMENTS COVER IMAGE
import trimosV5 from "./assets/instruments/trimos-v5.png";

import "./Products.css";

/* =====================================
   PRODUCT CATEGORIES
===================================== */

const categories = [
  {
    id: "components",
    title: "Machined Components",
    description:
      "High-precision CNC and VMC machined components.",
    icon: Layers,
    image: components?.[0]?.image,
    products: components || [],
    primary: "#0076C8",
    secondary: "#07366E",
  },

  {
    id: "machinery",
    title: "Our Machinery",
    description:
      "Advanced machinery for precision manufacturing.",
    icon: Factory,
    image: machinery?.[0]?.image,
    products: machinery || [],
    primary: "#009E9E",
    secondary: "#005C60",
  },

  {
    id: "instruments",
    title: "Precision Instruments",
    description:
      "High-quality instruments for accurate measurement.",
    icon: Ruler,

    // UPDATED COVER IMAGE
    image: trimosV5,

    // INNER PRODUCTS UNCHANGED
    products: instruments || [],

    primary: "#ED7900",
    secondary: "#BD4100",
  },
];

/* =====================================
   CATEGORY IMAGE
===================================== */

function CategoryImage({ category }) {
  const [imageError, setImageError] = useState(false);

  const Icon = category.icon;

  return (
    <div className="vrn-category-image">

      {category.image && !imageError ? (
        <img
          src={category.image}
          alt={category.title}
          draggable={false}
          onError={() => setImageError(true)}
        />
      ) : (
        <Icon size={85} strokeWidth={1.3} />
      )}

      {/* CURVED COLOUR DESIGN */}

      <svg
        className="vrn-category-wave"
        viewBox="0 0 400 65"
        preserveAspectRatio="none"
        aria-hidden="true"
      >

        <defs>
          <linearGradient
            id={`wave-${category.id}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop
              offset="0%"
              stopColor={category.primary}
            />

            <stop
              offset="100%"
              stopColor={category.secondary}
            />
          </linearGradient>
        </defs>

        <path
          d="M0 0 C120 65 270 65 400 0 L400 65 L0 65 Z"
          fill={`url(#wave-${category.id})`}
        />

        <path
          d="M0 7 C120 72 270 72 400 18 L400 65 L0 65 Z"
          fill="#ffffff"
        />

      </svg>

    </div>
  );
}

/* =====================================
   MAIN PRODUCTS COMPONENT
===================================== */

export default function Products() {

  const [selectedCategory, setSelectedCategory] =
    useState(null);

  const activeCategory = categories.find(
    (category) => category.id === selectedCategory
  );

  const ActiveIcon = activeCategory?.icon;

  return (
    <section
      className="vrn-products-section"
      id="products"
    >

      {/* BACKGROUND GEAR DECORATION */}

      <div
        className="vrn-products-decoration"
        aria-hidden="true"
      >

        <Settings
          size={180}
          strokeWidth={1}
          className="vrn-background-gear gear-one"
        />

        <Settings
          size={90}
          strokeWidth={1}
          className="vrn-background-gear gear-two"
        />

      </div>

      {/* PRODUCTS HEADER */}

      <div className="vrn-products-header">

        <div className="vrn-heading-label">

          <span className="vrn-heading-line" />

          <span className="vrn-section-label">
            OUR CAPABILITIES
          </span>

          <span className="vrn-heading-line" />

        </div>

        <h1>Products & Solutions</h1>

        <p>
          Precision engineering, advanced manufacturing
          and reliable measurement solutions.
        </p>

        <div className="vrn-heading-accent" />

      </div>

      {/* =====================================
          MAIN CATEGORY CARDS
      ===================================== */}

      {!activeCategory ? (

        <div className="vrn-category-grid">

          {categories.map((category) => {

            const Icon = category.icon;

            return (

              <button
                type="button"
                className="vrn-category-card"
                key={category.id}
                onClick={() =>
                  setSelectedCategory(category.id)
                }
              >

                <CategoryImage category={category} />

                <div className="vrn-category-content">

                  <div className="vrn-category-icon">

                    <Icon
                      size={28}
                      strokeWidth={1.8}
                    />

                  </div>

                  <h3>{category.title}</h3>

                  <div className="vrn-category-accent" />

                  <p>{category.description}</p>

                  {/* PRODUCT COUNT */}

                  <div className="vrn-category-count">

                    <Package size={17} />

                    {category.products.length} Products

                  </div>

                  <div className="vrn-category-link">

                    <span>Explore Products</span>

                    <ArrowRight size={20} />

                  </div>

                </div>

              </button>

            );
          })}

        </div>

      ) : (

        /* =====================================
           INNER PRODUCT CATALOGUE
        ===================================== */

        <div className="vrn-catalogue">

          {/* LEFT SIDEBAR */}

          <aside className="vrn-catalogue-sidebar">

            <button
              type="button"
              className="vrn-back-button"
              onClick={() =>
                setSelectedCategory(null)
              }
            >

              <ArrowLeft size={20} />

              <span>All Categories</span>

            </button>

            <h4>PRODUCT CATEGORIES</h4>

            <div className="vrn-sidebar-navigation">

              {categories.map((category) => {

                const Icon = category.icon;

                return (

                  <button
                    type="button"
                    key={category.id}
                    className={`vrn-sidebar-button ${
                      selectedCategory === category.id
                        ? "vrn-selected"
                        : ""
                    }`}
                    onClick={() =>
                      setSelectedCategory(category.id)
                    }
                  >

                    <Icon
                      size={25}
                      strokeWidth={1.8}
                    />

                    <span>{category.title}</span>

                    <ChevronRight size={17} />

                  </button>

                );
              })}

            </div>

            {/* SIDEBAR GEAR DECORATION */}

            <div
              className="vrn-sidebar-decoration"
              aria-hidden="true"
            >

              <Settings
                size={150}
                strokeWidth={1.2}
                className="vrn-sidebar-gear-large"
              />

              <Settings
                size={85}
                strokeWidth={1.2}
                className="vrn-sidebar-gear-small"
              />

            </div>

          </aside>

          {/* RIGHT SIDE PRODUCT CONTENT */}

          <main className="vrn-catalogue-main">

            <div className="vrn-catalogue-heading">

              <div className="vrn-catalogue-title-group">

                <div className="vrn-catalogue-icon">

                  {ActiveIcon && (
                    <ActiveIcon
                      size={32}
                      strokeWidth={1.8}
                    />
                  )}

                </div>

                <div className="vrn-catalogue-title">

                  <h2>{activeCategory.title}</h2>

                  <p>{activeCategory.description}</p>

                  <div className="vrn-catalogue-accent" />

                </div>

              </div>

              {/* PRODUCT COUNT */}

              <div className="vrn-product-count">

                <Package size={19} />

                {activeCategory.products.length} Products

              </div>

            </div>

            {/* PRODUCT CARDS */}

            <div
              className="vrn-catalogue-grid"
              key={activeCategory.id}
            >

              {activeCategory.products.length > 0 ? (

                activeCategory.products.map(
                  (product, index) => (

                    <ProductCard
                      key={product.id ?? index}
                      {...product}
                    />

                  )
                )

              ) : (

                <p>No products available.</p>

              )}

            </div>

          </main>

        </div>

      )}

    </section>
  );
}