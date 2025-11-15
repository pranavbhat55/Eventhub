import React, { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useEvents } from '../context/EventContext';
import './Booking.css';

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { getEvent, addBooking } = useEvents();
  const event = getEvent(id);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    quantity: 1,
    paymentMethod: 'card',
    ticketType: location.state?.ticketType || 'Regular',
  });

  const [errors, setErrors] = useState({});

  if (!event) {
    return (
      <div className="booking">
        <div className="container">
          <div className="error-message">
            <h2>Event Not Found</h2>
            <p>The event you're looking for doesn't exist.</p>
            <button className="btn-primary" onClick={() => navigate('/')}>
              Go Back Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[\d\s\-\+\(\)]+$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    if (formData.quantity < 1) {
      newErrors.quantity = 'Quantity must be at least 1';
    }
    
    const availableSeats = formData.ticketType === 'VIP' ? event.vipSeats : event.regularSeats;
    if (formData.quantity > availableSeats) {
      newErrors.quantity = `Only ${availableSeats} seats available`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const bookingId = addBooking({
        eventId: event.id,
        eventName: event.title,
        ...formData,
        quantity: parseInt(formData.quantity),
        totalPrice: (formData.ticketType === 'VIP' ? event.vipPrice : event.regularPrice) * parseInt(formData.quantity),
      });
      
      navigate(`/confirmation/${bookingId}`);
    }
  };

  const ticketPrice = formData.ticketType === 'VIP' ? event.vipPrice : event.regularPrice;
  const totalPrice = ticketPrice * parseInt(formData.quantity);
  const availableSeats = formData.ticketType === 'VIP' ? event.vipSeats : event.regularSeats;

  return (
    <div className="booking">
      <div className="container">
        <button className="back-button" onClick={() => navigate(`/event/${event.id}`)}>
          ← Back to Event Details
        </button>

        <div className="booking-container">
          <div className="booking-form-section">
            <h1 className="booking-title">Complete Your Booking</h1>
            <p className="booking-subtitle">Fill in your details to proceed with the booking</p>

            <form onSubmit={handleSubmit} className="booking-form">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? 'input-error' : ''}
                  placeholder="Enter your full name"
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'input-error' : ''}
                  placeholder="Enter your email"
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={errors.phone ? 'input-error' : ''}
                  placeholder="Enter your phone number"
                />
                {errors.phone && <span className="error-text">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="ticketType">Ticket Type</label>
                <select
                  id="ticketType"
                  name="ticketType"
                  value={formData.ticketType}
                  onChange={handleChange}
                >
                  <option value="Regular">Regular (₹{event.regularPrice})</option>
                  <option value="VIP">VIP (₹{event.vipPrice})</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="quantity">Number of Tickets *</label>
                <input
                  type="number"
                  id="quantity"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  min="1"
                  max={availableSeats}
                  className={errors.quantity ? 'input-error' : ''}
                />
                {errors.quantity && <span className="error-text">{errors.quantity}</span>}
                <span className="helper-text">{availableSeats} tickets available</span>
              </div>

              <div className="form-group">
                <label htmlFor="paymentMethod">Payment Method</label>
                <select
                  id="paymentMethod"
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                >
                  <option value="card">Credit/Debit Card</option>
                  <option value="paypal">PayPal</option>
                  <option value="bank">Bank Transfer</option>
                </select>
                <span className="helper-text">This is a demo. No actual payment will be processed.</span>
              </div>

              <button type="submit" className="btn-primary btn-large">
                Confirm Booking
              </button>
            </form>
          </div>

          <div className="booking-summary">
            <div className="summary-card">
              <h2>Booking Summary</h2>
              <div className="summary-event">
                <img src={event.image} alt={event.title} />
                <div>
                  <h3>{event.title}</h3>
                  <p>{event.venue}</p>
                </div>
              </div>
              <div className="summary-details">
                <div className="summary-row">
                  <span>Ticket Type:</span>
                  <span className="summary-value">{formData.ticketType}</span>
                </div>
                <div className="summary-row">
                  <span>Quantity:</span>
                  <span className="summary-value">{formData.quantity}</span>
                </div>
                <div className="summary-row">
                  <span>Price per Ticket:</span>
                  <span className="summary-value">₹{ticketPrice}</span>
                </div>
                <div className="summary-divider"></div>
                <div className="summary-row summary-total">
                  <span>Total Amount:</span>
                  <span className="summary-value">₹{totalPrice}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;


