import '../styles/TopBar.css';

const TopBar = () => {
    return (
        <div className="top-bar">
            <div className="container top-bar-content">
                <div className="ticker-wrapper">
                    <div className="ticker">
                        <span className="ticker-item"><i className='bx bxs-phone'></i> +91 98765 43210</span>
                        <span className="ticker-item"><i className='bx bxs-phone'></i> +91 12345 67890</span>
                        <span className="ticker-item"><i className='bx bxs-envelope'></i> info@virajwaterpark.com</span>
                        <span className="ticker-item"><i className='bx bxs-time-five'></i> Open Daily: 10:00 AM - 7:00 PM</span>
                        {/* Duplicate for seamless loop */}
                        <span className="ticker-item"><i className='bx bxs-phone'></i> +91 98765 43210</span>
                        <span className="ticker-item"><i className='bx bxs-phone'></i> +91 12345 67890</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopBar;
