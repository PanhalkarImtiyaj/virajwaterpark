import hero1 from '../assets/S_hero_images/water_hero1.png';
import hero2 from '../assets/S_hero_images/water_hero2.png';
import hero3 from '../assets/S_hero_images/water_hero3.png';

const Gallery = () => {
    const images = [hero1, hero2, hero3, hero1, hero2, hero3]; // Reusing the 3 images to fill the grid

    return (
        <div className="section container text-center">
            <h1 className="mb-md">Gallery</h1>
            <p className="text-muted">Take a look at the fun moments at Viraj Water Park!</p>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '1.5rem',
                marginTop: '3rem'
            }}>
                {images.map((img, index) => (
                    <div key={index} className="gallery-item" style={{ overflow: 'hidden', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
                        <img
                            src={img}
                            alt={`Gallery ${index + 1}`}
                            style={{
                                width: '100%',
                                height: '250px',
                                objectFit: 'cover',
                                transition: 'transform 0.3s ease'
                            }}
                            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Gallery;
