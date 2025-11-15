import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useEvents } from '../context/EventContext';
import './EventDetails.css';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getEvent } = useEvents();
  const event = getEvent(id);
  const [selectedTicketType, setSelectedTicketType] = useState('Regular');

  if (!event) {
    return (
      <div className="event-details">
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

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const selectedPrice = selectedTicketType === 'VIP' ? event.vipPrice : event.regularPrice;
  const availableSeats = selectedTicketType === 'VIP' ? event.vipSeats : event.regularSeats;

  return (
    <div className="event-details">
      <div className="container">
        <button className="back-button" onClick={() => navigate('/')}>
          ← Back to Events
        </button>

        <div className="event-details-content">
          <div className="event-image-large">
            <img src={event.image} alt={event.title} />
          </div>

          <div className="event-info-section">
            <h1 className="event-title-large">{event.title}</h1>
            
            <div className="event-meta">
              <div className="meta-item">
                <span className="meta-icon">📅</span>
                <div>
                  <div className="meta-label">Date</div>
                  <div className="meta-value">{formatDate(event.date)}</div>
                </div>
              </div>
              <div className="meta-item">
                <span className="meta-icon">🕐</span>
                <div>
                  <div className="meta-label">Time</div>
                  <div className="meta-value">{event.time}</div>
                </div>
              </div>
              <div className="meta-item">
                <span className="meta-icon">📍</span>
                <div>
                  <div className="meta-label">Venue</div>
                  <div className="meta-value">{event.venue}</div>
                </div>
              </div>
            </div>

            <div className="event-description">
              <h2>About This Event</h2>
              <p>{event.description}</p>
            </div>

            <div className="ticket-selection">
              <h2>Select Ticket Type</h2>
              <div className="ticket-types">
                <div 
                  className={`ticket-type-card ${selectedTicketType === 'Regular' ? 'selected' : ''}`}
                  onClick={() => setSelectedTicketType('Regular')}
                >
                  <div className="ticket-type-header">
                    <h3>Regular</h3>
                    <span className="ticket-price">₹{event.regularPrice}</span>
                  </div>
                  <div className="ticket-availability">
                    {event.regularSeats} seats available
                  </div>
                </div>
                <div 
                  className={`ticket-type-card ${selectedTicketType === 'VIP' ? 'selected' : ''}`}
                  onClick={() => setSelectedTicketType('VIP')}
                >
                  <div className="ticket-type-header">
                    <h3>VIP</h3>
                    <span className="ticket-price">₹{event.vipPrice}</span>
                  </div>
                  <div className="ticket-availability">
                    {event.vipSeats} seats available
                  </div>
                </div>
              </div>

              <div className="selected-ticket-summary">
                <div className="summary-row">
                  <span>Selected:</span>
                  <span className="summary-value">{selectedTicketType} Ticket</span>
                </div>
                <div className="summary-row">
                  <span>Price:</span>
                  <span className="summary-value">₹{selectedPrice}</span>
                </div>
                <div className="summary-row">
                  <span>Available Seats:</span>
                  <span className="summary-value">{availableSeats}</span>
                </div>
              </div>

              <button 
                className="btn-primary btn-large"
                onClick={() => navigate(`/booking/${event.id}`, { 
                  state: { ticketType: selectedTicketType } 
                })}
                disabled={availableSeats === 0}
              >
                {availableSeats === 0 ? 'Sold Out' : 'Proceed to Book'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;


