import React from 'react';
import './Services.css';

const Services = () => {
    const services = [
        {
            id: 1,
            icon: '💻',
            title: 'Virtual Therapy Sessions',
            description: 'Connect with licensed therapists from the comfort of your home. Secure video sessions, flexible scheduling, and personalized care.',
            features: [
                'One-on-one video sessions',
                'Secure messaging',
                'Flexible scheduling',
                'Choice of therapists'
            ]
        },
        {
            id: 2,
            icon: '🆘',
            title: '24/7 Crisis Support',
            description: 'Immediate support when you need it most. Our crisis counselors are available round-the-clock to provide emergency assistance.',
            features: [
                'Immediate response',
                'Emergency intervention',
                'Crisis counseling',
                'Resource referrals'
            ]
        },
        {
            id: 3,
            icon: '👥',
            title: 'Group Support Sessions',
            description: 'Join therapeutic groups led by professionals and connect with others who share similar experiences.',
            features: [
                'Themed support groups',
                'Peer connections',
                'Guided discussions',
                'Safe community space'
            ]
        },
        {
            id: 4,
            icon: '📚',
            title: 'Self-Help Tools & Resources',
            description: 'Access a comprehensive library of mental health resources, exercises, and educational materials.',
            features: [
                'Guided meditations',
                'Wellness tracking',
                'Educational content',
                'Coping strategies'
            ]
        },
        {
            id: 5,
            icon: '📋',
            title: 'Mental Health Assessments',
            description: 'Professional evaluations to help understand your mental health needs and create personalized treatment plans.',
            features: [
                'Comprehensive screening',
                'Progress tracking',
                'Personalized reports',
                'Treatment recommendations'
            ]
        },
        {
            id: 6,
            icon: '🎯',
            title: 'Specialized Programs',
            description: 'Targeted programs for specific mental health concerns and personal growth objectives.',
            features: [
                'Anxiety management',
                'Depression support',
                'Stress reduction',
                'Relationship counseling'
            ]
        }
    ];

    return (
        <div className="services-page">
            <div className="services-hero">
                <h1>Our Mental Health Services</h1>
                <p>Comprehensive support for your mental well-being journey</p>
            </div>

            <div className="services-container">
                {services.map(service => (
                    <div key={service.id} className="service-card">
                        <div className="service-icon">
                            <span role="img" aria-label={service.title}>
                                {service.icon}
                            </span>
                        </div>
                        <h2>{service.title}</h2>
                        <p>{service.description}</p>
                        <ul className="service-features">
                            {service.features.map((feature, index) => (
                                <li key={index}>
                                    <span className="feature-bullet">•</span>
                                    {feature}
                                </li>
                            ))}
                        </ul>
                        <button className="learn-more-btn">Learn More</button>
                    </div>
                ))}
            </div>

            <div className="cta-section">
                <h2>Ready to Start Your Journey?</h2>
                <p>Take the first step towards better mental health today.</p>
                <button className="get-started-btn">Get Started Now</button>
            </div>
        </div>
    );
};

export default Services; 