import { useState } from "react";
import axios from "axios";
import "../styles/chatbot.css";

const MediBot = ({ isOpen, onClose }) => {
  const [symptoms, setSymptoms] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!symptoms.trim()) return;

    const userMessage = { type: "user", text: symptoms };
    setMessages((prev) => [...prev, userMessage]);
    setSymptoms("");
    setLoading(true);

    try {
      const response = await axios.post("http://localhost:5000/api/medibot", {
        symptoms: symptoms,
      });

      if (response.data.success) {
        const botMessage = {
          type: "bot",
          suggestions: response.data.suggestions,
          disclaimer: response.data.disclaimer,
        };
        setMessages((prev) => [...prev, botMessage]);
      }
    } catch (error) {
      const errorMessage = {
        type: "bot",
        text: error.response?.data?.message || "Failed to get suggestions",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="chatbot-overlay" onClick={onClose}>
      <div className="chatbot-modal" onClick={(e) => e.stopPropagation()}>
        <div className="chatbot-header">
          <div>
            <h3>🤖 MediBot Assistant</h3>
            <p>Describe your symptoms</p>
          </div>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="chatbot-messages">
          {messages.length === 0 && (
            <div className="welcome-message">
              <p>👋 Hello! I'm MediBot.</p>
              <p>Tell me your symptoms and I'll suggest medicines.</p>
            </div>
          )}

          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.type}`}>
              {msg.type === "user" ? (
                <p>{msg.text}</p>
              ) : msg.suggestions ? (
                <div>
                  <p className="bot-intro">Here are some medicine suggestions:</p>
                  <ul className="suggestions-list">
                    {msg.suggestions.map((med, i) => (
                      <li key={i}>{med}</li>
                    ))}
                  </ul>
                  <p className="disclaimer">{msg.disclaimer}</p>
                </div>
              ) : (
                <p>{msg.text}</p>
              )}
            </div>
          ))}

          {loading && (
            <div className="message bot typing">
              <span className="typing-dot"></span>
              <span className="typing-dot"></span>
              <span className="typing-dot"></span>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="chatbot-input-form">
          <input
            type="text"
            placeholder="Describe your symptoms..."
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            className="chatbot-input"
            disabled={loading}
          />
          <button type="submit" className="send-btn" disabled={loading || !symptoms.trim()}>
            ➤
          </button>
        </form>
      </div>
    </div>
  );
};

export default MediBot;
