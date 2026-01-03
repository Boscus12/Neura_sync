import React, { useState, useEffect } from 'react';
import './HomePage.css';
import { useModal } from '../context/ModalContext';
// Once you have an image, import it like this:
// import heroImage from '../assets/images/hero-bg.jpg';

// Then you can use inline styles for the hero section:
/*
<section className="hero-section" style={{
    background: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${heroImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center'
}}>
*/

const heroSlides = [
    {
        image: 'https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?auto=format&fit=crop&q=80',
        title: 'Your Mental Health Matters',
        description: 'Professional support for your mental well-being journey'
    },
    {
        image: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&q=80',
        title: 'Professional Care & Support',
        description: 'Expert therapists ready to help you thrive'
    },
    {
        image: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&q=80',
        title: 'Begin Your Healing Journey',
        description: 'Personalized therapy sessions tailored to your needs'
    },
    {
        image: 'https://images.unsplash.com/photo-1470116945706-e6bf5d5a53ca?auto=format&fit=crop&q=80',
        title: 'Safe Space for Growth',
        description: 'Confidential and compassionate mental health care'
    }
];

const HomePage = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [showContactForm, setShowContactForm] = useState(false);
    const { openLoginModal } = useModal();

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        }, 4000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                {heroSlides.map((slide, index) => (
                    <div
                        key={index}
                        className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
                        style={{
                            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${slide.image})`
                        }}
                    >
                        <div className="hero-content">
                            <h1>{slide.title}</h1>
                            <p>{slide.description}</p>
                            <button 
                                className="cta-button"
                                onClick={openLoginModal}
                                aria-label="Book a consultation"
                            >
                                <span>Book a Consultation</span>
                            </button>
                        </div>
                    </div>
                ))}
                <div className="slide-indicators">
                    {heroSlides.map((_, index) => (
                        <button
                            key={index}
                            className={`slide-dot ${index === currentSlide ? 'active' : ''}`}
                            onClick={() => setCurrentSlide(index)}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </section>

            {/* Services Section */}
            <section className="services-section">
                <h2>Our Mental Health Services</h2>
                <div className="card-container">
                    <div className="service-card">
                        <div className="card-icon">🧠</div>
                        <h3>Individual Therapy</h3>
                        <p>One-on-one sessions with licensed therapists in a safe, confidential environment.</p>
                    </div>
                    <div className="service-card">
                        <div className="card-icon">👥</div>
                        <h3>Group Therapy</h3>
                        <p>Supportive group sessions focused on shared experiences and mutual growth.</p>
                    </div>
                    <div className="service-card">
                        <div className="card-icon">🏠</div>
                        <h3>Online Counseling</h3>
                        <p>Convenient virtual sessions from the comfort of your home.</p>
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="features-section">
                <h2>Why Choose Us</h2>
                <div className="features-grid">
                    <div className="feature-item">
                        <span className="feature-icon">✓</span>
                        <h3>Licensed Professionals</h3>
                        <p>Experienced and certified mental health specialists</p>
                    </div>
                    <div className="feature-item">
                        <span className="feature-icon">🔒</span>
                        <h3>Confidential Care</h3>
                        <p>Your privacy is our top priority</p>
                    </div>
                    <div className="feature-item">
                        <span className="feature-icon">💝</span>
                        <h3>Personalized Approach</h3>
                        <p>Treatment plans tailored to your needs</p>
                    </div>
                    <div className="feature-item">
                        <span className="feature-icon">📱</span>
                        <h3>24/7 Support</h3>
                        <p>Always here when you need us</p>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="testimonials-section">
                <h2>Therapist Memories</h2>
                <div className="testimonial-container">
                    <div className="testimonial-card">
                        <div className="testimonial-profile">
                            <img 
                                src="/assets/images/dr-ramirez.png"
                                alt="Dr. Ramirez" 
                                className="profile-image"
                            />
                            <h4> Doctor Ramirez M.</h4>
                        </div>
                        <p>"The support I offered transformed life of many people.Here, the therapists are compassionate and truly understanding."</p>
                    </div>
                    <div className="testimonial-card">
                        <div className="testimonial-profile">
                            <img 
                                src="/assets/images/dr-sharma.png"
                                alt="Dr. Sharma" 
                                className="profile-image"
                            />
                            <h4>Doctor Sharma R.</h4>
                        </div>
                        <p>"Professional, caring, and effective. The online sessions fit perfectly into my busy schedule."</p>
                    </div>
                </div>
            </section>

            {/* Emergency Contact Section */}
            <section className="emergency-section">
                <div className="emergency-content">
                    <h2>Need Immediate Help?</h2>
                    <p>If you're in crisis, we're here 24/7 to help you.</p>
                    <div className="emergency-contacts">
                        <a href="tel:112" className="emergency-button">Emergency: 112</a>
                        <a href="tel:+250 788 469 844" className="hotline-button">Crisis Hotline: +250 788 469 844</a>
                    </div>
                </div>
            </section>

            {/* Contact Form Section */}
            <section className="contact-section">
                <h2>Get in Touch</h2><br></br>
                <div className="contact-container">
                    {!showContactForm ? (
                        <button 
                            className="send-message-btn"
                            onClick={() => setShowContactForm(true)}
                        >
                            Send Message
                        </button>
                    ) : (
                        <form className="contact-form">
                            <input type="text" placeholder="Your Name" required />
                            <input type="email" placeholder="Email Address" required />
                            <textarea placeholder="How can we help you?" required></textarea>
                            <button type="submit" className="submit-button">Send Message</button>
                        </form>
                    )}
                </div>
            </section>

        </div>
    );
};

export default HomePage; 