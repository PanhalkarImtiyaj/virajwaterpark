import hero2 from '../assets/S_hero_images/water_hero2.png';
import '../styles/About.css';

const About = () => {
    return (
        <div className="about-page section">
            <div className="container">
                <div className="section-header text-center">
                    <h1>About Viraj Water Park</h1>
                    <p>Creating waves of happiness since 2010.</p>
                </div>

                <div className="about-content">
                    <div className="about-text">
                        <h3>Our Story</h3>
                        <p>
                            Viraj Water Park is the premier destination for family entertainment in the region.
                            Spanning over 50 acres, we offer world-class rides, relaxing pools, and top-tier safety standards.
                        </p>
                        <p>
                            Our mission is to provide a safe, fun, and memorable experience for guests of all ages.
                            Whether you're a thrill-seeker or looking to unwind, we have something for everyone.
                        </p>

                        <div className="timings-box">
                            <h4>Park Timings</h4>
                            <ul>
                                <li><strong>Weekdays:</strong> 10:00 AM - 6:00 PM</li>
                                <li><strong>Weekends:</strong> 09:00 AM - 7:00 PM</li>
                            </ul>
                        </div>
                    </div>
                    <div className="about-image">
                        <img src={hero2} alt="Viraj Water Park Overview" style={{ borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
