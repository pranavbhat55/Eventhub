import React, { createContext, useContext, useState, useEffect } from "react";

const EventContext = createContext();

export const useEvents = () => {
  const context = useContext(EventContext);
  if (!context) throw new Error("useEvents must be used within EventProvider");
  return context;
};

// Load safely from localStorage
const load = (key, fallback) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
};

export const EventProvider = ({ children }) => {
  const [events, setEvents] = useState(() => load("events", []));
  const [bookings, setBookings] = useState(() => load("bookings", []));

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem("bookings", JSON.stringify(bookings));
  }, [bookings]);

  // ======================
  // ADD Event
  // ======================
  const addEvent = (event) => {
    const newEvent = {
      ...event,
      id: Date.now(),
      regularSeats: Number(event.regularSeats) || 0,
      vipSeats: Number(event.vipSeats) || 0,
    };
    setEvents((prev) => [...prev, newEvent]);
  };

  // ======================
  // UPDATE Event
  // ======================
  const updateEvent = (id, updatedEvent) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === id ? { ...e, ...updatedEvent } : e))
    );
  };

  // ======================
  // GET Event (details page)
  // ======================
  const getEvent = (id) => {
    return events.find((e) => e.id === Number(id));
  };

  // ======================
  // ADD Booking
  // ======================
  const addBooking = (booking) => {
    const event = events.find((e) => e.id === booking.eventId);
    if (!event) return null;

    const seatType = booking.ticketType === "VIP" ? "vipSeats" : "regularSeats";

    if (event[seatType] < booking.quantity) {
      throw new Error("Not enough seats available");
    }

    const newBooking = {
      ...booking,
      bookingId: "BK" + Date.now(),
      bookingDate: new Date().toISOString(),
    };

    setBookings((prev) => [...prev, newBooking]);

    updateEvent(event.id, {
      [seatType]: event[seatType] - booking.quantity,
    });

    return newBooking.bookingId;
  };

  // ======================
  // GET Booking (confirmation page)
  // ======================
  const getBooking = (bookingId) => {
    return bookings.find((b) => b.bookingId === bookingId);
  };

  return (
    <EventContext.Provider
      value={{
        events,
        bookings,
        addEvent,
        updateEvent,
        getEvent,
        addBooking,
        getBooking,
      }}
    >
      {children}
    </EventContext.Provider>
  );
};
