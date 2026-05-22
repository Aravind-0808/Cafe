import React, { useState, useEffect } from 'react';
import { Coffee, Menu as MenuIcon, X, Sun, Moon, Sparkles, ShoppingBag } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';
import { useCart } from './CartContext';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState('espresso');
  const [isThemeDropdownOpen, setIsThemeDropdownOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const { cartCount, setIsCartOpen } = useCart();

  const themes = [
    { id: 'espresso', name: 'Espresso Dark', icon: Moon },
    { id: 'creamy', name: 'Creamy Light', icon: Sun },
    { id: 'mocha', name: 'Cozy Mocha', icon: Sparkles }
  ];

  // Scroll event listener for sticky nav
  useEffect(() => {
    const handleScroll = () => {
      // Sticky header logic
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Scroll progress tracking
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Theme changing logic
  useEffect(() => {
    const savedTheme = localStorage.getItem('aroma-theme') || 'espresso';
    changeTheme(savedTheme);
  }, []);

  const changeTheme = (themeId) => {
    // Remove old classes
    document.body.classList.remove('theme-creamy', 'theme-mocha');
    
    // Add class based on selection
    if (themeId === 'creamy') {
      document.body.classList.add('theme-creamy');
    } else if (themeId === 'mocha') {
      document.body.classList.add('theme-mocha');
    }
    
    setCurrentTheme(themeId);
    localStorage.setItem('aroma-theme', themeId);
    setIsThemeDropdownOpen(false);
  };

  const ActiveThemeIcon = themes.find(t => t.id === currentTheme)?.icon || Sparkles;

  return (
    <nav className={`header-nav ${isScrolled ? 'scrolled' : ''}`}>
      <div className="scroll-progress-container">
        <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }}></div>
      </div>
      <div className="container nav-container">
        {/* Brand Logo */}
        <Link to="/" className="logo-link" onClick={() => setIsMobileMenuOpen(false)}>
          <Coffee className="logo-gold animate-float" size={28} />
          <span>Aroma <span className="logo-gold">& Co.</span></span>
        </Link>

        {/* Desktop Nav Links */}
        <ul className="nav-links">
          <li>
            <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/story" className={({ isActive }) => isActive ? 'active' : ''}>
              Our Story
            </NavLink>
          </li>
          <li>
            <NavLink to="/simulator" className={({ isActive }) => isActive ? 'active' : ''}>
              Craft a Brew
            </NavLink>
          </li>
          <li>
            <NavLink to="/menu" className={({ isActive }) => isActive ? 'active' : ''}>
              Menu
            </NavLink>
          </li>
          <li>
            <NavLink to="/reservation" className={({ isActive }) => isActive ? 'active' : ''}>
              Book Table
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin-lab" className={({ isActive }) => isActive ? 'active' : ''}>
              Interactive 3D Lab
            </NavLink>
          </li>
        </ul>

        {/* Action buttons (Theme + Cart + CTA) */}
        <div className="nav-actions">
          {/* Theme Dropdown Selector */}
          <div className="theme-picker-container">
            <button 
              className="theme-btn" 
              onClick={() => setIsThemeDropdownOpen(!isThemeDropdownOpen)}
              aria-label="Select Theme"
            >
              <ActiveThemeIcon size={20} />
            </button>
            
            {isThemeDropdownOpen && (
              <div className="theme-dropdown">
                {themes.map((theme) => {
                  const Icon = theme.icon;
                  return (
                    <button
                      key={theme.id}
                      className={`theme-option ${currentTheme === theme.id ? 'active' : ''}`}
                      onClick={() => changeTheme(theme.id)}
                    >
                      <Icon size={16} />
                      <span>{theme.name}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Glowing Shopping Cart Trigger Badge */}
          <button 
            className="cart-toggle-badge-btn" 
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open Cart, ${cartCount} items`}
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="cart-badge-count">{cartCount}</span>}
          </button>

          {/* Reservation Button */}
          <Link 
            to="/reservation" 
            className="btn btn-secondary nav-res-btn" 
            style={{ padding: '8px 18px', fontSize: '0.85rem' }}
          >
            Reservation
          </Link>

          {/* Hamburger menu for mobile */}
          <button 
            className="menu-toggle-btn" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <ul className="mobile-nav-menu">
          <li>
            <NavLink to="/" end onClick={() => setIsMobileMenuOpen(false)}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/story" onClick={() => setIsMobileMenuOpen(false)}>
              Our Story
            </NavLink>
          </li>
          <li>
            <NavLink to="/simulator" onClick={() => setIsMobileMenuOpen(false)}>
              Craft a Brew
            </NavLink>
          </li>
          <li>
            <NavLink to="/menu" onClick={() => setIsMobileMenuOpen(false)}>
              Menu
            </NavLink>
          </li>
          <li>
            <NavLink to="/reservation" onClick={() => setIsMobileMenuOpen(false)}>
              Book Table
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin-lab" onClick={() => setIsMobileMenuOpen(false)}>
              Interactive 3D Lab
            </NavLink>
          </li>
        </ul>
      )}
    </nav>
  );
}

