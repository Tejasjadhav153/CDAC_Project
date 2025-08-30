import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/Home.css"; // external CSS import

// Car background images for slideshow
const carImages = [
  "/home/n7.jpg",
  "/home/n6.webp",
  "/home/n2.webp",
  "/home/n3.jpg",
  "/home/n4.jpg",
];

// Partner brands list
const partners = [
  { name: "BMW", logo: "/logos/bmw.png", info: "BMW is a German luxury vehicle manufacturer known for performance and innovation." },
  { name: "Tata Motors", logo: "/logos/tata.png", info: "Tata Motors is an Indian automotive giant producing cars, trucks, and electric vehicles." },
  { name: "Hyundai", logo: "/logos/hyundai.png", info: "Hyundai is a South Korean company recognized for reliable and affordable vehicles." },
  { name: "Mahindra", logo: "/logos/mahindra.png", info: "Mahindra is a leading Indian manufacturer of SUVs, tractors, and electric mobility solutions." },
  { name: "Mercedes-Benz", logo: "/logos/mercedes.png", info: "Mercedes-Benz is a global icon of luxury, engineering, and automotive excellence." },
  { name: "Toyota", logo: "/logos/toyota.png", info: "Toyota is a globally renowned Japanese automaker known for its reliability, innovation, and hybrid technology." },
];

// Top selling models with slideshow
const topModelSlides = [
  ["/images/bmw-x5.jpg", "/images/bmw-x5-interior.jpg"],
  ["/images/thar.jpg", "/images/thar-interior.jpg"],
  ["/images/XEV.png", "/images/XEV_interior.jpg"],
];
const topModelInfo = [
  { name: "BMW X5", description: "A luxury SUV with powerful performance and elegant design." },
  { name: "Mahindra Thar", description: "A rugged off-roader built for adventure and durability." },
  { name: "Mahindra XEV 9V", description: "An electric SUV with futuristic features and AI-assisted driving." },
];

// Corporate customers
const bulkBuyers = [
  "Reliance Fleet Services",
  "Amazon Logistics India",
  "Indian Army Transport Division",
];

// Customer reviews
const customerReviews = [
  { name: "Rajeev from Reliance", comment: "The vehicles are reliable and economical for our fleet. Great service!" },
  { name: "Anita from Amazon Logistics", comment: "Delivery operations became smoother with their electric vans." },
  { name: "Colonel Sharma, Indian Army", comment: "The durability and performance exceed expectations in harsh terrain." },
];

function Home() {
  // State management
  const [currentImage, setCurrentImage] = useState(0); // background slideshow
  const [selectedPartner, setSelectedPartner] = useState(null); // hovered partner
  const [hoveredModelIndex, setHoveredModelIndex] = useState(null); // hovered top model
  const [slideshowIndex, setSlideshowIndex] = useState(0); // slideshow of model
  const [currentReview, setCurrentReview] = useState(0); // customer review carousel

  const hoverTimeout = useRef(null);
  const slideshowTimer = useRef(null);
  const navigate = useNavigate();

  // Background slideshow rotation
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % carImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Partner hover handlers
  const handleMouseEnter = (partner) => {
    hoverTimeout.current = setTimeout(() => {
      setSelectedPartner(partner);
    }, 250);
  };
  const handleMouseLeave = () => {
    clearTimeout(hoverTimeout.current);
    setSelectedPartner(null);
  };

  // Top model slideshow handlers
  const startSlideshow = (index) => {
    setHoveredModelIndex(index);
    setSlideshowIndex(0);
    slideshowTimer.current = setInterval(() => {
      setSlideshowIndex((prev) => (prev + 1) % topModelSlides[index].length);
    }, 1000);
  };
  const stopSlideshow = () => {
    clearInterval(slideshowTimer.current);
    setHoveredModelIndex(null);
    setSlideshowIndex(0);
  };

  return (
    <div className="home-container">
      {/* Hero section with background slideshow + CTA */}
      <div
        className="hero-section"
        style={{ backgroundImage: `url(${carImages[currentImage]})` }}
      >
        <div className="hero-overlay"></div>
        <button className="hero-button" onClick={() => navigate("/welcome")}>
          Explore Your Dream Cars
        </button>
      </div>

      {/* Collaboration section */}
      <div className="collaboration-section">
        <h1 className="section-title">Our Collaboration</h1>
        <div className="partners-grid">
          {partners.map((partner) => {
            const isSelected = selectedPartner?.name === partner.name;
            return (
              <div
                key={partner.name}
                className={`partner-card ${isSelected ? "selected" : ""}`}
                onMouseEnter={() => handleMouseEnter(partner)}
                onMouseLeave={handleMouseLeave}
              >
                <img src={partner.logo} alt={partner.name} className="partner-logo" />
                <div className="partner-name">{partner.name}</div>
                {isSelected && <div className="partner-info">{partner.info}</div>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Top selling models */}
      <div className="top-models-section">
        <h1 className="section-title">Our Top Selling Model of this Year</h1>
        <div className="models-grid">
          {topModelSlides.map((images, index) => (
            <img
              key={index}
              src={hoveredModelIndex === index ? images[slideshowIndex] : images[0]}
              alt={`Top Model ${index + 1}`}
              className={`model-image ${
                hoveredModelIndex === index ? "hovered" : ""
              }`}
              onMouseEnter={() => startSlideshow(index)}
              onMouseLeave={stopSlideshow}
            />
          ))}
        </div>
        <div className="model-info">
          {hoveredModelIndex !== null ? (
            <>
              <h2>{topModelInfo[hoveredModelIndex].name}</h2>
              <p>{topModelInfo[hoveredModelIndex].description}</p>
            </>
          ) : (
            <>
              <h2>About Our Company</h2>
              <p>
                We are a leading automotive brand committed to innovation,
                sustainability, and customer satisfaction. Our journey spans
                decades of excellence in design, engineering, and global
                partnerships.
              </p>
            </>
          )}
        </div>
      </div>

      {/* Customers & reviews */}
      <div className="customers-section">
        <h1 className="section-title">Our Happy Customers</h1>
        <p className="customers-intro">
          Our vehicles are chosen by leading organizations for their reliability,
          performance, and value. Here are some of our proud partners:
        </p>
        <div className="buyers-grid">
          {bulkBuyers.map((buyer, index) => (
            <div key={index} className="buyer-card">
              {buyer}
            </div>
          ))}
        </div>

        <h2 className="reviews-title">Customer Reviews</h2>
        <div className="reviews-carousel">
          <button
            className="review-btn"
            onClick={() =>
              setCurrentReview((prev) =>
                prev === 0 ? customerReviews.length - 1 : prev - 1
              )
            }
          >
            &#8592;
          </button>
          <div className="review-card">
            <p className="review-text">“{customerReviews[currentReview].comment}”</p>
            <p className="review-author">— {customerReviews[currentReview].name}</p>
          </div>
          <button
            className="review-btn"
            onClick={() =>
              setCurrentReview((prev) =>
                prev === customerReviews.length - 1 ? 0 : prev + 1
              )
            }
          >
            &#8594;
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
