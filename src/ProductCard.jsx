
import React, { useState } from "react";

import {
  ArrowUpRight,
  X,
  Info,
  Building2,
  Box,
  Layers,
  Ruler,
  Hash,
  Package,
} from "lucide-react";

import "./ProductCard.css";

export default function ProductCard({
  name,
  title,
  image,
  type,
  model,
  specification,
  specifications,
  spec,
  quantity,
}) {
  const [showDetails, setShowDetails] = useState(false);

  const productName = name || title || "Product";

  const isPrecision =
    productName.trim().toLowerCase() ===
    "precision components";

  const details = [
    {
      icon: Building2,
      label: "Facility",
      value: "VRN Engineering",
    },
    {
      icon: Box,
      label: "Product Name",
      value: productName,
    },
    {
      icon: Layers,
      label: "Type",
      value: type,
    },
    {
      icon: Hash,
      label: "Model",
      value: model,
    },
    {
      icon: Ruler,
      label: "Specification",
      value: specification || specifications || spec,
    },
    {
      icon: Package,
      label: "Quantity",
      value: quantity,
    },
  ].filter(
    (item) =>
      item.value !== undefined &&
      item.value !== null &&
      item.value !== ""
  );

  return (
    <article className="vrn-product-card">

      {/* PRODUCT IMAGE SECTION */}

      <div className="vrn-product-visual">

        <div className="vrn-product-brand">
          <span />
          VRN ENGINEERING
          <span />
        </div>

        <div className="vrn-product-stage">

          <img
            src={image}
            alt={productName}
            className={`vrn-product-photo ${
              isPrecision ? "vrn-precision-photo" : ""
            }`}
            loading="eager"
            decoding="async"
            draggable={false}
          />

        </div>

        {/* PRODUCT DETAILS POPUP */}

        {showDetails && (
          <div className="vrn-product-popup">

            <div className="vrn-popup-header">

              <Info size={17} />

              <span>PRODUCT INFORMATION</span>

              <button
                type="button"
                className="vrn-popup-close"
                aria-label="Close details"
                onClick={() => setShowDetails(false)}
              >
                <X size={19} />
              </button>

            </div>

            {details.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  className="vrn-detail-row"
                  key={item.label}
                  style={{
                    "--delay": `${index * 60}ms`,
                  }}
                >

                  <div className="vrn-detail-icon">
                    <Icon size={18} />
                  </div>

                  <div className="vrn-detail-content">

                    <span>{item.label}</span>

                    <strong>
                      {Array.isArray(item.value)
                        ? item.value.join(", ")
                        : typeof item.value === "object"
                        ? Object.entries(item.value)
                            .map(
                              ([key, value]) =>
                                `${key}: ${value}`
                            )
                            .join(", ")
                        : item.value}
                    </strong>

                  </div>

                </div>
              );
            })}

          </div>
        )}

      </div>

      {/* PRODUCT CONTENT */}

      <div className="vrn-product-bottom">

        <h3>{productName}</h3>

        {type && <p>{type}</p>}

        {model && (
          <span className="vrn-product-model">
            Model: {model}
          </span>
        )}

        <button
          type="button"
          className="vrn-view-details"
          aria-expanded={showDetails}
          onClick={() =>
            setShowDetails((previous) => !previous)
          }
        >

          <span>
            {showDetails
              ? "Hide Details"
              : "View Details"}
          </span>

          {showDetails ? (
            <X size={18} />
          ) : (
            <ArrowUpRight size={18} />
          )}

        </button>

      </div>

    </article>
  );
}
