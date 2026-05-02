import "../styles/StaticPages.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const AboutUs = () => {
  return (
    <>
      <Navbar />
      <div className="page-container">
        <div className="page-card">
          <h1 className="page-title">About MediMap</h1>

          <p className="page-text">
            MediMap is a digital healthcare connectivity platform built to
            bridge the gap between patients and pharmacies. In urgent
            situations and everyday healthcare needs, finding the right
            medicine at the right time can be stressful. MediMap simplifies
            that process by enabling users to discover nearby pharmacies,
            explore store details, and check medicine availability efficiently.
          </p>

          <p className="page-text">
            Our platform combines location intelligence, real-time data, and
            intuitive user experience design to create a seamless medicine
            discovery ecosystem. Whether it's a late-night emergency or a
            routine prescription refill, MediMap ensures that access to
            essential medicines is never complicated.
          </p>

          <div className="info-grid">

            <div className="info-card">
              <h3>🎯 Our Mission</h3>
              <p>
                To enhance healthcare accessibility by connecting individuals
                with verified pharmacies through a reliable, fast, and
                user-friendly digital platform.
              </p>
            </div>

            <div className="info-card">
              <h3>🌍 Our Vision</h3>
              <p>
                To become a trusted healthcare technology solution that
                digitally empowers pharmacies and improves community-level
                access to medicines worldwide.
              </p>
            </div>

            <div className="info-card">
              <h3>🚀 What We Offer</h3>
              <p>
                Real-time pharmacy listings, intelligent medicine search,
                location-based recommendations, and pharmacy profile
                management tools for store owners.
              </p>
            </div>

            <div className="info-card">
              <h3>🔐 Trust & Reliability</h3>
              <p>
                We prioritize data security, verified pharmacy listings, and
                responsible medical guidance. MediMap is designed to support,
                not replace, professional medical advice.
              </p>
            </div>

            <div className="info-card">
              <h3>🤝 For Pharmacy Owners</h3>
              <p>
                MediMap provides store owners with a digital dashboard to
                manage inventory, showcase medicine availability, and improve
                visibility within their local communities.
              </p>
            </div>

            <div className="info-card">
              <h3>💡 Innovation Driven</h3>
              <p>
                By integrating smart search systems and AI-powered assistance
                through MediBot, we are building a future-ready healthcare
                discovery platform.
              </p>
            </div>

          </div>

          <div className="page-highlight">
            <h3>Our Commitment</h3>
            <p>
              At MediMap, we believe healthcare accessibility is a necessity,
              not a privilege. Our goal is to simplify medicine discovery,
              reduce emergency stress, and empower communities with
              technology-driven healthcare solutions.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AboutUs;