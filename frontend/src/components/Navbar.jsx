import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon, Briefcase, BookmarkCheck, FileText, Menu, X } from 'lucide-react';
import '../styles/Navbar.css';

const Navbar = ({ theme, toggleTheme }) => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { path: '/',       label: 'Find Jobs',  icon: <Briefcase size={16} /> },
    { path: '/saved',  label: 'Saved Jobs', icon: <BookmarkCheck size={16} /> },
    { path: '/resume', label: 'Resume',     icon: <FileText size={16} /> },
  ];

  return (
    <nav className="navbar">
      <div className="container navbar-inner">

        <Link to="/" className="navbar-logo">
          <span className="logo-icon">J</span>
          <span className="logo-text">JobHunt <span>AI</span></span>
        </Link>

        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {navLinks.map(link => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {link.icon}
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="navbar-actions">
          <button className="theme-btn" onClick={toggleTheme}>
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button
            className="menu-btn"
            onClick={() => setMenuOpen(prev => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;