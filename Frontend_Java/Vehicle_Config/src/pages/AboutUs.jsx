import React from "react";
import "../Styles/AboutUs.css"; // CSS import

function AboutUs() {
  const team = [
    {
      name: "Tejas",
      role: "Lead Developer",
      bio: "Specializes in React and IoT systems, blending digital interfaces with smart automation.",
    },
    {
      name: "Jaydeep",
      role: "UI/UX Designer",
      bio: "Crafts intuitive user journeys and responsive layouts for seamless experiences.",
    },
    {
      name: "Rohit",
      role: "Product Manager",
      bio: "Drives strategy and ensures alignment between user needs and technical execution.",
    },
  ];

  const timeline = [
    {
      year: "2023",
      event: "Conceptualized CarVisionX with a focus on user-centric vehicle configuration.",
    },
    {
      year: "2024",
      event: "Launched MVP with segment selection, feature customization, and vendor integration.",
    },
    {
      year: "2025",
      event: "Expanded platform with PDF generation, smart filters, and real-time inventory sync.",
    },
  ];

  return (
    // main container
    <div className="about-container">
      {/* content wrapper */}
      <div className="about-content">
        
        {/* title */}
        <h1 className="about-title">About Us</h1>

        {/* intro section */}
        <div className="about-intro">
          <p>
            <strong>CarVisionX</strong> is a forward-thinking automotive platform dedicated to simplifying the vehicle selection and configuration process for customers and vendors alike.
          </p>
          <p>
            We believe that buying a car should be as exciting and personalized as driving one. That’s why we’ve built a system that empowers users to explore, configure, and confirm their ideal vehicle with just a few clicks.
          </p>
          <p>
            Our team combines deep expertise in web development, user experience design, and automotive systems to deliver a platform that’s both powerful and easy to use.
          </p>
        </div>

        {/* team section */}
        <h2 className="section-title">👥 Meet the Team</h2>
        <div className="team-section">
          {team.map((member, index) => (
            <div key={index} className="team-card">
              <h3>{member.name}</h3>
              <p className="team-role">{member.role}</p>
              <p>{member.bio}</p>
            </div>
          ))}
        </div>

        {/* timeline section */}
        <h2 className="section-title">📅 Our Journey</h2>
        <div className="timeline-section">
          {timeline.map((item, index) => (
            <p key={index}>
              <strong>{item.year}:</strong> {item.event}
            </p>
          ))}
        </div>

        {/* contact section */}
        <h2 className="section-title">📞 Contact Us</h2>
        <div className="contact-section">
          <p><strong>📧 Email:</strong> <a href="mailto:jadhavtejas1975@gmail.com?subject=Hello%20i%20want%20To%20buy&body=Write%20Your%20Subject%20Here">JadhavTejas@gmail.com</a></p>
          <p><strong>📍 Location:</strong> Mumbai, India</p>
          <p><strong>📞 Phone:</strong> +91 9322781702</p>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
