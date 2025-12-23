import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';
import '../styles/Footer.css';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer-container">
            <div className="footer-content container">
                <div className="footer-section">
                    <h3 className="footer-logo">Viraj Water Park</h3>
                    <p>
                        Experience the thrill and chill at our premier water park.
                        Safe, fun, and unforgettable memories await at Viraj!
                    </p>
                    <div className="social-icons">
                        <a href="#" className="social-icon"><i className='bx bxl-facebook'></i></a>
                        <a href="#" className="social-icon"><i className='bx bxl-instagram'></i></a>
                        <a href="#" className="social-icon"><i className='bx bxl-twitter'></i></a>
                        <a href="#" className="social-icon"><i className='bx bxl-whatsapp'></i></a>
                    </div>
                </div>

                <div className="footer-section">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/rides">Rides & Attractions</Link></li>
                        <li><Link to="/packages">Packages</Link></li>
                        <li><Link to="/gallery">Gallery</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>Contact Us</h4>
                    <div className="contact-item">
                        <MapPin size={18} />
                        <span>123 Splash Avenue, Water World</span>
                    </div>
                    <div className="contact-item">
                        <Phone size={18} />
                        <span>+91 98765 43210</span>
                    </div>
                    <div className="contact-item">
                        <Mail size={18} />
                        <span>info@virajwaterpark.com</span>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Viraj Water Park. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
