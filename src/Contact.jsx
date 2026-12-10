
import React, { useState, useEffect } from "react";

import {
  Mail,
  Phone,
  MapPin,
  Send,
  ArrowUpRight,
  Star,
  Navigation,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  Volume2,
} from "lucide-react";

import "./Contact.css";

const API_URL = "http://127.0.0.1:8000/api";

function Contact() {

  // CONTACT FORM STATES

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const [isSubmitting, setIsSubmitting] =
    useState(false);


  // CUSTOMER REVIEW STATES

  const [reviewName, setReviewName] = useState("");

  const [reviewMessage, setReviewMessage] =
    useState("");

  const [rating, setRating] = useState(0);

  const [hoverRating, setHoverRating] =
    useState(0);

  const [reviewStatus, setReviewStatus] =
    useState("");

  const [statusType, setStatusType] =
    useState("");

  const [reviews, setReviews] = useState([]);

  const [isReviewSubmitting, setIsReviewSubmitting] =
    useState(false);

  const [reviewsLoading, setReviewsLoading] =
    useState(true);

  const [reviewsError, setReviewsError] =
    useState("");


  // GOOGLE MAPS AND VOICE NAVIGATION

  const address =
    "VRN Engineering, 137/1, A2B Om Sakthi Nagar, Chinnavedampatti, Coimbatore 641047, Tamil Nadu, India";

  const mapQuery = encodeURIComponent(address);

  const mapUrl =
    `https://maps.google.com/maps?q=${mapQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  // GOOGLE MAPS VOICE NAVIGATION URL

  const directionsUrl =
    `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}&travelmode=driving&dir_action=navigate`;

  const googleMapsUrl =
    `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;


  // FETCH CUSTOMER REVIEWS FROM BACKEND

  useEffect(() => {

    const controller = new AbortController();

    const fetchReviews = async () => {

      try {

        setReviewsLoading(true);
        setReviewsError("");

        const response = await fetch(
          `${API_URL}/reviews/`,
          {
            signal: controller.signal,
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load reviews");
        }

        const data = await response.json();

        setReviews(
          Array.isArray(data) ? data : []
        );

      } catch (error) {

        if (error.name !== "AbortError") {

          console.error(
            "Review Fetch Error:",
            error
          );

          setReviewsError(
            "Unable to load customer reviews."
          );

        }

      } finally {

        if (!controller.signal.aborted) {
          setReviewsLoading(false);
        }

      }

    };

    fetchReviews();

    return () => controller.abort();

  }, []);


  // CONTACT FORM CHANGE

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setStatus("");

  };


  // CONTACT FORM BACKEND INTEGRATION

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setStatus("");

    try {

      const response = await fetch(
        `${API_URL}/enquiries/`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({

            name: formData.name.trim(),

            email: formData.email.trim(),

            phone: formData.phone.trim(),

            company_name: formData.company.trim(),

            message: formData.message.trim(),

          }),
        }
      );

      if (!response.ok) {

        const errorData = await response
          .json()
          .catch(() => ({}));

        console.error(
          "Enquiry Error:",
          errorData
        );

        throw new Error(
          "Enquiry submission failed"
        );

      }

      setStatus(
        "Enquiry submitted successfully!"
      );

      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
      });

    } catch (error) {

      console.error(
        "Submission Error:",
        error
      );

      setStatus(
        "Unable to submit your enquiry. Please try again."
      );

    } finally {

      setIsSubmitting(false);

    }

  };


  // CUSTOMER REVIEW BACKEND INTEGRATION

  const handleReviewSubmit = async (e) => {

    e.preventDefault();

    if (isReviewSubmitting || reviewsLoading) return;

    setReviewStatus("");

    if (!reviewName.trim()) {

      setStatusType("error");

      setReviewStatus(
        "Please enter your name."
      );

      return;

    }

    if (rating < 1 || rating > 5) {

      setStatusType("error");

      setReviewStatus(
        "Please select a star rating."
      );

      return;

    }

    if (!reviewMessage.trim()) {

      setStatusType("error");

      setReviewStatus(
        "Please enter your review."
      );

      return;

    }

    setIsReviewSubmitting(true);

    try {

      const response = await fetch(
        `${API_URL}/reviews/`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({

            name: reviewName.trim(),

            rating: rating,

            message: reviewMessage.trim(),

          }),

        }
      );

      if (!response.ok) {

        const errorData = await response
          .json()
          .catch(() => ({}));

        console.error(
          "Review Error:",
          errorData
        );

        throw new Error(
          "Review submission failed"
        );

      }

      // GET SAVED REVIEW FROM BACKEND

      const newReview = await response.json();

      // IMMEDIATELY DISPLAY CUSTOMER REVIEW

      if (newReview.is_approved === true) {

        setReviews((previousReviews) => [

          newReview,

          ...previousReviews.filter(
            (review) => review.id !== newReview.id
          ),

        ]);

        setReviewsError("");

      }

      // CLEAR REVIEW FORM

      setReviewName("");

      setReviewMessage("");

      setRating(0);

      setHoverRating(0);

      // SUCCESS MESSAGE

      setStatusType("success");

      setReviewStatus(
        newReview.is_approved === true
          ? "Submitted Successfully!"
          : "Review submitted but not published."
      );

    } catch (error) {

      console.error(
        "Review Submission Error:",
        error
      );

      setStatusType("error");

      setReviewStatus(
        "Unable to submit your review. Please try again."
      );

    } finally {

      setIsReviewSubmitting(false);

    }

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

        {/* LEFT SIDE CONTACT INFORMATION */}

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
                maxLength={200}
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
                maxLength={254}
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
                  maxLength={20}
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
                  maxLength={200}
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


            {/* SEND MESSAGE BUTTON */}

            <button
              type="submit"
              className="contact-submit"
              disabled={isSubmitting}
            >

              {isSubmitting
                ? "Submitting..."
                : "Send Message"}

              <Send size={19} />

            </button>


            {/* SUBMISSION STATUS */}

            {status && (

              <p
                className="contact-status"
                role="status"
                style={{
                  color:
                    status ===
                    "Enquiry submitted successfully!"
                      ? "#15803d"
                      : "#dc2626",
                }}
              >

                {status}

              </p>

            )}

          </form>

        </div>

      </div>


      {/* GOOGLE MAPS AND CUSTOMER REVIEWS */}

      <div className="vrn-connect-section">

        {/* GOOGLE MAPS */}

        <div className="vrn-map-card">

          <div className="vrn-connect-heading">

            <div className="vrn-connect-icon">

              <MapPin size={25} />

            </div>

            <div>

              <span className="vrn-connect-label">

                VISIT OUR FACILITY

              </span>

              <h2>Find Our Location</h2>

            </div>

          </div>

          <p className="vrn-connect-description">

            Locate VRN Engineering and get directions
            to our manufacturing facility.

          </p>


          {/* GOOGLE MAP FRAME */}

          <div className="vrn-map-frame">

            <iframe
              title="VRN Engineering Location"
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

          </div>


          {/* MAP ADDRESS */}

          <div className="vrn-map-address">

            <MapPin size={19} />

            <div>

              <h4>VRN Engineering</h4>

              <p>

                Chinnavedampatti, Coimbatore,
                Tamil Nadu – 641047.

              </p>

            </div>

          </div>


          {/* START VOICE NAVIGATION BUTTON */}

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="vrn-directions-btn"
            aria-label="Open Google Maps for voice navigation"
          >

            <Navigation size={20} />

            <span>Start Voice Navigation</span>

            <Volume2 size={20} />

          </a>

        </div>


        {/* CUSTOMER REVIEW SECTION */}

        <div className="vrn-review-card">

          <div className="vrn-connect-heading">

            <div className="vrn-connect-icon">

              <MessageSquare size={25} />

            </div>

            <div>

              <span className="vrn-connect-label">

                YOUR FEEDBACK MATTERS

              </span>

              <h2>Customer Reviews</h2>

            </div>

          </div>

          <p className="vrn-connect-description">

            Share your experience with VRN Engineering.
            Your feedback helps us improve.

          </p>


          {/* REVIEW FORM */}

          <form
            className="vrn-review-form"
            onSubmit={handleReviewSubmit}
          >

            {/* REVIEW NAME */}

            <div className="vrn-review-field">

              <label htmlFor="reviewName">

                Your Name *

              </label>

              <input
                id="reviewName"
                type="text"
                placeholder="Enter your name"
                value={reviewName}
                onChange={(e) => {

                  setReviewName(e.target.value);

                  setReviewStatus("");

                }}
                maxLength={80}
                disabled={isReviewSubmitting}
                required
              />

            </div>


            {/* INTERACTIVE STAR RATING */}

            <div className="vrn-rating-section">

              <label>

                Rate Your Experience *

              </label>

              <div
                className="vrn-stars"
                onMouseLeave={() => setHoverRating(0)}
              >

                {[1, 2, 3, 4, 5].map((star) => (

                  <button
                    key={star}
                    type="button"
                    aria-label={`Rate ${star} out of 5`}
                    aria-pressed={rating === star}
                    disabled={isReviewSubmitting}
                    className={
                      star <= (hoverRating || rating)
                        ? "vrn-star active"
                        : "vrn-star"
                    }
                    onMouseEnter={() =>
                      setHoverRating(star)
                    }
                    onClick={() => {

                      setRating(star);

                      setReviewStatus("");

                    }}
                  >

                    <Star
                      size={32}
                      strokeWidth={1.6}
                    />

                  </button>

                ))}

              </div>

              <span className="vrn-rating-text">

                {[
                  "Select your rating",
                  "Poor",
                  "Fair",
                  "Good",
                  "Very Good",
                  "Excellent",
                ][hoverRating || rating]}

              </span>

            </div>


            {/* REVIEW MESSAGE */}

            <div className="vrn-review-field">

              <label htmlFor="reviewMessage">

                Your Review *

              </label>

              <textarea
                id="reviewMessage"
                rows="4"
                placeholder="Write about your experience..."
                value={reviewMessage}
                onChange={(e) => {

                  setReviewMessage(e.target.value);

                  setReviewStatus("");

                }}
                maxLength={1000}
                disabled={isReviewSubmitting}
                required
              />

            </div>


            {/* SUBMIT REVIEW BUTTON */}

            <button
              type="submit"
              className="vrn-review-submit"
              disabled={
                isReviewSubmitting || reviewsLoading
              }
            >

              {isReviewSubmitting
                ? "Submitting..."
                : "Submit Review"}

              <Send size={18} />

            </button>


            {/* SUCCESS AND ERROR MESSAGE */}

            {reviewStatus && (

              <div
                className={`vrn-review-status ${statusType}`}
                role={
                  statusType === "error"
                    ? "alert"
                    : "status"
                }
              >

                {statusType === "success" ? (

                  <CheckCircle
                    size={27}
                    strokeWidth={2}
                  />

                ) : (

                  <AlertCircle
                    size={24}
                    strokeWidth={2}
                  />

                )}

                <div>

                  <strong>

                    {reviewStatus}

                  </strong>

                  {statusType === "success" &&
                    reviewStatus ===
                    "Submitted Successfully!" && (

                    <p>

                      Thank you for your feedback.
                      Your review has been published
                      successfully.

                    </p>

                  )}

                </div>

              </div>

            )}

          </form>


          {/* GOOGLE LINK */}

          <div className="vrn-google-divider">

            <span />

            OR

            <span />

          </div>

          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="vrn-google-review-btn"
          >

            <span className="vrn-google-letter">

              G

            </span>

            Find Us on Google

            <ArrowUpRight size={17} />

          </a>

        </div>

      </div>


      {/* REVIEW LOADING STATUS */}

      {reviewsLoading && (

        <p
          role="status"
          style={{
            textAlign: "center",
            padding: "20px",
          }}
        >

          Loading customer reviews...

        </p>

      )}


      {/* REVIEW FETCH ERROR */}

      {reviewsError && (

        <p
          role="alert"
          style={{
            textAlign: "center",
            padding: "20px",
            color: "#dc2626",
          }}
        >

          {reviewsError}

        </p>

      )}


      {/* DISPLAY CUSTOMER REVIEWS */}

      {reviews.length > 0 && (

        <div className="vrn-feedback-section">

          <span className="vrn-connect-label">

            CUSTOMER FEEDBACK

          </span>

          <h2>What Our Customers Say</h2>

          <div className="vrn-feedback-grid">

            {reviews.map((review) => (

              <article
                className="vrn-feedback-card"
                key={review.id}
              >

                <div className="vrn-feedback-user">

                  <div className="vrn-avatar">

                    {review.name.charAt(0).toUpperCase()}

                  </div>

                  <div>

                    <h4>{review.name}</h4>

                    <span>

                      {new Date(
                        review.created_at
                      ).toLocaleDateString("en-IN")}

                    </span>

                  </div>

                </div>


                {/* REVIEW STAR RATING */}

                <div className="vrn-feedback-stars">

                  {[1, 2, 3, 4, 5].map((star) => (

                    <Star
                      key={star}
                      size={17}
                      fill={
                        star <= review.rating
                          ? "#e9ae28"
                          : "none"
                      }
                      color={
                        star <= review.rating
                          ? "#e9ae28"
                          : "#cbd5e1"
                      }
                    />

                  ))}

                </div>

                <p>{review.message}</p>

              </article>

            ))}

          </div>

        </div>

      )}

    </section>

  );

}

export default Contact;
