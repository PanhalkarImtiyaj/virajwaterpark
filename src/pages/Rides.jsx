
import { useState } from 'react';
import { rides } from '../utils/mockData';
import '../styles/Rides.css';

const Rides = () => {
    const [filter, setFilter] = useState('All');

    const categories = ['All', 'Thrill', 'Family', 'Kids', 'Relax'];

    const filteredRides = filter === 'All'
        ? rides
        : rides.filter(ride => ride.category === filter);

    return (
        <div className="rides-page section">
            <div className="container">
                <div className="section-header text-center">
                    <h1>Our Attractions</h1>
                    <p>From heart-pounding slides to relaxing rivers.</p>
                </div>

                <div className="filter-bar">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`filter-btn ${filter === cat ? 'active' : ''}`}
                            onClick={() => setFilter(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="rides-grid">
                    {filteredRides.map(ride => (
                        <div key={ride.id} className="ride-card fade-in">
                            <div className="ride-image">
                                <img src={ride.image} alt={ride.name} />
                                <span className={`thrill-badge level-${ride.thrillLevel.toLowerCase()}`}>
                                    {ride.thrillLevel} Thrill
                                </span>
                            </div>
                            <div className="ride-info">
                                <h3>{ride.name}</h3>
                                <p className="text-secondary">{ride.category}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Rides;
