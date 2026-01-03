import React from 'react';
import { useTheme } from '../context/ThemeContext';
import './ThemeToggle.css'; // Assuming you'll add styles

const ThemeToggle = () => {
    const { isDarkMode, toggleTheme } = useTheme();

    return (
        <button 
            onClick={toggleTheme} 
            className="theme-toggle"
            aria-label="Toggle theme"
        >
            {isDarkMode ? '☀️' : '🌙'}
        </button>
    );
};

export default ThemeToggle;