import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './DoctorDashboard.css';

const DoctorDashboard = () => {
    const [userData, setUserData] = useState(null);
    const navigate = useNavigate();
    const { logout } = useAuth();
    const [activeTab, setActiveTab] = useState('overview');
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [showSettingsModal, setShowSettingsModal] = useState(false);
    const [profileData, setProfileData] = useState({
        bio: '',
        education: '',
        certifications: '',
        languages: '',
        availability: '',
        consultationFee: ''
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
    const [newPost, setNewPost] = useState({ title: '', content: '' });
    const [patients, setPatients] = useState([
        { 
            id: 1, 
            name: 'John Doe', 
            lastVisit: '2024-02-15', 
            nextAppointment: '2024-02-22',
            status: 'Stable',
            progress: 75
        },
        { 
            id: 2, 
            name: 'Jane Smith', 
            lastVisit: '2024-02-14', 
            nextAppointment: '2024-02-21',
            status: 'Improving',
            progress: 85
        }
    ]);

    const [activities] = useState([
        {
            id: 1,
            action: 'Updated patient records - John Doe',
            time: '2 hours ago',
            icon: '📝'
        },
        {
            id: 2,
            action: 'New appointment scheduled - Jane Smith',
            time: '4 hours ago',
            icon: '📅'
        }
    ]);

    useEffect(() => {
        const storedUserData = localStorage.getItem('userData');
        if (!storedUserData) {
            navigate('/');
            return;
        }
        const parsedUserData = JSON.parse(storedUserData);
        setUserData(parsedUserData);
        
        // Load settings from localStorage
        const storedSettings = localStorage.getItem(`doctorSettings_${parsedUserData.email}`);
        if (storedSettings) {
            setSettings(JSON.parse(storedSettings));
        }
        
        // Load personal info from localStorage
        const storedPersonalInfo = localStorage.getItem(`doctorPersonalInfo_${parsedUserData.email}`);
        if (storedPersonalInfo) {
            setPersonalInfo(JSON.parse(storedPersonalInfo));
        } else {
            // Initialize with userData if no stored info
            setPersonalInfo({
                fullName: parsedUserData.fullName || '',
                email: parsedUserData.email || '',
                phone: parsedUserData.phone || '',
                dateOfBirth: parsedUserData.dateOfBirth || '',
                address: parsedUserData.address || ''
            });
        }
        
        // Load profile data from localStorage
        const storedProfileData = localStorage.getItem(`doctorProfileData_${parsedUserData.email}`);
        if (storedProfileData) {
            setProfileData(JSON.parse(storedProfileData));
        }
        
        // Check if profile needs completion
        if (!parsedUserData.isProfileComplete) {
            setShowProfileModal(true);
        }
    }, [navigate]);

    if (!userData) return null;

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
        localStorage.setItem(`doctorSettings_${userData.email}`, JSON.stringify(newSettings));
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

    const handlePostSubmit = (e) => {
        e.preventDefault();
        console.log('New post:', newPost);
        setNewPost({ title: '', content: '' });
    };

    return (
        <>
            <div className={`doctor-dashboard ${settings.theme} ${settings.layout}`}>
           
            <nav className="dashboard-nav">
                <div className="nav-content">
                    <h2>Dr. {userData.fullName}</h2>
                    <div className="notifications" title="Notifications">
                        <span className="notification-badge">3</span>
                        <span role="img" aria-label="Notifications">🔔</span>
                    </div>
                    <div className="settings-icon" title="Settings" onClick={handleSettingsClick}>
                        <span role="img" aria-label="Settings">⚙️</span>
                    </div>
                    <img 
                        src={settings.profilePicture || "/assets/images/admin.png"} 
                        alt="Doctor Profile" 
                        className="avatar"
                    />
                    <button className="logout-btn" onClick={handleLogout} title="Logout">
                        <span className="logout-text">Logout</span>
                        <span className="logout-icon">🚪</span>
                    </button>
                </div>
            </nav>

            <div className="dashboard-sidebar">
                <div className="sidebar-menu">
                    <button 
                        className={`menu-item ${activeTab === 'overview' ? 'active' : ''}`}
                        onClick={() => setActiveTab('overview')}
                    >
                        <span role="img" aria-label="Overview">📊</span>
                        Overview
                    </button>
                    <button 
                        className={`menu-item ${activeTab === 'patients' ? 'active' : ''}`}
                        onClick={() => setActiveTab('patients')}
                    >
                        <span role="img" aria-label="Patients">👥</span>
                        Patients
                    </button>
                    <button 
                        className={`menu-item ${activeTab === 'appointments' ? 'active' : ''}`}
                        onClick={() => setActiveTab('appointments')}
                    >
                        <span role="img" aria-label="Appointments">📅</span>
                        Appointments
                    </button>
                    <button 
                        className={`menu-item ${activeTab === 'messages' ? 'active' : ''}`}
                        onClick={() => setActiveTab('messages')}
                    >
                        <span role="img" aria-label="Messages">💬</span>
                        Messages
                    </button>
                    <button 
                        className={`menu-item ${activeTab === 'resources' ? 'active' : ''}`}
                        onClick={() => setActiveTab('resources')}
                    >
                        <span role="img" aria-label="Resources">📚</span>
                        Resources
                    </button>
                </div>
            </div>

            <div className="dashboard-main">
                {activeTab === 'overview' && (
                    <div className="overview-section">
                        <div className="stats-grid">
                            <div className="stat-card">
                                <div className="stat-icon patients">👥</div>
                                <div className="stat-info">
                                    <h3>Total Patients</h3>
                                    <p className="stat-number">48</p>
                                    <span className="stat-trend positive">↑ 12% this month</span>
                                </div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-icon appointments">📅</div>
                                <div className="stat-info">
                                    <h3>Today's Sessions</h3>
                                    <p className="stat-number">8</p>
                                    <span className="stat-trend">Next at 10:00 AM</span>
                                </div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-icon reports">📝</div>
                                <div className="stat-info">
                                    <h3>Pending Reports</h3>
                                    <p className="stat-number">3</p>
                                    <span className="stat-trend negative">Due today</span>
                                </div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-icon rating">⭐</div>
                                <div className="stat-info">
                                    <h3>Average Rating</h3>
                                    <p className="stat-number">4.8</p>
                                    <span className="stat-trend positive">↑ 0.2 this month</span>
                                </div>
                            </div>
                        </div>

                        <div className="dashboard-grid">
                            <div className="recent-activity">
                                <div className="section-header">
                                    <h3>Recent Activity</h3>
                                    <button className="view-all-btn">View All</button>
                                </div>
                                <div className="activity-list">
                                    <div className="activity-item">
                                        <div className="activity-icon">📝</div>
                                        <div className="activity-content">
                                            <p>Updated session notes for John Doe</p>
                                            <span className="activity-time">2 hours ago</span>
                                        </div>
                                    </div>
                                    <div className="activity-item">
                                        <div className="activity-icon">📅</div>
                                        <div className="activity-content">
                                            <p>New appointment scheduled with Jane Smith</p>
                                            <span className="activity-time">4 hours ago</span>
                                        </div>
                                    </div>
                                    <div className="activity-item">
                                        <div className="activity-icon">💬</div>
                                        <div className="activity-content">
                                            <p>Responded to patient message</p>
                                            <span className="activity-time">6 hours ago</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="upcoming-appointments">
                                <div className="section-header">
                                    <h3>Upcoming Appointments</h3>
                                    <button className="view-all-btn">View All</button>
                                </div>
                                {/* Add appointment list here */}
                            </div>

                            <div className="patient-activity">
                                <div className="section-header">
                                    <h3>Recent Patient Activity</h3>
                                    <button className="view-all-btn">View All</button>
                                </div>
                                {/* Add activity feed here */}
                            </div>

                            <div className="quick-actions">
                                <div className="section-header">
                                    <h3>Quick Actions</h3>
                                </div>
                                <div className="action-buttons">
                                    <button className="action-btn">
                                        <span role="img" aria-label="Add">➕</span>
                                        New Patient
                                    </button>
                                    <button className="action-btn">
                                        <span role="img" aria-label="Schedule">📅</span>
                                        Schedule Session
                                    </button>
                                    <button className="action-btn">
                                        <span role="img" aria-label="Report">📊</span>
                                        Generate Report
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'patients' && (
                    <div className="patients-section">
                        <div className="section-header">
                            <h3>Your Patients</h3>
                            <button className="add-btn">+ Add New Patient</button>
                        </div>
                        {patients.map(patient => (
                            <div key={patient.id} className="patient-card">
                                <div className="patient-info">
                                    <h4>{patient.name}</h4>
                                    <p>Last Visit: {patient.lastVisit}</p>
                                    <p>Next Appointment: {patient.nextAppointment}</p>
                                    <span className={`status ${patient.status.toLowerCase()}`}>
                                        {patient.status}
                                    </span>
                                </div>
                                <div className="progress-bar">
                                    <div 
                                        className="progress-fill"
                                        style={{ width: `${patient.progress}%` }}
                                    ></div>
                                </div>
                                <div className="patient-actions">
                                    <button className="action-btn">View Records</button>
                                    <button className="action-btn">Schedule Session</button>
                                    <button className="action-btn">Send Message</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'posts' && (
                    <div className="posts-section">
                        <form className="post-form" onSubmit={handlePostSubmit}>
                            <h3>Create New Health Post</h3>
                            <input
                                type="text"
                                placeholder="Post Title"
                                value={newPost.title}
                                onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                            />
                            <textarea
                                placeholder="Post Content"
                                value={newPost.content}
                                onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                            ></textarea>
                            <button type="submit" className="submit-btn">Publish Post</button>
                        </form>
                    </div>
                )}

                {activeTab === 'schedule' && (
                    <div className="schedule-section">
                        <div className="calendar-view">
                            {/* Implement calendar component */}
                        </div>
                        <div className="upcoming-appointments">
                            <h3>Today's Appointments</h3>
                            <div className="appointment-list">
                                {/* List appointments */}
                            </div>
                        </div>
                    </div>
                )}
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
                        <h2>Complete Your Professional Profile</h2>
                        <p>Please provide additional information about your practice to help patients find you.</p>
                        
                        <form className="profile-form">
                            <div className="form-group">
                                <label>Professional Bio</label>
                                <textarea
                                    placeholder="Tell patients about your experience and approach..."
                                    value={profileData.bio}
                                    onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                                    rows="4"
                                />
                            </div>
                            
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Education & Qualifications</label>
                                    <textarea
                                        placeholder="List your degrees, certifications..."
                                        value={profileData.education}
                                        onChange={(e) => setProfileData({...profileData, education: e.target.value})}
                                        rows="3"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Languages Spoken</label>
                                    <input
                                        type="text"
                                        placeholder="e.g., English, Spanish, French"
                                        value={profileData.languages}
                                        onChange={(e) => setProfileData({...profileData, languages: e.target.value})}
                                    />
                                </div>
                            </div>
                            
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Availability</label>
                                    <select
                                        value={profileData.availability}
                                        onChange={(e) => setProfileData({...profileData, availability: e.target.value})}
                                    >
                                        <option value="">Select availability</option>
                                        <option value="weekdays">Weekdays only</option>
                                        <option value="weekends">Weekends only</option>
                                        <option value="both">Weekdays & Weekends</option>
                                        <option value="evenings">Evenings only</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Consultation Fee ($)</label>
                                    <input
                                        type="number"
                                        placeholder="Per session rate"
                                        value={profileData.consultationFee}
                                        onChange={(e) => setProfileData({...profileData, consultationFee: e.target.value})}
                                    />
                                </div>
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
                                        localStorage.setItem(`doctorProfileData_${userData.email}`, JSON.stringify(profileData));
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
                                localStorage.setItem(`doctorSettings_${userData.email}`, JSON.stringify(settings));
                                localStorage.setItem(`doctorPersonalInfo_${userData.email}`, JSON.stringify(personalInfo));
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

export default DoctorDashboard; 