import React, { useState } from 'react';
import { useEvents } from '../context/EventContext';
import './Admin.css';

const Admin = () => {
  const { events, bookings, addEvent, updateEvent } = useEvents();
  const [activeTab, setActiveTab] = useState('events');
  const [showAddEventForm, setShowAddEventForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  const [eventForm, setEventForm] = useState({
    title: '',
    date: '',
    time: '',
    venue: '',
    image: '',
    description: '',
    regularPrice: '',
    vipPrice: '',
    regularSeats: '',
    vipSeats: '',
  });

  const handleEventFormChange = (e) => {
    const { name, value } = e.target;
    setEventForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddEvent = (e) => {
    e.preventDefault();
    addEvent(eventForm);
    setEventForm({
      title: '',
      date: '',
      time: '',
      venue: '',
      image: '',
      description: '',
      regularPrice: '',
      vipPrice: '',
      regularSeats: '',
      vipSeats: '',
    });
    setShowAddEventForm(false);
  };

  const handleEditEvent = (event) => {
    setEditingEvent(event.id);
    setEventForm({
      title: event.title,
      date: event.date,
      time: event.time,
      venue: event.venue,
      image: event.image,
      description: event.description,
      regularPrice: event.regularPrice,
      vipPrice: event.vipPrice,
      regularSeats: event.regularSeats,
      vipSeats: event.vipSeats,
    });
    setShowAddEventForm(true);
  };

  const handleUpdateEvent = (e) => {
    e.preventDefault();
    updateEvent(editingEvent, eventForm);
    setEditingEvent(null);
    setShowAddEventForm(false);
    setEventForm({
      title: '',
      date: '',
      time: '',
      venue: '',
      image: '',
      description: '',
      regularPrice: '',
      vipPrice: '',
      regularSeats: '',
      vipSeats: '',
    });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="admin">
      <div className="container">
        <h1 className="admin-title">Admin Dashboard</h1>

        <div className="admin-tabs">
          <button 
            className={`tab-button ${activeTab === 'events' ? 'active' : ''}`}
            onClick={() => setActiveTab('events')}
          >
            Events Management
          </button>
          <button 
            className={`tab-button ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}
          >
            View Bookings ({bookings.length})
          </button>
        </div>

        {activeTab === 'events' && (
          <div className="admin-section">
            <div className="section-header">
              <h2>Events</h2>
              <button 
                className="btn-primary"
                onClick={() => {
                  setShowAddEventForm(!showAddEventForm);
                  setEditingEvent(null);
                  setEventForm({
                    title: '',
                    date: '',
                    time: '',
                    venue: '',
                    image: '',
                    description: '',
                    regularPrice: '',
                    vipPrice: '',
                    regularSeats: '',
                    vipSeats: '',
                  });
                }}
              >
                {showAddEventForm ? 'Cancel' : '+ Add New Event'}
              </button>
            </div>

            {showAddEventForm && (
              <div className="admin-form-card">
                <h3>{editingEvent ? 'Edit Event' : 'Add New Event'}</h3>
                <form onSubmit={editingEvent ? handleUpdateEvent : handleAddEvent} className="admin-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label>Event Title *</label>
                      <input
                        type="text"
                        name="title"
                        value={eventForm.title}
                        onChange={handleEventFormChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Date *</label>
                      <input
                        type="date"
                        name="date"
                        value={eventForm.date}
                        onChange={handleEventFormChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Time *</label>
                      <input
                        type="time"
                        name="time"
                        value={eventForm.time}
                        onChange={handleEventFormChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Venue *</label>
                      <input
                        type="text"
                        name="venue"
                        value={eventForm.venue}
                        onChange={handleEventFormChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Image URL *</label>
                    <input
                      type="url"
                      name="image"
                      value={eventForm.image}
                      onChange={handleEventFormChange}
                      placeholder="https://example.com/image.jpg"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Description *</label>
                    <textarea
                      name="description"
                      value={eventForm.description}
                      onChange={handleEventFormChange}
                      rows="4"
                      required
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Regular Price (₹) *</label>
                      <input
                        type="number"
                        name="regularPrice"
                        value={eventForm.regularPrice}
                        onChange={handleEventFormChange}
                        min="0"
                        step="0.01"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>VIP Price (₹) *</label>
                      <input
                        type="number"
                        name="vipPrice"
                        value={eventForm.vipPrice}
                        onChange={handleEventFormChange}
                        min="0"
                        step="0.01"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Regular Seats *</label>
                      <input
                        type="number"
                        name="regularSeats"
                        value={eventForm.regularSeats}
                        onChange={handleEventFormChange}
                        min="0"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>VIP Seats *</label>
                      <input
                        type="number"
                        name="vipSeats"
                        value={eventForm.vipSeats}
                        onChange={handleEventFormChange}
                        min="0"
                        required
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn-primary">
                    {editingEvent ? 'Update Event' : 'Add Event'}
                  </button>
                </form>
              </div>
            )}

            <div className="events-list">
              {events.length === 0 ? (
                <p className="no-data">No events available. Add your first event!</p>
              ) : (
                events.map(event => (
                  <div key={event.id} className="admin-event-card">
                    <img src={event.image} alt={event.title} />
                    <div className="admin-event-info">
                      <h3>{event.title}</h3>
                      <p><strong>Date:</strong> {formatDate(event.date)} at {event.time}</p>
                      <p><strong>Venue:</strong> {event.venue}</p>
                      <div className="event-stats">
                        <span>Regular: ₹{event.regularPrice} ({event.regularSeats} seats)</span>
                        <span>VIP: ₹{event.vipPrice} ({event.vipSeats} seats)</span>
                      </div>
                    </div>
                    <button 
                      className="btn-secondary"
                      onClick={() => handleEditEvent(event)}
                    >
                      Edit
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="admin-section">
            <h2>All Bookings</h2>
            {bookings.length === 0 ? (
              <p className="no-data">No bookings yet.</p>
            ) : (
              <div className="bookings-list">
                {bookings.map(booking => (
                  <div key={booking.bookingId} className="booking-card">
                    <div className="booking-header">
                      <div>
                        <h3>Booking ID: {booking.bookingId}</h3>
                        <p className="booking-date">{formatDate(booking.bookingDate)}</p>
                      </div>
                      <span className="booking-amount">₹{booking.totalPrice}</span>
                    </div>
                    <div className="booking-details">
                      <div className="booking-detail-row">
                        <span className="detail-label">Event:</span>
                        <span className="detail-value">{booking.eventName}</span>
                      </div>
                      <div className="booking-detail-row">
                        <span className="detail-label">Customer:</span>
                        <span className="detail-value">{booking.name}</span>
                      </div>
                      <div className="booking-detail-row">
                        <span className="detail-label">Email:</span>
                        <span className="detail-value">{booking.email}</span>
                      </div>
                      <div className="booking-detail-row">
                        <span className="detail-label">Phone:</span>
                        <span className="detail-value">{booking.phone}</span>
                      </div>
                      <div className="booking-detail-row">
                        <span className="detail-label">Tickets:</span>
                        <span className="detail-value">{booking.quantity} x {booking.ticketType}</span>
                      </div>
                      <div className="booking-detail-row">
                        <span className="detail-label">Payment:</span>
                        <span className="detail-value">{booking.paymentMethod.charAt(0).toUpperCase() + booking.paymentMethod.slice(1)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;


