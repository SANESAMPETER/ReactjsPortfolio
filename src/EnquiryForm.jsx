import React, { useState } from "react";
import emailjs from "emailjs-com";
import "./EnquiryForm.css";

const EnquiryForm = () => {
  const [formData, setFormData] = useState({
    user_name: "",
    user_email: "",
    message: ""
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.user_name || !formData.user_email || !formData.message) {
      setStatus("Please complete all fields.");
      return;
    }

    setStatus("Sending...");

    try {
      const result = await emailjs.send(
        "service_u7dmcgo",              // your Service ID
        "template_arnbnh3",        // your Template ID
        formData,
        "kpjEpPmy6TrOMKl13"          // your Public Key
      );

      console.log("Email sent:", result.text);
      setStatus("Message sent successfully!");
      setFormData({ user_name: "", user_email: "", message: "" });
    } catch (error) {
      console.error("Email send failed:", error);
      setStatus("Failed to send. Try again later.");
    }
  };

  return (
  <div className="page-wrapper">
    <div className="enquiry-card">
      <h2>Let’s Talk 👋</h2>
      <p className="subtitle">
        Have a question or project in mind? Send us a message.
      </p>

      {status && (
        <div className={`status-message ${status.includes("successfully") ? "success" : "error"}`}>
          {status}
        </div>
      )}

      <form className="enquiry-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            name="user_name"
            value={formData.user_name}
            onChange={handleChange}
            placeholder="Your Name"
          />
        </div>

        <div className="form-group">
          <input
            type="email"
            name="user_email"
            value={formData.user_email}
            onChange={handleChange}
            placeholder="Your Email"
          />
        </div>

        <div className="form-group">
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your Message"
          />
        </div>

        <button type="submit" className="submit-btn">
          Send Message
        </button>
      </form>
    </div>
  </div>
);
};

export default EnquiryForm;