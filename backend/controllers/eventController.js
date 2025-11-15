import { db } from "../config/db.js";

// =============================
// GET ALL EVENTS
// =============================
export const getEvents = (req, res) => {
  db.query("SELECT * FROM events", (err, result) => {
    if (err) return res.status(500).json({ error: err });
    return res.json(result);
  });
};

// =============================
// ADD EVENT
// =============================
export const addEvent = (req, res) => {
  const {
    title,
    description,
    date,
    time,
    venue,
    image,
    regularPrice,
    vipPrice,
    regularSeats,
    vipSeats,
  } = req.body;

  const q = `
    INSERT INTO events 
    (title, description, date, time, venue, image, regularPrice, vipPrice, regularSeats, vipSeats)
    VALUES (?)
  `;

  const values = [
    title,
    description,
    date,
    time,
    venue,
    image,
    regularPrice,
    vipPrice,
    regularSeats,
    vipSeats,
  ];

  db.query(q, [values], (err) => {
    if (err) return res.status(500).json({ error: err });
    return res.json({ message: "Event added successfully" });
  });
};

// =============================
// UPDATE EVENT
// =============================
export const updateEvent = (req, res) => {
  const id = req.params.id;
  const data = req.body;

  const q = `
    UPDATE events SET 
    title=?, description=?, date=?, time=?, venue=?, image=?,
    regularPrice=?, vipPrice=?, regularSeats=?, vipSeats=?
    WHERE id=?
  `;

  const values = [
    data.title,
    data.description,
    data.date,
    data.time,
    data.venue,
    data.image,
    data.regularPrice,
    data.vipPrice,
    data.regularSeats,
    data.vipSeats,
    id,
  ];

  db.query(q, values, (err) => {
    if (err) return res.status(500).json({ error: err });
    return res.json({ message: "Event updated successfully" });
  });
};

// =============================
// DELETE EVENT
// =============================
export const deleteEvent = (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM events WHERE id = ?", [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    return res.json({ message: "Event deleted successfully" });
  });
};
