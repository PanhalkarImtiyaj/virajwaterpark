
import { Link } from 'react-router-dom';
import { CheckCircle, Calendar, Users, Ticket } from 'lucide-react';
import { packages } from '../utils/mockData';
import '../styles/Packages.css';

const Packages = () => {
    return (
        <div className="packages-page section">
            <div className="container">
                <div className="section-header text-center">
                    <h1>Choose Your Adventure</h1>
                    <p>Find the perfect package for you and your family.</p>
                </div>

                <div className="packages-list">
                    {packages.map((pkg) => (
                        <div key={pkg.id} className={`package-card-row ${pkg.isPopular ? 'popular-row' : ''}`}>
                            {pkg.isPopular && <div className="badge-popular-row">Best Value</div>}
                            <div className="pkg-image">
                                <img src={pkg.image} alt={pkg.name} />
                            </div>
                            <div className="pkg-content">
                                <h2 className="pkg-title">{pkg.name}</h2>
                                <p className="pkg-desc">{pkg.description}</p>

                                <div className="pkg-features">
                                    <h4>Includes:</h4>
                                    <ul>
                                        {pkg.inclusions.map((inc, i) => (
                                            <li key={i}><CheckCircle size={16} className="text-success" /> {inc}</li>
                                        ))}
                                    </ul>
                                </div>

                                {pkg.minPax && (
                                    <div className="pkg-meta">
                                        <Users size={16} /> Minimum {pkg.minPax} people required
                                    </div>
                                )}
                            </div>

                            <div className="pkg-action">
                                <div className="price-tag">
                                    <span className="label">Weekday</span>
                                    <div className="amount">${pkg.price.weekday}</div>
                                </div>
                                <div className="price-tag weekend">
                                    <span className="label">Weekend</span>
                                    <div className="amount">${pkg.price.weekend}</div>
                                </div>
                                <Link to={`/booking?pkg=${pkg.id}`} className="btn btn-primary full-width">
                                    Book Now <Ticket size={18} className="ml-2" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Packages;
