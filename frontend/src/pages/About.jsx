import React from 'react';
import './About.css';

const About = () => {
    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="about-hero">
                <h1>About Neura Sync</h1>
                <p>Empowering Mental Health Through Innovation and Compassion</p>
            </section>

            <div className="about-container">
                {/* Mission and Vision */}
                <section className="mission-vision-section">
                    <div className="section-content">
                        <h2>Our Mission & Vision</h2>
                        <div className="mission-vision-grid">
                            <div className="mission-card">
                                <span role="img" aria-label="Mission">🎯</span>
                                <h3>Our Mission</h3>
                                <p>To make quality mental healthcare accessible to everyone through innovative technology and compassionate care. We strive to break down barriers and stigma surrounding mental health.</p>
                            </div>
                            <div className="vision-card">
                                <span role="img" aria-label="Vision">🌟</span>
                                <h3>Our Vision</h3>
                                <p>A world where mental health support is readily available, understood, and embraced by all. We envision technology bridging the gap between people and mental healthcare.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Who We Are */}
                <section className="who-we-are-section">
                    <div className="section-content">
                        <h2>Who We Are</h2>
                        <div className="team-description">
                            <p>Neura Sync is a team of dedicated mental health professionals, technologists, and advocates working together to revolutionize mental healthcare delivery. Founded in 2024, we combine clinical expertise with cutting-edge technology to provide comprehensive mental health support.</p>
                            <div className="team-stats">
                                <div className="stat-item">
                                    <span className="stat-number">50+</span>
                                    <span className="stat-label">Licensed Therapists</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-number">1000+</span>
                                    <span className="stat-label">Clients Served</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-number">24/7</span>
                                    <span className="stat-label">Support Available</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* What We Offer */}
                <section className="services-section">
                    <div className="section-content">
                        <h2>What We Offer</h2>
                        <div className="services-grid">
                            <div className="service-item">
                                <span role="img" aria-label="Individual">👤</span>
                                <h3>Individual Therapy</h3>
                                <p>Personalized one-on-one sessions with licensed therapists</p>
                            </div>
                            <div className="service-item">
                                <span role="img" aria-label="Group">👥</span>
                                <h3>Group Support</h3>
                                <p>Therapeutic group sessions for shared healing</p>
                            </div>
                            <div className="service-item">
                                <span role="img" aria-label="Crisis">🆘</span>
                                <h3>Crisis Support</h3>
                                <p>24/7 emergency mental health assistance</p>
                            </div>
                            <div className="service-item">
                                <span role="img" aria-label="Resources">📚</span>
                                <h3>Self-Help Resources</h3>
                                <p>Comprehensive mental wellness materials</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Our Values */}
                <section className="values-section">
                    <div className="section-content">
                        <h2>Our Values</h2>
                        <div className="values-grid">
                            <div className="value-card">
                                <span role="img" aria-label="Compassion">💝</span>
                                <h3>Compassion</h3>
                                <p>We approach every interaction with empathy and understanding</p>
                            </div>
                            <div className="value-card">
                                <span role="img" aria-label="Innovation">💡</span>
                                <h3>Innovation</h3>
                                <p>Continuously improving our services through technology</p>
                            </div>
                            <div className="value-card">
                                <span role="img" aria-label="Accessibility">🌍</span>
                                <h3>Accessibility</h3>
                                <p>Making mental health support available to everyone</p>
                            </div>
                            <div className="value-card">
                                <span role="img" aria-label="Excellence">⭐</span>
                                <h3>Excellence</h3>
                                <p>Maintaining the highest standards in mental healthcare</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Call to Action */}
                <section className="about-cta">
                    <h2>Ready to Start Your Journey?</h2>
                    <p>Take the first step towards better mental health today</p>
                    <button className="cta-button">Get Started Now</button>
                </section>
            </div>
        </div>
    );
};

export default About; 