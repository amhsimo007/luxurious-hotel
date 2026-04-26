# The Grand Elysium Hotel Website

A luxurious, high-end five-star hotel website built with React, TypeScript, Tailwind CSS, and Framer Motion.

![The Grand Elysium](https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2070&q=80)

## Overview

This is a comprehensive, feature-rich website for a luxury five-star hotel. It showcases the hotel's elegance through stunning visuals, smooth animations, and an intuitive user experience. The website includes a complete booking system, detailed service listings, photo gallery, and contact functionality.

## Features

### Core Sections

- **Hero Section** - Full-screen hero with parallax effect, animated particles, and compelling call-to-action
- **About** - Hotel history, awards, and signature with photo gallery
- **Rooms & Suites** - Interactive room cards with pricing, amenities, and booking integration
- **Services** - 12+ hotel services with icons and descriptions
- **Dining** - Restaurant listings with Michelin-star ratings and bar/lounge options
- **Spa & Wellness** - Treatment menu, facilities, and membership information
- **Gallery** - Filterable photo gallery with lightbox functionality
- **Testimonials** - Guest reviews carousel with auto-play
- **Booking System** - Complete reservation form with date picker and room selection
- **Contact** - Contact form with map integration and multiple contact methods

### Technical Highlights

- **Responsive Design** - Fully responsive across all devices
- **Smooth Animations** - Framer Motion animations and scroll-triggered reveals
- **Image Gallery** - Category filtering and lightbox modal
- **Carousel** - Auto-playing testimonials with dot navigation
- **Modal Booking** - Full-featured booking modal with form validation
- **Modern Typography** - Elegant serif (Cormorant Garamond) and sans-serif (Inter) fonts
- **Gold Accent Theme** - Sophisticated gold color scheme throughout

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Carousel:** Embla Carousel with Autoplay
- **Date Handling:** date-fns

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd hotel-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The build output will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
hotel-website/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Rooms.tsx
│   │   ├── Services.tsx
│   │   ├── Dining.tsx
│   │   ├── Spa.tsx
│   │   ├── Gallery.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Booking.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   └── BookingModal.tsx
│   ├── App.tsx          # Main app component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles & Tailwind
├── index.html           # HTML template
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
├── netlify.toml         # Netlify deployment config
└── package.json         # Dependencies
```

## Key Components

### Navbar
- Responsive navigation with mobile hamburger menu
- Scroll-triggered background transition
- Quick booking button

### Hero
- Full-screen parallax background
- Animated floating particles
- Five-star rating display
- Statistics counter

### Rooms
- Interactive room cards with hover effects
- Price display and amenity tags
- Direct booking integration

### Services
- 12 comprehensive hotel services
- Animated icon transitions
- Hover effects

### Gallery
- Category filtering (All, Hotel, Rooms, Dining, Spa)
- Lightbox modal with navigation
- Smooth image transitions

### Booking Modal
- Full reservation form
- Date selection
- Room type selection
- Guest information
- Form validation

## Design System

### Colors
- **Primary Gold:** `#c9a962`
- **Gold Dark:** `#a08040`
- **Gold Light:** `#e0c285`
- **Navy:** `#0f172a`
- **Cream:** `#faf8f5`
- **Charcoal:** `#1a1a1a`

### Typography
- **Headings:** Cormorant Garamond (serif)
- **Body:** Inter (sans-serif)

### Animations
- Fade-in-up on scroll
- Hover zoom on images
- Smooth page transitions
- Modal slide animations

## Deployment

The website is configured for deployment on Netlify:

1. Build the project: `npm run build`
2. Deploy the `dist` folder
3. The `netlify.toml` file handles redirects and build settings

## Performance

- Optimized images from Unsplash CDN
- Lazy loading for gallery images
- Minified CSS and JavaScript
- Fast initial load with Vite

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is created for demonstration purposes.

## Credits

- Images: Unsplash
- Icons: Lucide React
- Fonts: Google Fonts (Cormorant Garamond, Inter)

---

**The Grand Elysium** - Experience unparalleled luxury.
