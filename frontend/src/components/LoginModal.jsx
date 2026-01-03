import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginModal.css';
import SignupModal from './SignupModal';
import { useAuth } from '../context/AuthContext';
import { useModal } from '../context/ModalContext';

const LoginModal = () => {
    const [userType, setUserType] = useState(null);
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [showSignup, setShowSignup] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuth();
    const { isLoginOpen, closeLoginModal } = useModal();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await login({
                ...formData,
                expectedRole: userType
            });
            const loggedInUserType = response.user.userType;

            // Redirect based on user type
            if (loggedInUserType === 'patient') {
                navigate('/patient-dashboard');
            } else if (loggedInUserType === 'therapist') {
                navigate('/doctor-dashboard');
            }

            closeLoginModal();
        } catch (err) {
            console.error('Login error:', err);
            if (err.message) {
                setError(err.message);
            } else if (err.response?.status === 401) {
                setError('Invalid email or password.');
            } else if (err.response?.status === 403) {
                // Role mismatch error
                setError(err.message || 'This account type does not match the selected login option.');
            } else if (err.response?.status === 400) {
                setError('Please provide valid credentials.');
            } else if (err.response?.status === 500) {
                setError('Server error. Please try again later.');
            } else if (!err.response) {
                setError('Network error. Please check your connection.');
            } else {
                setError('Login failed. Please try again.');
            }
        }
    };

    if (!isLoginOpen) return null;

    return (
        <div className="modal-overlay" onClick={closeLoginModal}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <button className="modal-close" onClick={closeLoginModal}>×</button>
                
                {error && <div className="error-message">{error}</div>}
                
                {!userType ? (
                    <div className="user-type-selection">
                        <h2>Welcome</h2>
                        <p>Please select your role to continue</p>
                        <div className="user-type-buttons">
                            <button 
                                className="user-type-btn patient"
                                onClick={() => setUserType('patient')}
                            >
                                <span className="icon">👤</span>
                                <span>I'm a Patient</span>
                                <small>Seeking mental health support</small>
                            </button>
                            <button 
                                className="user-type-btn therapist"
                                onClick={() => setUserType('therapist')}
                            >
                                <span className="icon">👨‍⚕️</span>
                                <span>I'm a Therapist</span>
                                <small>Professional healthcare provider</small>
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="login-form-container">
                        <button 
                            className="back-button"
                            onClick={() => setUserType(null)}
                        >
                            ← Back
                        </button>
                        <h2>Login as {userType === 'patient' ? 'Patient' : 'Therapist'}</h2>
                        <form onSubmit={handleSubmit} className="login-form">
                            <div className="form-group">
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={formData.password}
                                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                                    required
                                />
                            </div>
                            <button type="submit" className="login-button">
                                Login
                            </button>
                        </form>
                        <div className="form-footer">
                            <a href="#forgot-password">Forgot Password?</a>
                            <button 
                                type="button" 
                                className="switch-btn"
                                onClick={() => setShowSignup(true)}
                            >
                                Don't have an account? Sign up
                            </button>
                        </div>
                    </div>
                )}
            </div>
            {showSignup && (
                <SignupModal 
                    isOpen={true}
                    onClose={() => setShowSignup(false)}
                    switchToLogin={() => setShowSignup(false)}
                />
            )}
        </div>
    );
};

export default LoginModal; 