import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useEvents } from '../context/EventContext';
import './Home.css';

const Home = () => {
  const { events } = useEvents();
  const navigate = useNavigate();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="home">
      <div className="container">
        <section className="hero">
          <h1 className="hero-title">Discover Amazing Events</h1>
          <p className="hero-subtitle">
            Book your tickets for the best events happening around you
          </p>
        </section>

        <section className="events-section">
          <h2 className="section-title">Upcoming Events</h2>
          {events.length === 0 ? (
            <div className="no-events">
              <p>No events available at the moment. Check back later!</p>
            </div>
          ) : (
            <div className="events-grid">
              {events.map(event => (
                <div key={event.id} className="event-card">
                  <div className="event-image">
                    <img src={event.image} alt={event.title} />
                  </div>
                  <div className="event-content">
                    <h3 className="event-title">{event.title}</h3>
                    <div className="event-info">
                      <div className="info-item">
                        <span className="info-icon">📅</span>
                        <span>{formatDate(event.date)}</span>
                      </div>
                      <div className="info-item">
                        <span className="info-icon">🕐</span>
                        <span>{event.time}</span>
                      </div>
                      <div className="info-item">
                        <span className="info-icon">📍</span>
                        <span>{event.venue}</span>
                      </div>
                    </div>
                    <div className="event-pricing">
                      <span className="price-label">From</span>
                      <span className="price">₹{event.regularPrice}</span>
                    </div>
                    <button 
                      className="btn-primary"
                      onClick={() => navigate(`/event/${event.id}`)}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Home;


