import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from '../assets/water_park_logo.png';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <img src={logo} alt="Viraj Water Park Logo" className="logo-img" />
          {/* <span className="logo-text">Viraj Water Park</span> */}
        </Link>

        <div className="mobile-icon" onClick={toggleMenu}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </div>

        <ul className={isOpen ? 'nav-menu active' : 'nav-menu'}>
          <li className="nav-item">
            <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={toggleMenu}>
              <i className='bx bx-home-alt nav-icon'></i> Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={toggleMenu}>
              <i className='bx bx-info-circle nav-icon'></i> About Us
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/rides" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={toggleMenu}>
              <i className='bx bx-water nav-icon'></i> Rides
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/packages" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={toggleMenu}>
              <i className='bx bx-package nav-icon'></i> Packages
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/gallery" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={toggleMenu}>
              <i className='bx bx-images nav-icon'></i> Gallery
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/contact" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={toggleMenu}>
              <i className='bx bx-mobile-alt nav-icon'></i> Contact
            </NavLink>
          </li>
          <li className="nav-item">
            <Link to="/packages" className="nav-btn" onClick={toggleMenu}>
              <i className='bx bx-calendar-check nav-icon'></i> Book Now
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
