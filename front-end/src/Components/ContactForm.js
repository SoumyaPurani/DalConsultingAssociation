import React, { useState } from "react";
import '../App.css';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const [status, setStatus] = useState("");
    const [statusType, setStatusType] = useState("");

  // Dynamic API URL based on environment
  const API_URL =
    process.env.NODE_ENV === "production"
      ? process.env.REACT_APP_API_URL_PRODUCTION
      : process.env.REACT_APP_API_URL_LOCAL;

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatusType("loading");
        setStatus("Processing...");

        try {
            const response = await fetch(`${API_URL}/api/contact-forms`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ data: formData })
            });

            if (!response.ok) {
                throw new Error(`Strapi Error: ${response.status}`);
            }

            const subject = "New Contact Form Submission";
            const body = `
                Name: ${formData.name}
                Email: ${formData.email}
                
                Message:
                ${formData.message}
            `;

            window.location.href = `mailto:dca@dal.ca?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

            setFormData({ name: '', email: '', message: '' });
            setStatus("Message saved and email draft opened!");
            setStatusType("success");

        } catch (error) {
            console.error('Error:', error);
            setStatus(`Error: ${error.message}`);
            setStatusType("error");
        }
    };

    return (
        <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                    />
                    <label htmlFor="name">Name</label>
                </div>

                <div className="form-group">
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Your email"
                        required
                    />
                    <label htmlFor="email">Email</label>
                </div>

                <div className="form-group">
                    <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Your message"
                        rows="4"
                        required
                    />
                    <label htmlFor="message">Message</label>
                </div>

                <div className="form-button-container">
                    <button
                        type="submit"
                        className="form-button"
                        disabled={statusType === "loading"}
                    >
                        {statusType === "loading" ? "Processing..." : "Send Message"}
                    </button>
                </div>

                {status && (
                    <p className={`status-message ${statusType}`}>
                        {status}
                    </p>
                )}
            </form>
        </div>
    );
};

export default ContactForm;