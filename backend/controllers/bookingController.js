import { db } from "../config/db.js";

// CREATE BOOKING
export const addBooking = (req, res) => {
  const { eventId, name, email, phone, ticketType, quantity } = req.body;

  if (!eventId || !name || !email || !phone || !ticketType || !quantity) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const bookingId = "BK" + Date.now();

  // Find event
  db.query("SELECT * FROM events WHERE id = ?", [eventId], (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    if (rows.length === 0)
      return res.status(404).json({ error: "Event not found" });

    const event = rows[0];
    const seatColumn = ticketType === "VIP" ? "vipSeats" : "regularSeats";

    // Check seat availability
    if (event[seatColumn] < quantity) {
      return res.status(400).json({ error: "Not enough seats available" });
    }

    // Insert booking
    const bookingQuery = `
      INSERT INTO bookings 
      (bookingId, eventId, name, email, phone, ticketType, quantity, bookingDate)
      VALUES (?)
    `;

    const values = [
      bookingId,
      eventId,
      name,
      email,
      phone,
      ticketType,
      quantity,
      new Date(),
    ];

    db.query(bookingQuery, [values], (err) => {
      if (err) return res.status(500).json({ error: err });

      // Deduct seats
      const updateSeatsQuery = `
        UPDATE events 
        SET ${seatColumn} = ${seatColumn} - ? 
        WHERE id = ?
      `;

      db.query(updateSeatsQuery, [quantity, eventId], (err) => {
        if (err) return res.status(500).json({ error: err });

        return res.json({
          success: true,
          message: "Booking successful",
          bookingId,
        });
      });
    });
  });
};
