import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useEvents } from '../context/EventContext';
import './Confirmation.css';

const Confirmation = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const { getBooking } = useEvents();
  const booking = getBooking(bookingId);

  if (!booking) {
    return (
      <div className="confirmation">
        <div className="container">
          <div className="error-message">
            <h2>Booking Not Found</h2>
            <p>The booking you're looking for doesn't exist.</p>
            <button className="btn-primary" onClick={() => navigate('/')}>
              Go Back Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="confirmation">
      <div className="container">
        <div className="confirmation-content">
          <div className="success-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" fill="#10b981" opacity="0.2"/>
              <path d="M9 12l2 2 4-4" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          
          <h1 className="confirmation-title">Booking Confirmed!</h1>
          <p className="confirmation-subtitle">
            Your tickets have been successfully booked. We've sent a confirmation email to {booking.email}
          </p>

          <div className="confirmation-card">
            <div className="confirmation-header">
              <div>
                <h2>Booking Details</h2>
                <p className="booking-id">Booking ID: {booking.bookingId}</p>
              </div>
            </div>

            <div className="confirmation-body">
              <div className="detail-section">
                <h3>Event Information</h3>
                <div className="detail-row">
                  <span className="detail-label">Event Name:</span>
                  <span className="detail-value">{booking.eventName}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Ticket Type:</span>
                  <span className="detail-value">{booking.ticketType}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Number of Tickets:</span>
                  <span className="detail-value">{booking.quantity}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Total Amount:</span>
                  <span className="detail-value highlight">₹{booking.totalPrice}</span>
                </div>
              </div>

              <div className="detail-section">
                <h3>Customer Information</h3>
                <div className="detail-row">
                  <span className="detail-label">Name:</span>
                  <span className="detail-value">{booking.name}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Email:</span>
                  <span className="detail-value">{booking.email}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Phone:</span>
                  <span className="detail-value">{booking.phone}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Payment Method:</span>
                  <span className="detail-value">{booking.paymentMethod.charAt(0).toUpperCase() + booking.paymentMethod.slice(1)}</span>
                </div>
              </div>

              <div className="detail-section">
                <h3>Booking Information</h3>
                <div className="detail-row">
                  <span className="detail-label">Booking Date:</span>
                  <span className="detail-value">{formatDate(booking.bookingDate)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="confirmation-actions">
            <button className="btn-primary btn-large" onClick={() => navigate('/')}>
              Browse More Events
            </button>
            <button className="btn-secondary" onClick={() => window.print()}>
              Print Ticket
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Confirmation;


