
import BookingWizard from '../components/BookingWizard';
import '../styles/Booking.css';

const Booking = () => {
    return (
        <div className="booking-page section">
            <div className="container">
                <BookingWizard />
            </div>
        </div>
    );
};

export default Booking;
