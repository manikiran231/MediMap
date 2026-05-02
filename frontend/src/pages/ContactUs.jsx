import { useState } from "react";
import "../styles/StaticPages.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ContactUs = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setForm({ name: "", email: "", message: "" });

    setTimeout(() => {
      setSuccess(false);
    }, 4000);
  };

  return (
    <>
      <Navbar />
      <div className="page-container">
        <div className="page-card">
          <h1 className="page-title">Contact MediMap</h1>

          <p className="page-text">
            We value communication, collaboration, and innovation. Whether you
            are a user, pharmacy owner, healthcare professional, or potential
            partner — we would love to hear from you.
          </p>

          <p className="page-text">
            MediMap is continuously evolving, and your suggestions, feedback,
            and ideas help us improve our platform and shape future
            advancements in digital healthcare accessibility.
          </p>

          <div className="info-grid">

            <div className="info-card">
              <h3>🤝 Collaborations</h3>
              <p>
                We are open to partnerships with pharmacies, healthcare
                providers, medical distributors, and technology innovators who
                share our mission of improving medicine accessibility.
              </p>
            </div>

            <div className="info-card">
              <h3>💡 Suggestions & Feedback</h3>
              <p>
                Your feedback drives our innovation. If you have ideas for new
                features, improvements, or future enhancements, we encourage
                you to share them with us.
              </p>
            </div>

            <div className="info-card">
              <h3>🚀 Future Advancements</h3>
              <p>
                We are working towards AI-driven medicine recommendations,
                smarter pharmacy analytics, and enhanced real-time inventory
                systems to further strengthen our ecosystem.
              </p>
            </div>

          </div>

          <h2 style={{ marginTop: "40px" }}>Send Us a Message</h2>

          {success && (
            <div className="success-message">
              ✅ Your message has been sent successfully. Our team will get back to you shortly.
            </div>
          )}

          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              required
            />

            <textarea
              placeholder="Write your message, collaboration proposal, or suggestion..."
              rows="5"
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
              required
            />

            <button type="submit">Send Message</button>
          </form>

          <div className="contact-info">
            <h3>Reach Us Directly</h3>
            <p><strong>Email:</strong> support@medimap.com</p>
            <p><strong>Phone:</strong> +91 98765 43210</p>
            <p><strong>Location:</strong> India</p>
          </div>

        </div>
      </div>
      <Footer />
    </>
  );
};

export default ContactUs;