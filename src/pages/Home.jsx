import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Sparkles, HeartPulse, Ticket, ChevronLeft, ChevronRight } from 'lucide-react';
import { packages, safetyFeatures } from '../utils/mockData';
// Import images
import hero1 from '../assets/S_hero_images/water_hero1.png';
import hero2 from '../assets/S_hero_images/water_hero2.png';
import hero3 from '../assets/S_hero_images/water_hero3.png';
import '../styles/Home.css';

const Home = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            id: 1,
            image: hero1,
            title: "Welcome to Viraj Water Park",
            subtitle: "The ultimate destination for thrill-seekers and family fun in the heart of nature.",
            ctaPrimary: { text: "Book Tickets", link: "/packages" },
            ctaSecondary: { text: "Explore Rides", link: "/rides" }
        },
        {
            id: 2,
            image: hero2,
            title: "Experience Viraj Summer Madness",
            subtitle: "Beat the heat with our world-class wave pools and refreshing water slides.",
            ctaPrimary: { text: "Get Offers", link: "/packages" },
            ctaSecondary: { text: "View Gallery", link: "/gallery" }
        },
        {
            id: 3,
            image: hero3,
            title: "Unforgettable Memories at Viraj",
            subtitle: "Safe, clean, and exciting environments for children and adults alike.",
            ctaPrimary: { text: "Plan Visit", link: "/about" },
            ctaSecondary: { text: "Contact Us", link: "/contact" }
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [slides.length]);

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

    return (
        <div className="home-page">
            {/* Hero Slider Section */}
            <section className="hero-section">
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`slide ${index === currentSlide ? 'active' : ''} `}
                        style={{ backgroundImage: `url(${slide.image})` }}
                    >
                        <div className="hero-overlay"></div>
                        <div className="container hero-content">
                            <h1 className="hero-title">
                                {slide.title}
                            </h1>
                            <p className="hero-subtitle">
                                {slide.subtitle}
                            </p>
                            <div className="hero-buttons">
                                <Link to={slide.ctaPrimary.link} className="btn btn-primary btn-lg">
                                    {slide.ctaPrimary.text} <ArrowRight size={20} className="ml-2" />
                                </Link>
                                <Link to={slide.ctaSecondary.link} className="btn btn-secondary btn-lg">
                                    {slide.ctaSecondary.text}
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}

                <button className="slider-arrow prev" onClick={prevSlide}><ChevronLeft size={40} /></button>
                <button className="slider-arrow next" onClick={nextSlide}><ChevronRight size={40} /></button>

                <div className="slider-dots">
                    {slides.map((_, index) => (
                        <span
                            key={index}
                            className={`dot ${index === currentSlide ? 'active' : ''} `}
                            onClick={() => setCurrentSlide(index)}
                        ></span>
                    ))}
                </div>
            </section>

            {/* Offers Section */}
            <section className="section bg-light">
                <div className="container">
                    <div className="offers-banner">
                        <div className="offer-text">
                            <h2>Student Special!</h2>
                            <p>Get <span className="highlight">20% OFF</span> on weekdays with your student ID.</p>
                        </div>
                        <Link to="/packages" className="btn btn-primary">Claim Offer</Link>
                    </div>
                </div>
            </section>

            {/* Featured Packages */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <h2>Popular Packages</h2>
                        <p>Choose the best plan for your perfect day out.</p>
                    </div>

                    <div className="packages-grid">
                        {packages.slice(0, 3).map((pkg) => (
                            <div key={pkg.id} className="package-card">
                                {pkg.isPopular && <div className="badge-popular">Most Popular</div>}
                                <div className="package-image">
                                    <img src={pkg.image} alt={pkg.name} />
                                </div>
                                <div className="package-details">
                                    <h3>{pkg.name}</h3>
                                    <p className="package-desc">{pkg.description}</p>
                                    <div className="package-price">
                                        <span className="currency">$</span>
                                        <span className="amount">{pkg.price.weekend}</span>
                                        <span className="period">/ person</span>
                                    </div>
                                    <ul className="package-features">
                                        {pkg.inclusions.map((inc, index) => (
                                            <li key={index}><Ticket size={14} /> {inc}</li>
                                        ))}
                                    </ul>
                                    <Link to={`/booking?pkg=${pkg.id}`} className="btn btn-outline full-width">
                                        Select Package
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-lg">
                        <Link to="/packages" className="btn btn-link">View All Packages</Link>
                    </div>
                </div>
            </section>

            {/* Safety Section */}
            <section className="section saftey-section">
                <div className="container">
                    <div className="section-header text-white">
                        <h2>Your Safety is Our Priority</h2>
                        <p>We adhere to the highest international safety standards.</p>
                    </div>

                    <div className="safety-grid">
                        {safetyFeatures.map((feature, index) => (
                            <div key={index} className="safety-card">
                                <div className="safety-icon">
                                    {feature.icon === 'ShieldCheck' && <ShieldCheck size={40} />}
                                    {feature.icon === 'Sparkles' && <Sparkles size={40} />}
                                    {feature.icon === 'HeartPulse' && <HeartPulse size={40} />}
                                </div>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
