
import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { packages } from '../utils/mockData';
import { Calendar, Users, CreditCard, CheckCircle, Ticket } from 'lucide-react';
import '../styles/Booking.css';

const BookingWizard = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const preSelectedPkgId = searchParams.get('pkg');

    const [step, setStep] = useState(1);
    const [bookingData, setBookingData] = useState({
        packageId: preSelectedPkgId || packages[0].id,
        date: '',
        adults: 1,
        children: 0,
        totalPrice: 0,
        customerName: '',
        customerEmail: '',
        customerPhone: '',
        paymentMethod: 'razorpay'
    });

    const [ticket, setTicket] = useState(null);

    const selectedPackage = packages.find(p => p.id === bookingData.packageId) || packages[0];

    // Calculate Price Effect
    useEffect(() => {
        if (!bookingData.date) return;

        const date = new Date(bookingData.date);
        const day = date.getDay();
        const isWeekend = day === 0 || day === 6; // Sun or Sat

        const basePrice = isWeekend ? selectedPackage.price.weekend : selectedPackage.price.weekday;

        // Logic for Family package (fixed price for fixed pax) vs Per Person packages
        let total = 0;

        if (selectedPackage.id === 'family') {
            // Family package is fixed price for a group usually, but let's assume price is per family unit
            // Or if the requirement says "Family Package (2 Adults + 2 Kids)" it implies a set price? 
            // Mock data has 'price' per unit. Let's assume the mock price is PER PERSON for simplicity or PER PACKAGE.
            // Let's assume PER PERSON based on Packages.jsx 'per person'. 
            // Wait, Family Package usually is a bundle. 
            // Let's treat Family Package price as "Per Bundle" in this Logic for better UX?
            // MockData: "price: { weekday: 100 }" -> unlikely to be per person if Regular is 30. 100/4 = 25. Makes sense.
            // So Family Package is a single item.
            total = basePrice * 1; // 1 Family Package.
        } else if (selectedPackage.id === 'group') {
            const count = bookingData.adults + bookingData.children;
            if (count < (selectedPackage.minPax || 1)) {
                // Warning or handle
            }
            total = basePrice * count;
        } else {
            // Regular / VIP
            total = (basePrice * bookingData.adults) + (basePrice * 0.8 * bookingData.children);
            // Assuming kids are 80% price for regular, or just same base price. 
            // Let's keep it simple: Kids price is 70% of Adult price
            const kidPrice = Math.round(basePrice * 0.7);
            total = (basePrice * bookingData.adults) + (kidPrice * bookingData.children);
        }

        setBookingData(prev => ({ ...prev, totalPrice: total }));
    }, [bookingData.date, bookingData.adults, bookingData.children, bookingData.packageId]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setBookingData(prev => ({ ...prev, [name]: value }));
    };

    const handleNext = () => {
        if (step === 1 && !bookingData.date) return alert('Please select a date.');
        if (step === 2 && (bookingData.adults + bookingData.children === 0)) return alert('Please add at least 1 guest.');
        if (step === 3 && !bookingData.customerName) return alert('Please enter your name.');

        setStep(step + 1);
    };

    const handleBack = () => setStep(step - 1);

    const handlePayment = () => {
        // Simulate Payment
        setTimeout(() => {
            const generatedId = 'TKT-' + Math.random().toString(36).substr(2, 9).toUpperCase();
            setTicket({
                id: generatedId,
                ...bookingData,
                pkgName: selectedPackage.name,
                timestamp: new Date().toISOString()
            });
            setStep(4);
        }, 1500);
    };

    if (step === 4 && ticket) {
        return (
            <div className="ticket-view fade-in">
                <div className="ticket-card">
                    <div className="ticket-header">
                        <h2>Booking Confirmed!</h2>
                        <p>Your adventure awaits, {ticket.customerName.split(' ')[0]}!</p>
                    </div>
                    <div className="ticket-body">
                        <div className="qr-section">
                            <QRCodeSVG value={JSON.stringify({ id: ticket.id, date: ticket.date })} size={150} />
                            <span className="ticket-id">{ticket.id}</span>
                        </div>
                        <div className="ticket-details-grid">
                            <div className="detail-item">
                                <span className="label">Package</span>
                                <span className="value">{ticket.pkgName}</span>
                            </div>
                            <div className="detail-item">
                                <span className="label">Date</span>
                                <span className="value">{ticket.date}</span>
                            </div>
                            <div className="detail-item">
                                <span className="label">Guests</span>
                                <span className="value">{ticket.adults} Adults, {ticket.children} Kids</span>
                            </div>
                            <div className="detail-item">
                                <span className="label">Amount Paid</span>
                                <span className="value text-primary">${ticket.totalPrice}</span>
                            </div>
                        </div>
                    </div>
                    <div className="ticket-footer">
                        <p>Please show this QR code at the entrance.</p>
                        <button onClick={() => window.print()} className="btn btn-outline btn-sm">Print Ticket</button>
                        <button onClick={() => navigate('/')} className="btn btn-primary btn-sm ml-2">Back to Home</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="booking-wizard">
            <div className="wizard-steps">
                <div className={`step-indicator ${step >= 1 ? 'active' : ''}`}>1. Package & Date</div>
                <div className={`step-indicator ${step >= 2 ? 'active' : ''}`}>2. Guests</div>
                <div className={`step-indicator ${step >= 3 ? 'active' : ''}`}>3. Details & Pay</div>
            </div>

            <div className="wizard-content">
                {step === 1 && (
                    <div className="step-content fade-in">
                        <h3>Select Package & Date</h3>
                        <div className="form-group">
                            <label>Select Package</label>
                            <select name="packageId" value={bookingData.packageId} onChange={handleChange} className="form-input">
                                {packages.map(p => (
                                    <option key={p.id} value={p.id}>{p.name} - (WD: ${p.price.weekday} / WE: ${p.price.weekend})</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Select Date of Visit</label>
                            <input type="date" name="date" value={bookingData.date} onChange={handleChange} className="form-input" min={new Date().toISOString().split('T')[0]} />
                        </div>
                        <div className="pkg-preview">
                            <p>{selectedPackage.description}</p>
                            <ul>{selectedPackage.inclusions.map(i => <li key={i}>• {i}</li>)}</ul>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="step-content fade-in">
                        <h3>Select Guests</h3>
                        <div className="form-group">
                            <label>Adults</label>
                            <input type="number" name="adults" value={bookingData.adults} onChange={handleChange} min="1" className="form-input" disabled={selectedPackage.id === 'family'} />
                            {selectedPackage.id === 'family' && <small>Family package includes 2 Adults</small>}
                        </div>
                        <div className="form-group">
                            <label>Children (Under 12)</label>
                            <input type="number" name="children" value={bookingData.children} onChange={handleChange} min="0" className="form-input" disabled={selectedPackage.id === 'family'} />
                            {selectedPackage.id === 'family' && <small>Family package includes 2 Kids</small>}
                        </div>

                        <div className="price-summary">
                            <h4>Total Estimated Price</h4>
                            <div className="total-amount">${bookingData.totalPrice}</div>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="step-content fade-in">
                        <h3>Guest Details</h3>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input type="text" name="customerName" value={bookingData.customerName} onChange={handleChange} className="form-input" placeholder="John Doe" />
                        </div>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input type="email" name="customerEmail" value={bookingData.customerEmail} onChange={handleChange} className="form-input" placeholder="john@example.com" />
                        </div>
                        <div className="form-group">
                            <label>Phone Number</label>
                            <input type="tel" name="customerPhone" value={bookingData.customerPhone} onChange={handleChange} className="form-input" placeholder="+1 234 567 890" />
                        </div>

                        <div className="payment-preview">
                            <h4>Payment Summary</h4>
                            <div className="flex justify-between">
                                <span>Package:</span> <span>{selectedPackage.name}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Total to Pay:</span> <span className="text-primary font-bold">${bookingData.totalPrice}</span>
                            </div>
                        </div>

                        <div className="payment-method">
                            <h4>Select Payment</h4>
                            <label className="radio-label">
                                <input type="radio" name="paymentMethod" value="razorpay" checked={true} readOnly />
                                Razorpay / UPI / Card
                            </label>
                        </div>
                    </div>
                )}

                <div className="wizard-actions">
                    {step > 1 && <button onClick={handleBack} className="btn btn-secondary">Back</button>}
                    {step < 3 && <button onClick={handleNext} className="btn btn-primary">Next</button>}
                    {step === 3 && <button onClick={handlePayment} className="btn btn-primary">Pay & Book</button>}
                </div>
            </div>
        </div>
    );
};

export default BookingWizard;
