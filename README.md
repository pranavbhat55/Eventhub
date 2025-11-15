# Event Ticket Booking System

A clean, modern, and professional React-based event ticket booking system with a beautiful UI design.

## Features

- **Home Page** - Browse upcoming events with beautiful event cards
- **Event Details Page** - View event information, select ticket types (Regular/VIP), and see available seats
- **Ticket Booking Page** - Complete booking form with customer details and payment method selection
- **Booking Confirmation Page** - Display booking confirmation with all details
- **Admin Dashboard** - Manage events, view bookings, and control ticket availability

## Design Features

- Modern, clean UI with professional color palette
- Responsive design (mobile-friendly)
- Beautiful card layouts with subtle shadows and gradients
- Inter and Poppins fonts for a modern look
- Smooth transitions and hover effects
- Consistent header and footer across all pages

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
src/
├── components/          # Reusable components (Header, Footer)
├── pages/              # Page components
│   ├── Home.js         # Home page with event listings
│   ├── EventDetails.js # Event details page
│   ├── Booking.js      # Booking form page
│   ├── Confirmation.js # Booking confirmation page
│   └── Admin.js        # Admin dashboard
├── context/            # React Context for state management
│   └── EventContext.js # Events and bookings state
├── App.js              # Main app component with routing
└── index.js            # Entry point
```

## Technologies Used

- React 18
- React Router DOM 6
- CSS3 (Modern styling with Flexbox/Grid)
- LocalStorage (for data persistence)

## Features in Detail

### Home Page
- Displays all upcoming events in a responsive grid
- Each event card shows image, title, date, time, venue, and price
- "Book Now" button navigates to event details

### Event Details Page
- Full event description
- Ticket type selection (Regular/VIP)
- Real-time seat availability
- Price display for selected ticket type

### Booking Page
- Customer information form (name, email, phone)
- Ticket quantity selector
- Payment method selection (dummy)
- Live booking summary sidebar
- Form validation

### Confirmation Page
- Success message with booking ID
- Complete booking details
- Customer and event information
- Print ticket option

### Admin Dashboard
- Add new events with full details
- Edit existing events
- View all bookings
- Manage ticket availability
- Tab-based navigation

## Data Persistence

The app uses browser LocalStorage to persist:
- Events data
- Bookings data

Data persists across page refreshes and browser sessions.

## Customization

You can customize:
- Colors in CSS files (primary color: #6366f1)
- Fonts (currently using Inter and Poppins from Google Fonts)
- Event images (using Unsplash URLs by default)
- Styling in individual component CSS files

## License

This project is open source and available for educational purposes.


