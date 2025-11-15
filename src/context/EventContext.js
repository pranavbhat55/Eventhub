import React, { createContext, useContext, useState, useEffect } from "react";

const EventContext = createContext();

// =============================
// Custom Hook
// =============================
export const useEvents = () => {
  const context = useContext(EventContext);
  if (!context) throw new Error("useEvents must be used within EventProvider");
  return context;
};

// =============================
// Helpers
// =============================
const loadFromStorage = (key, fallback) => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback; // Prevents UI crash due to corrupted JSON
  }
};

// Default events
const DEFAULT_EVENTS = [
  {
    id: 1,
    title: "Summer Music Festival",
    date: "2024-07-15",
    time: "18:00",
    venue: "Central Park",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800",
    description:
      "Join us for an amazing summer music festival featuring top artists from around the world. Experience live performances, great food, and unforgettable memories.",
    regularPrice: 1500,
    vipPrice: 4500,
    regularSeats: 500,
    vipSeats: 100,
  },
  {
    id: 2,
    title: "Tech Conference 2024",
    date: "2024-08-20",
    time: "09:00",
    venue: "Convention Center",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
    description:
      "A comprehensive tech conference covering the latest trends in AI, cloud computing, and software development.",
    regularPrice: 2250,
    vipPrice: 6000,
    regularSeats: 300,
    vipSeats: 50,
  },
  {
    id: 3,
    title: "Comedy Night Special",
    date: "2024-09-10",
    time: "20:00",
    venue: "Grand Theater",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800",
    description:
      "An evening of laughter with renowned comedians. Get ready for a night full of jokes, stories, and pure entertainment.",
    regularPrice: 1200,
    vipPrice: 3000,
    regularSeats: 400,
    vipSeats: 80,
  },
  {
    id: 4,
    title: "Goa Beach Music Festival",
    date: "2024-10-05",
    time: "17:00",
    venue: "Baga Beach, Goa",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800",
    description:
      "Experience the ultimate beach party in Goa! Dance to the beats of international DJs, enjoy delicious Goan cuisine, and watch the sunset over the Arabian Sea. A perfect blend of music, culture, and beach vibes.",
    regularPrice: 2000,
    vipPrice: 5000,
    regularSeats: 800,
    vipSeats: 150,
  },
  {
    id: 5,
    title: "Bollywood Dance Show",
    date: "2024-08-25",
    time: "19:30",
    venue: "Royal Opera House",
    image:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800",
    description:
      "Witness spectacular Bollywood dance performances by renowned choreographers and dancers. A colorful extravaganza of Indian cinema's most iconic dance numbers.",
    regularPrice: 1800,
    vipPrice: 4000,
    regularSeats: 600,
    vipSeats: 120,
  },
  {
    id: 6,
    title: "Food & Wine Festival",
    date: "2024-09-20",
    time: "12:00",
    venue: "Hyatt Regency",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800",
    description:
      "Indulge in a culinary journey featuring dishes from top chefs, wine tastings, live cooking demonstrations, and food competitions. A paradise for food lovers!",
    regularPrice: 2500,
    vipPrice: 5500,
    regularSeats: 350,
    vipSeats: 80,
  },
  {
    id: 7,
    title: "Classical Music Concert",
    date: "2024-10-15",
    time: "18:30",
    venue: "NCPA, Mumbai",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800",
    description:
      "An evening of classical music featuring renowned Indian classical musicians. Experience the soulful melodies of sitar, tabla, and flute in an intimate setting.",
    regularPrice: 1500,
    vipPrice: 3500,
    regularSeats: 400,
    vipSeats: 100,
  },
  {
    id: 8,
    title: "Stand-up Comedy Special",
    date: "2024-09-05",
    time: "20:00",
    venue: "Comedy Store",
    image:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800",
    description:
      "Laugh your heart out with India's top stand-up comedians. An evening filled with hilarious jokes, witty observations, and non-stop entertainment.",
    regularPrice: 1000,
    vipPrice: 2500,
    regularSeats: 300,
    vipSeats: 60,
  },
];

// =============================
// Provider
// =============================
export const EventProvider = ({ children }) => {
  const [events, setEvents] = useState(() =>
    loadFromStorage("events", DEFAULT_EVENTS)
  );

  const [bookings, setBookings] = useState(() =>
    loadFromStorage("bookings", [])
  );

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem("bookings", JSON.stringify(bookings));
  }, [bookings]);

  // =============================
  // Event CRUD
  // =============================

  const addEvent = (event) => {
    const newEvent = {
      ...event,
      id: Date.now(),
      regularSeats: Number(event.regularSeats || 0),
      vipSeats: Number(event.vipSeats || 0),
    };
    setEvents((prev) => [...prev, newEvent]);
  };

  const updateEvent = (id, updatedEvent) => {
    setEvents((prev) =>
      prev.map((e) =>
        e.id === id ? { ...e, ...updatedEvent } : e
      )
    );
  };

  const getEvent = (id) => events.find((e) => e.id === Number(id));

  // =============================
  // Booking Logic
  // =============================

  const addBooking = (booking) => {
    const event = events.find((e) => e.id === booking.eventId);
    if (!event) return null;

    const seatsKey = booking.ticketType === "VIP" ? "vipSeats" : "regularSeats";
    const availableSeats = event[seatsKey];

    // Prevent negative seat booking
    if (booking.quantity > availableSeats) {
      throw new Error("Not enough seats available");
    }

    const newBooking = {
      ...booking,
      bookingId: `BK${Date.now()}`,
      bookingDate: new Date().toISOString(),
    };

    // Add booking
    setBookings((prev) => [...prev, newBooking]);

    // Deduct seats
    updateEvent(event.id, {
      [seatsKey]: availableSeats - booking.quantity,
    });

    return newBooking.bookingId;
  };

  const getBooking = (bookingId) =>
    bookings.find((b) => b.bookingId === bookingId);

  // =============================
  // Returned Value
  // =============================
  return (
    <EventContext.Provider
      value={{
        events,
        bookings,
        addEvent,
        updateEvent,
        addBooking,
        getEvent,
        getBooking,
      }}
    >
      {children}
    </EventContext.Provider>
  );
};
