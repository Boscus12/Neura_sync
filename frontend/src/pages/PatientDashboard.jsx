import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './PatientDashboard.css';

const PatientDashboard = () => {
    const [userData, setUserData] = useState(null);
    const [selectedTime, setSelectedTime] = useState('');
    const [selectedDate, setSelectedDate] = useState('');
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [showSettingsModal, setShowSettingsModal] = useState(false);
    const [profileData, setProfileData] = useState({
        dateOfBirth: '',
        phoneNumber: '',
        emergencyContact: '',
        emergencyPhone: '',
        medicalHistory: '',
        currentMedications: ''
    });
    const [settings, setSettings] = useState({
        theme: 'light',
        layout: 'grid',
        showQuickActions: true,
        showCommunity: true,
        showResources: true,
        showAppointments: true,
        profilePicture: null
    });
    const [personalInfo, setPersonalInfo] = useState({
        fullName: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        address: ''
    });
    const navigate = useNavigate();
    const { logout } = useAuth();

    useEffect(() => {
        const storedUserData = localStorage.getItem('userData');
        if (!storedUserData) {
            navigate('/');
            return;
        }
        const parsedUserData = JSON.parse(storedUserData);
        setUserData(parsedUserData);
        
        // Load settings from localStorage
        const storedSettings = localStorage.getItem(`patientSettings_${parsedUserData.email}`);
        if (storedSettings) {
            setSettings(JSON.parse(storedSettings));
        }
        
        // Load personal info from localStorage
        const storedPersonalInfo = localStorage.getItem(`patientPersonalInfo_${parsedUserData.email}`);
        if (storedPersonalInfo) {
            setPersonalInfo(JSON.parse(storedPersonalInfo));
        } else {
            // Initialize personal info from user data
            setPersonalInfo({
                fullName: parsedUserData.fullName || '',
                email: parsedUserData.email || '',
                phone: parsedUserData.phone || '',
                dateOfBirth: parsedUserData.dateOfBirth || '',
                address: parsedUserData.address || ''
            });
        }
        
        // Load profile data from localStorage
        const storedProfileData = localStorage.getItem(`patientProfileData_${parsedUserData.email}`);
        if (storedProfileData) {
            setProfileData(JSON.parse(storedProfileData));
        }
        
        // Check if profile needs completion
        if (!parsedUserData.isProfileComplete) {
            setShowProfileModal(true);
        }
    }, [navigate]);

    if (!userData) return null;

    const timeSlots = [
        '09:00 AM', '10:00 AM', '11:00 AM',
        '02:00 PM', '03:00 PM', '04:00 PM'
    ];

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const handleSettingsClick = () => {
        setShowSettingsModal(true);
    };

    const handleSettingsChange = (key, value) => {
        const newSettings = { ...settings, [key]: value };
        setSettings(newSettings);
        localStorage.setItem(`patientSettings_${userData.email}`, JSON.stringify(newSettings));
    };

    const handlePersonalInfoChange = (field, value) => {
        const newInfo = { ...personalInfo, [field]: value };
        setPersonalInfo(newInfo);
        // Update userData as well
        const updatedUserData = { ...userData, [field]: value };
        setUserData(updatedUserData);
        localStorage.setItem('userData', JSON.stringify(updatedUserData));
    };

    const handleProfilePictureChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                handleSettingsChange('profilePicture', e.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <>
            <div className={`patient-dashboard ${settings.theme} ${settings.layout}`}>
            <nav className="dashboard-nav">
                <div className="nav-content">
                    <h2>{userData.fullName}</h2>
                    <div className="notifications" title="Notifications">
                        <span className="notification-badge">2</span>
                        <span role="img" aria-label="Notifications">🔔</span>
                    </div>
                    <div className="settings-icon" title="Settings" onClick={handleSettingsClick}>
                        <span role="img" aria-label="Settings">⚙️</span>
                    </div>
                    <img 
                        src={settings.profilePicture || "/assets/images/dr-cruz.png"} 
                        alt="Patient Profile" 
                        className="avatar"
                    />
                    <button className="logout-btn" onClick={handleLogout} title="Logout">
                        <span className="logout-text">Logout</span>
                        <span className="logout-icon">🚪</span>
                    </button>
                </div>
            </nav>

            <div className="dashboard-content">
                <div className="dashboard-grid">
                    <section className="quick-stats">
                        <div className="stat-card mood">
                            <h3>Current Mood</h3>
                            <div className="mood-tracker">
                                <span role="img" aria-label="Happy face">😊</span>
                                <p>Positive</p>
                            </div>
                        </div>
                        <div className="stat-card sessions">
                            <h3>Next Session</h3>
                            <p className="date">Tomorrow, 10:00 AM</p>
                            <p className="therapist">with Dr. Johnson</p>
                        </div>
                        <div className="stat-card progress">
                            <h3>Treatment Progress</h3>
                            <div className="progress-circle">
                                <svg viewBox="0 0 36 36">
                                    <path d="M18 2.0845
                                        a 15.9155 15.9155 0 0 1 0 31.831
                                        a 15.9155 15.9155 0 0 1 0 -31.831"
                                        fill="none"
                                        stroke="#eee"
                                        strokeWidth="3"
                                    />
                                    <path d="M18 2.0845
                                        a 15.9155 15.9155 0 0 1 0 31.831
                                        a 15.9155 15.9155 0 0 1 0 -31.831"
                                        fill="none"
                                        stroke="#4CAF50"
                                        strokeWidth="3"
                                        strokeDasharray="75, 100"
                                    />
                                </svg>
                                <span className="percentage">75%</span>
                            </div>
                        </div>
                    </section>

                    <section className="appointment-section">
                        <div className="section-header">
                            <h3>Book Your Next Session</h3>
                            <p>Choose a convenient time for your therapy session</p>
                        </div>
                        <div className="booking-form">
                            <div className="date-picker">
                                <input 
                                    type="date" 
                                    value={selectedDate}
                                    onChange={(e) => setSelectedDate(e.target.value)}
                                />
                            </div>
                            <div className="time-slots">
                                {timeSlots.map(time => (
                                    <button 
                                        key={time}
                                        className={`time-slot ${selectedTime === time ? 'selected' : ''}`}
                                        onClick={() => setSelectedTime(time)}
                                    >
                                        {time}
                                    </button>
                                ))}
                            </div>
                            <button className="book-btn">
                                <span role="img" aria-label="Calendar">📅</span>
                                Schedule Session
                            </button>
                        </div>
                    </section>

                    {settings.showQuickActions && (
                        <section className="quick-actions-section">
                            <h3>Quick Actions</h3>
                            <div className="actions-grid">
                                <button className="action-btn mood">
                                    <span role="img" aria-label="Mood">😊</span>
                                    <span>Log Mood</span>
                                </button>
                                <button className="action-btn journal">
                                    <span role="img" aria-label="Journal">📝</span>
                                    <span>Write Journal</span>
                                </button>
                                <button className="action-btn emergency">
                                    <span role="img" aria-label="Emergency">🚨</span>
                                    <span>Emergency Help</span>
                                </button>
                                <button className="action-btn progress">
                                    <span role="img" aria-label="Progress">📈</span>
                                    <span>View Progress</span>
                                </button>
                            </div>
                        </section>
                    )}

                    {settings.showResources && (
                        <section className="resources-section">
                        <h3>Your Wellness Resources</h3>
                        <div className="resources-grid">
                            <div className="resource-card">
                                <span role="img" aria-label="Journal">📝</span>
                                <h4>Journal Entries</h4>
                                <p>Track your thoughts and feelings</p>
                                <button className="resource-btn">Open Journal</button>
                            </div>
                            <div className="resource-card">
                                <span role="img" aria-label="Target">🎯</span>
                                <h4>Goals & Progress</h4>
                                <p>Monitor your therapy milestones</p>
                                <button className="resource-btn">View Goals</button>
                            </div>
                            <div className="resource-card">
                                <span role="img" aria-label="Book">📚</span>
                                <h4>Learning Materials</h4>
                                <p>Access therapeutic resources</p>
                                <button className="resource-btn">Browse Library</button>
                            </div>
                        </div>
                    </section>
                    )}

                    {settings.showCommunity && (
                        <section className="community-section">
                        <h3>Community Support</h3>
                        <div className="community-grid">
                            <div className="community-card">
                                <span role="img" aria-label="Group">👥</span>
                                <h4>Anxiety Support Group</h4>
                                <p>Connect with others facing similar challenges</p>
                                <div className="group-stats">
                                    <span>12 members online</span>
                                    <span>🟢 Active now</span>
                                </div>
                                <button className="join-btn">Join Discussion</button>
                            </div>
                            <div className="community-card">
                                <span role="img" aria-label="Meditation">🧘</span>
                                <h4>Mindfulness Circle</h4>
                                <p>Daily guided meditation and mindfulness practices</p>
                                <div className="group-stats">
                                    <span>8 members online</span>
                                    <span>🟢 Active now</span>
                                </div>
                                <button className="join-btn">Join Session</button>
                            </div>
                            <div className="community-card">
                                <span role="img" aria-label="Heart">💝</span>
                                <h4>Peer Support</h4>
                                <p>Share experiences and support each other</p>
                                <div className="group-stats">
                                    <span>24/7 available</span>
                                    <span>💬 Chat support</span>
                                </div>
                                <button className="join-btn">Get Support</button>
                            </div>
                        </div>
                    </section>
                    )}

                    <section className="support-section">
                        <div className="support-header">
                            <h3>24/7 Support</h3>
                            <p>We're here when you need us</p>
                        </div>
                        <div className="support-options">
                            <button className="support-btn emergency">
                                <span role="img" aria-label="SOS">🆘</span>
                                Emergency Help
                            </button>
                            <button className="support-btn chat">
                                <span role="img" aria-label="Chat">💬</span>
                                Chat with Therapist
                            </button>
                            <button className="support-btn hotline">
                                <span role="img" aria-label="Phone">📞</span>
                                Crisis Hotline
                            </button>
                        </div>
                    </section>
                </div>
            </div>

            {/* Profile Completion Modal */}
            {showProfileModal && (
                <div className="modal-overlay">
                    <div className="modal-content profile-modal">
                        <button 
                            className="modal-close"
                            onClick={() => setShowProfileModal(false)}
                        >
                            ×
                        </button>
                        <h2>Complete Your Profile</h2>
                        <p>Please fill in your information to get the most out of your therapy experience.</p>
                        
                        <form className="profile-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Date of Birth</label>
                                    <input
                                        type="date"
                                        value={profileData.dateOfBirth}
                                        onChange={(e) => setProfileData({...profileData, dateOfBirth: e.target.value})}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Phone Number</label>
                                    <input
                                        type="tel"
                                        placeholder="Enter your phone number"
                                        value={profileData.phoneNumber}
                                        onChange={(e) => setProfileData({...profileData, phoneNumber: e.target.value})}
                                    />
                                </div>
                            </div>
                            
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Emergency Contact Name</label>
                                    <input
                                        type="text"
                                        placeholder="Full name"
                                        value={profileData.emergencyContact}
                                        onChange={(e) => setProfileData({...profileData, emergencyContact: e.target.value})}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Emergency Contact Phone</label>
                                    <input
                                        type="tel"
                                        placeholder="Phone number"
                                        value={profileData.emergencyPhone}
                                        onChange={(e) => setProfileData({...profileData, emergencyPhone: e.target.value})}
                                    />
                                </div>
                            </div>
                            
                            <div className="form-group">
                                <label>Medical History (Optional)</label>
                                <textarea
                                    placeholder="Brief description of any relevant medical history..."
                                    value={profileData.medicalHistory}
                                    onChange={(e) => setProfileData({...profileData, medicalHistory: e.target.value})}
                                    rows="3"
                                />
                            </div>
                            
                            <div className="form-group">
                                <label>Current Medications (Optional)</label>
                                <textarea
                                    placeholder="List any current medications..."
                                    value={profileData.currentMedications}
                                    onChange={(e) => setProfileData({...profileData, currentMedications: e.target.value})}
                                    rows="2"
                                />
                            </div>
                            
                            <div className="form-actions">
                                <button 
                                    type="button" 
                                    className="skip-btn"
                                    onClick={() => setShowProfileModal(false)}
                                >
                                    Skip for Now
                                </button>
                                <button 
                                    type="submit" 
                                    className="save-btn"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        // Save the profile data
                                        localStorage.setItem(`patientProfileData_${userData.email}`, JSON.stringify(profileData));
                                        setShowProfileModal(false);
                                        // Update userData to mark profile as complete
                                        const updatedUserData = {...userData, isProfileComplete: true};
                                        setUserData(updatedUserData);
                                        localStorage.setItem('userData', JSON.stringify(updatedUserData));
                                    }}
                                >
                                    Save Profile
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>

        {/* Settings Modal */}
        {showSettingsModal && (
            <div className="modal-overlay" onClick={() => setShowSettingsModal(false)}>
                <div className="modal-content settings-modal" onClick={e => e.stopPropagation()}>
                    <button 
                        className="modal-close"
                        onClick={() => setShowSettingsModal(false)}
                    >
                        ×
                    </button>
                    <h2>Dashboard Settings</h2>
                    
                    <div className="settings-tabs">
                        <button className="tab-btn active">Personal Info</button>
                        <button className="tab-btn">Appearance</button>
                        <button className="tab-btn">Layout</button>
                        <button className="tab-btn">Visibility</button>
                    </div>

                    <div className="settings-content">
                        {/* Personal Information Section */}
                        <div className="settings-section">
                            <h3>Personal Information</h3>
                            <div className="profile-picture-section">
                                <div className="current-picture">
                                    <img 
                                        src={settings.profilePicture || "/assets/images/dr-cruz.png"} 
                                        alt="Profile" 
                                        className="profile-preview"
                                    />
                                </div>
                                <div className="upload-section">
                                    <label htmlFor="profile-upload" className="upload-btn">
                                        Change Picture
                                    </label>
                                    <input
                                        id="profile-upload"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleProfilePictureChange}
                                        style={{ display: 'none' }}
                                    />
                                </div>
                            </div>
                            
                            <div className="form-grid">
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input
                                        type="text"
                                        value={personalInfo.fullName}
                                        onChange={(e) => handlePersonalInfoChange('fullName', e.target.value)}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        value={personalInfo.email}
                                        onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Phone</label>
                                    <input
                                        type="tel"
                                        value={personalInfo.phone}
                                        onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Date of Birth</label>
                                    <input
                                        type="date"
                                        value={personalInfo.dateOfBirth}
                                        onChange={(e) => handlePersonalInfoChange('dateOfBirth', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Theme Section */}
                        <div className="settings-section">
                            <h3>Theme</h3>
                            <div className="theme-options">
                                <button 
                                    className={`theme-option ${settings.theme === 'light' ? 'active' : ''}`}
                                    onClick={() => handleSettingsChange('theme', 'light')}
                                >
                                    <div className="theme-preview light"></div>
                                    <span>Light</span>
                                </button>
                                <button 
                                    className={`theme-option ${settings.theme === 'dark' ? 'active' : ''}`}
                                    onClick={() => handleSettingsChange('theme', 'dark')}
                                >
                                    <div className="theme-preview dark"></div>
                                    <span>Dark</span>
                                </button>
                                <button 
                                    className={`theme-option ${settings.theme === 'auto' ? 'active' : ''}`}
                                    onClick={() => handleSettingsChange('theme', 'auto')}
                                >
                                    <div className="theme-preview auto"></div>
                                    <span>Auto</span>
                                </button>
                            </div>
                        </div>

                        {/* Layout Section */}
                        <div className="settings-section">
                            <h3>Dashboard Layout</h3>
                            <div className="layout-options">
                                <button 
                                    className={`layout-option ${settings.layout === 'grid' ? 'active' : ''}`}
                                    onClick={() => handleSettingsChange('layout', 'grid')}
                                >
                                    <div className="layout-preview grid">
                                        <div className="grid-item"></div>
                                        <div className="grid-item"></div>
                                        <div className="grid-item"></div>
                                        <div className="grid-item"></div>
                                    </div>
                                    <span>Grid View</span>
                                </button>
                                <button 
                                    className={`layout-option ${settings.layout === 'list' ? 'active' : ''}`}
                                    onClick={() => handleSettingsChange('layout', 'list')}
                                >
                                    <div className="layout-preview list">
                                        <div className="list-item"></div>
                                        <div className="list-item"></div>
                                        <div className="list-item"></div>
                                    </div>
                                    <span>List View</span>
                                </button>
                                <button 
                                    className={`layout-option ${settings.layout === 'compact' ? 'active' : ''}`}
                                    onClick={() => handleSettingsChange('layout', 'compact')}
                                >
                                    <div className="layout-preview compact">
                                        <div className="compact-item"></div>
                                        <div className="compact-item"></div>
                                    </div>
                                    <span>Compact</span>
                                </button>
                            </div>
                        </div>

                        {/* Visibility Section */}
                        <div className="settings-section">
                            <h3>Section Visibility</h3>
                            <div className="visibility-options">
                                <label className="visibility-toggle">
                                    <input
                                        type="checkbox"
                                        checked={settings.showQuickActions}
                                        onChange={(e) => handleSettingsChange('showQuickActions', e.target.checked)}
                                    />
                                    <span className="toggle-slider"></span>
                                    <span>Quick Actions</span>
                                </label>
                                <label className="visibility-toggle">
                                    <input
                                        type="checkbox"
                                        checked={settings.showCommunity}
                                        onChange={(e) => handleSettingsChange('showCommunity', e.target.checked)}
                                    />
                                    <span className="toggle-slider"></span>
                                    <span>Community Support</span>
                                </label>
                                <label className="visibility-toggle">
                                    <input
                                        type="checkbox"
                                        checked={settings.showResources}
                                        onChange={(e) => handleSettingsChange('showResources', e.target.checked)}
                                    />
                                    <span className="toggle-slider"></span>
                                    <span>Wellness Resources</span>
                                </label>
                                <label className="visibility-toggle">
                                    <input
                                        type="checkbox"
                                        checked={settings.showAppointments}
                                        onChange={(e) => handleSettingsChange('showAppointments', e.target.checked)}
                                    />
                                    <span className="toggle-slider"></span>
                                    <span>Appointments</span>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Save Button */}
                    <div className="settings-actions">
                        <button 
                            className="save-settings-btn"
                            onClick={() => {
                                // Save all settings to localStorage
                                localStorage.setItem(`patientSettings_${userData.email}`, JSON.stringify(settings));
                                localStorage.setItem(`patientPersonalInfo_${userData.email}`, JSON.stringify(personalInfo));
                                setShowSettingsModal(false);
                                // Show success message (you could add a toast notification here)
                                alert('Settings saved successfully!');
                            }}
                        >
                            Save Changes
                        </button>
                        <button 
                            className="cancel-settings-btn"
                            onClick={() => setShowSettingsModal(false)}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        )}
        </>
    );
}; 

export default PatientDashboard;