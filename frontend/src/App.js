import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { ModalProvider } from './context/ModalContext';
import Header from './components/common/Header';
import HomePage from './pages/HomePage';
import About from './pages/About';
import Contact from './pages/Contact';
import Services from './pages/Services';
import DoctorDashboard from './pages/DoctorDashboard';
import PatientDashboard from './pages/PatientDashboard';
import Footer from './components/common/Footer';
import LoginModal from './components/LoginModal';
import MonaChat from './components/MonaChat';

// Component to conditionally render header
const AppContent = () => {
    const location = useLocation();
    const isDashboard = location.pathname === '/doctor-dashboard' || location.pathname === '/patient-dashboard';

    return (
        <div className="App">
            {!isDashboard && <Header />}
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
                    <Route path="/patient-dashboard" element={<PatientDashboard />} />
                </Routes>
            </main>
            <Footer />
            <LoginModal />
            <MonaChat />
        </div>
    );
};

const App = () => {
    return (
        <ThemeProvider>
            <AuthProvider>
                <Router>
                    <ModalProvider>
                        <AppContent />
                    </ModalProvider>
                </Router>
            </AuthProvider>
        </ThemeProvider>
    );
};

export default App;