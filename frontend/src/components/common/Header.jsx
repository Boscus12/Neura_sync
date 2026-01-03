import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useModal } from '../../context/ModalContext';
import './Header.css';
import ThemeToggle from '../ThemeToggle';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    const { isDarkMode } = useTheme();
    const { openLoginModal } = useModal();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    return (
        <header className={`main-header ${isScrolled ? 'scrolled' : ''}`}>
            <nav className="nav-container">
                <Link to="/" className="nav-logo">
                    <img 
                        src={process.env.PUBLIC_URL + '/assets/images/logo.png'} 
                        alt="Neura Sync Logo" 
                        className={`logo-image ${isDarkMode ? 'dark' : 'light'}`}
                    />
                    <div className="brand-name">
                        <span className="brand-text">Neura Sync</span>
                        <span className="brand-tagline">Empowering Mental stability</span>
                    </div>
                </Link>

                <div className="nav-right">
                    <div className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
                        <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
                        <Link to="/services" className={`nav-link ${location.pathname === '/services' ? 'active' : ''}`}>Services</Link>
                        <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}>About</Link>
                        <Link to="/contact" className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}>Contact</Link>
                        <Link to="/contact" className="nav-cta">Get Help Now</Link>
                    </div>

                    <button className="login-btn" onClick={openLoginModal}>
                        Login
                    </button>

                    <ThemeToggle />

                    <button 
                        className={`mobile-menu-btn ${isMobileMenuOpen ? 'active' : ''}`}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </nav>
        </header>
    );
};

export default Header; 