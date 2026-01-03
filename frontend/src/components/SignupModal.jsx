import React, { useState } from 'react';
import './SignupModal.css';
import { useAuth } from '../context/AuthContext';
import { useModal } from '../context/ModalContext';
import { useNavigate } from 'react-router-dom';

const SignupModal = ({ isOpen, onClose, switchToLogin }) => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        userType: '',
        // Additional fields for therapist
        licenseNumber: '',
        specialization: '',
        yearsOfExperience: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { signup } = useAuth();
    const { closeLoginModal } = useModal();

    const handleUserTypeChange = (type) => {
        setFormData(prev => ({
            ...prev,
            userType: type,
            ...(type === 'patient' && {
                licenseNumber: '',
                specialization: '',
                yearsOfExperience: ''
            })
        }));
        setStep(1);
        setError('');
    };

    const validateStep1 = () => {
        if (!formData.userType) {
            setError('Please select your role (Patient or Therapist)');
            return false;
        }
        if (!formData.fullName || !formData.email || !formData.password || !formData.confirmPassword) {
            setError('Please fill in all required fields');
            return false;
        }
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return false;
        }
        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters long');
            return false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setError('Please enter a valid email address');
            return false;
        }
        return true;
    };

    const validateStep2 = () => {
        if (!formData.licenseNumber) {
            setError('Please enter your license number');
            return false;
        }
        if (!formData.specialization) {
            setError('Please enter your specialization');
            return false;
        }
        if (!formData.yearsOfExperience) {
            setError('Please enter your years of experience');
            return false;
        }
        return true;
    };

    const handleNext = () => {
        if (validateStep1()) {
            setError('');
            setStep(2);
        }
    };

    const handleBack = () => {
        setError('');
        setStep(1);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.userType === 'therapist' && step === 1) {
            handleNext();
            return;
        }

        if (formData.userType === 'therapist' && !validateStep2()) {
            return;
        }

        setLoading(true);

        try {
            const signupData = {
                fullName: formData.fullName,
                email: formData.email,
                password: formData.password,
                userType: formData.userType
            };

            if (formData.userType === 'therapist') {
                signupData.licenseNumber = formData.licenseNumber;
                signupData.specialization = formData.specialization;
                signupData.yearsOfExperience = formData.yearsOfExperience;
            }

            const response = await signup(signupData);

            // Redirect based on user type
            if (response.user.userType === 'patient') {
                navigate('/patient-dashboard');
            } else if (response.user.userType === 'therapist') {
                navigate('/doctor-dashboard');
            }

            onClose();
            closeLoginModal();
        } catch (err) {
            console.error('Signup error:', err);
            if (err.errors && err.errors.length > 0) {
                setError(err.errors[0].msg || 'Validation failed');
            } else if (err.message) {
                setError(err.message);
            } else if (err.response?.status === 400) {
                setError('Invalid data provided. Please check your input.');
            } else if (err.response?.status === 500) {
                setError('Server error. Please try again later.');
            } else if (!err.response) {
                setError('Network error. Please check your connection.');
            } else {
                setError('Signup failed. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    const renderStep1 = () => (
        <>
            <div className="user-type-selection">
                <label>Select your role:</label>
                <div className="user-type-buttons">
                    <button
                        type="button"
                        className={`user-type-btn ${formData.userType === 'patient' ? 'active' : ''}`}
                        onClick={() => handleUserTypeChange('patient')}
                    >
                        <span role="img" aria-label="Patient">👤</span>
                        <span>Patient</span>
                        <small>Seeking mental health support</small>
                    </button>
                    <button
                        type="button"
                        className={`user-type-btn ${formData.userType === 'therapist' ? 'active' : ''}`}
                        onClick={() => handleUserTypeChange('therapist')}
                    >
                        <span role="img" aria-label="Therapist">👨‍⚕️</span>
                        <span>Therapist</span>
                        <small>Professional healthcare provider</small>
                    </button>
                </div>
            </div>

            <div className="form-group">
                <input
                    type="text"
                    placeholder="Full Name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    required
                />
            </div>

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
                    placeholder="Create Password"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    required
                />
            </div>

            <div className="form-group">
                <input
                    type="password"
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                    required
                />
            </div>
        </>
    );

    const renderStep2 = () => (
        <>
            <div className="form-group">
                <input
                    type="text"
                    placeholder="License Number"
                    value={formData.licenseNumber}
                    onChange={(e) => setFormData({...formData, licenseNumber: e.target.value})}
                    required
                />
            </div>
            <div className="form-group">
                <input
                    type="text"
                    placeholder="Specialization"
                    value={formData.specialization}
                    onChange={(e) => setFormData({...formData, specialization: e.target.value})}
                    required
                />
            </div>
            <div className="form-group">
                <input
                    type="number"
                    placeholder="Years of Experience"
                    value={formData.yearsOfExperience}
                    onChange={(e) => setFormData({...formData, yearsOfExperience: e.target.value})}
                    required
                    min="0"
                />
            </div>
        </>
    );

    if (!isOpen) return null;

    return (
        <div className="signup-modal-overlay" onClick={onClose}>
            <div className="signup-modal-content" onClick={e => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>×</button>
                
                <div className="signup-header">
                    <h2>Create Account</h2>
                    <p>Join our mental health community</p>
                    {formData.userType === 'therapist' && (
                        <div className="step-indicator">
                            Step {step} of {formData.userType === 'therapist' ? '2' : '1'}
                        </div>
                    )}
                </div>

                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit} className="signup-form">
                    {step === 1 ? renderStep1() : renderStep2()}

                    <div className="form-buttons">
                        {step === 2 && (
                            <button
                                type="button"
                                className="back-button"
                                onClick={handleBack}
                            >
                                Back
                            </button>
                        )}
                        <button 
                            type="submit" 
                            className="signup-button"
                            disabled={loading || !formData.userType}
                        >
                            {loading ? 'Creating Account...' : 
                             (formData.userType === 'therapist' && step === 1) ? 'Next' : 'Create Account'}
                        </button>
                    </div>

                    <div className="form-footer">
                        <p>
                            Already have an account? 
                            <button type="button" className="switch-btn" onClick={switchToLogin}>
                                Sign In
                            </button>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SignupModal; 