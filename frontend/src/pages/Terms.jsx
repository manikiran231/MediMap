import "../styles/StaticPages.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Terms = () => {
  return (
    <>
      <Navbar />
      <div className="page-container">
        <div className="page-card">
          <h1 className="page-title">Terms & Conditions</h1>

          <p className="page-text">
            Welcome to MediMap. By accessing or using our platform, you agree
            to comply with and be bound by the following Terms and Conditions.
            Please read them carefully before using our services.
          </p>

          <h3>1. Use of Services</h3>
          <p className="page-text">
            MediMap provides pharmacy discovery, medicine availability
            information, and digital tools for pharmacy owners. The platform
            is intended for informational purposes only and does not replace
            professional medical advice, diagnosis, or treatment.
          </p>

          <h3>2. User Responsibilities</h3>
          <p className="page-text">
            Users agree to provide accurate information when registering or
            submitting inquiries. Any misuse of the platform, including false
            listings or fraudulent activity, may result in account suspension.
          </p>

          <h3>3. Pharmacy Listings</h3>
          <p className="page-text">
            MediMap displays pharmacy details and medicine availability based
            on data provided by store owners or third-party services. We do
            not guarantee real-time stock accuracy and recommend confirming
            availability directly with the pharmacy.
          </p>

          <h3>4. Limitation of Liability</h3>
          <p className="page-text">
            MediMap is not liable for medical decisions, incorrect inventory
            data, delays, or service interruptions. Users are encouraged to
            consult licensed healthcare professionals for medical advice.
          </p>

          <h3>5. Intellectual Property</h3>
          <p className="page-text">
            All content, branding, logos, and software on MediMap are the
            intellectual property of MediMap and may not be copied or reused
            without written permission.
          </p>

          <h3>6. Modifications</h3>
          <p className="page-text">
            We reserve the right to update these Terms at any time. Continued
            use of the platform constitutes acceptance of revised terms.
          </p>

          <div className="page-highlight">
            <p>
              If you have questions regarding these Terms, please contact us
              at support@medimap.com.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Terms;