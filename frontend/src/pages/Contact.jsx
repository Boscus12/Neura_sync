import React from 'react';
import './Contact.css';

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        // Add form submission logic here
    };

    return (
        <div className="contact-page">
            {/* Medium-sized Hero Section */}
            <section className="contact-hero">
                <h1>Get in Touch</h1>
                <p>We're here to support your mental health journey</p>
            </section>

            <div className="contact-container">
                {/* Compact Contact Cards */}
                <section className="contact-info-section">
                    <div className="info-grid">
                        <div className="info-card primary">
                            <span role="img" aria-label="Phone">📞</span>
                            <h3>Call Us</h3>
                            <p>+250 788 469 844</p>
                            <small>24/7 Support Available</small>
                        </div>

                        <div className="info-card secondary">
                            <span role="img" aria-label="Email">✉️</span>
                            <h3>Email Us</h3>
                            <p>support@neurasync.com</p>
                            <small>Response within 24h</small>
                        </div>

                        <div className="info-card tertiary">
                            <span role="img" aria-label="Location">📍</span>
                            <h3>Visit Us</h3>
                            <p>123 Mental Health Street</p>
                            <small>Kigali City, WC 12345</small>
                        </div>
                    </div>
                </section>

                {/* Compact Contact Form */}
                <section className="contact-form-section">
                    <form onSubmit={handleSubmit} className="contact-form">
                        <h2>Send a Message</h2>
                        <div className="form-grid">
                            <div className="form-row">
                                <input 
                                    type="text" 
                                    placeholder="Your Name"
                                    required 
                                />
                                <input 
                                    type="email" 
                                    placeholder="Email Address"
                                    required 
                                />
                            </div>
                            <select required>
                                <option value="">Select Service</option>
                                <option value="therapy">Individual Therapy</option>
                                <option value="counseling">Online Counseling</option>
                                <option value="crisis">Crisis Support</option>
                            </select>
                            <textarea 
                                placeholder="How can we help you?"
                                rows="4"
                                required
                            ></textarea>
                            <button type="submit" className="submit-btn">
                                Send Message <span>➜</span>
                            </button>
                        </div>
                    </form>
                </section>

                {/* Compact Emergency Section */}
                <section className="emergency-section">
                    <div className="emergency-content">
                        <span role="img" aria-label="Emergency">🆘</span>
                        <h2>Need Urgent Help?</h2>
                        <div className="emergency-buttons">
                            <a href="tel:112" className="emergency-btn">
                                Emergency: 112
                            </a>
                            <a href="tel:+250 788 469 844" className="crisis-btn">
                                Crisis Hotline
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Contact; 