
import { MapPin, Phone, Mail } from 'lucide-react';
import '../styles/Contact.css';

const Contact = () => {
    return (
        <div className="contact-page section">
            <div className="container">
                <div className="section-header text-center">
                    <h1>Contact Us</h1>
                    <p>We'd love to hear from you.</p>
                </div>

                <div className="contact-grid">
                    <div className="contact-info">
                        <h3>Get in Touch</h3>
                        <p>Have questions? Reach out to our support team.</p>

                        <div className="info-item">
                            <MapPin className="text-primary" />
                            <div>
                                <h5>Address</h5>
                                <p>123 Splash Avenue, Water World, CA 98765</p>
                            </div>
                        </div>
                        <div className="info-item">
                            <Phone className="text-primary" />
                            <div>
                                <h5>Phone</h5>
                                <p>+1 (555) 123-4567</p>
                            </div>
                        </div>
                        <div className="info-item">
                            <Mail className="text-primary" />
                            <div>
                                <h5>Email</h5>
                                <p>support@virajwaterpark.com</p>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-card">
                        <form onSubmit={(e) => e.preventDefault()}>
                            <div className="form-group">
                                <label>Your Name</label>
                                <input type="text" className="form-input" placeholder="Name" />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input type="email" className="form-input" placeholder="Email" />
                            </div>
                            <div className="form-group">
                                <label>Message</label>
                                <textarea className="form-input" rows="4" placeholder="How can we help?"></textarea>
                            </div>
                            <button className="btn btn-primary full-width">Send Message</button>
                        </form>
                    </div>
                </div>

                <div className="map-container">
                    <iframe
                        title="Google Map"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1575.92!2d-122.419!3d37.7749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ2JzI5LjYiTiAxMjLCsDI1JzEwLjEiVw!5e0!3m2!1sen!2sus!4v1612345678901!5m2!1sen!2sus"
                        width="100%"
                        height="400"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

export default Contact;
