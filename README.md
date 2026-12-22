# LUXE — Indian Luxury Resorts & Heritage Stays

Designed and curated by **Aaina Saini** (`aainasaini@gmail.com`).

## Contact & Flagship Details
- **Creator:** Aaina Saini
- **Email:** `aainasaini@gmail.com`
- **Phone / WhatsApp:** `+91 294 242 8190`
- **Flagship Address:** 24 Lake Pichola Road, Chandpole, Udaipur, Rajasthan 313001, India (`24.5764° N, 73.6805° E`)

## What Was Built
- **Pure Architectural Monochrome Theme** (gallery white, carbon black, silver-grey & warm oak) across all 5 pages (`index.html`, `hotel.html`, `services.html`, `blog.html`, `contact.html`).
- **Editorial Typography:** `Newsreader` display serif + `DM Sans` UI/body sans.
- **Indian Luxury Properties & INR (`₹`) Pricing:** Curated stays across Udaipur, North Goa, Jaipur, Varkala (Kerala), Jodhpur, Coorg, Alleppey, and Rishikesh.
- **Kinetic Motion & Interactions** (`css/luxe-theme.css` + `js/luxe-app.js`):
  - Animated 5-panel page transition curtain with LUXE wordmark
  - Scroll-linked parallax hero, progress ribbon, and horizontal marquee drift
  - **Pinned horizontal "Scroll through the moments" gallery** (smoothly steps `01 / 05` → `05 / 05` with progress bar & arrow controls on desktop, native snap swipe on mobile)
  - Clip-path image shutter reveals, subtle 3D card tilt hover, animated counters, and smooth tab/filter transitions
  - Native browser cursor (no custom cursor follower) and full `prefers-reduced-motion` support
- **Step-by-Step Booking Drawer & Interactive Range Calendar:**
  - Triggered from **every** Book Now button (Home hero, Featured Stays, Stays page cards, header, CTAs) and the Home Availability bar
  - `1. Property & Interactive Date Range Calendar → 2. Guests & Contact → 3. Review & Confirm`
  - Blocks past dates, highlights check-in/check-out & hover preview range, quick-night buttons, live nights & 12% tax estimate in `₹`
- **Interactive Blog Reader Modal** (`blog.html` & Home Journal previews) and **English Google Maps Embed** (`contact.html`, no API key exposed).
- **Direct Email via Nodemailer** (`server.js`):
  - `POST /api/book` — sends styled HTML booking requests (in `₹`) directly to `aainasaini@gmail.com`
  - `POST /api/contact` — sends contact inquiries directly to `aainasaini@gmail.com`
  - `POST /api/subscribe` — logs/emails newsletter signups
  - Automatic pre-filled `mailto:aainasaini@gmail.com` fallback if opened without the Node server

## High-Resolution Imagery
- All 18 JPEGs in `images/` were replaced from blurred template placeholders with crisp, warm architectural photography (`126 KB – 1.0 MB` each).

## Running with Live Nodemailer Emails

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy the environment template:
   ```bash
   cp .env.example .env
   ```
3. Generate a **Gmail App Password** (Google Account → Security → 2-Step Verification → App passwords) and update `.env`:
   ```env
   BOOKING_TO_EMAIL=aainasaini@gmail.com
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_SECURE=true
   SMTP_USER=aainasaini@gmail.com
   SMTP_PASS=your_16_char_app_password
   SMTP_FROM="LUXE Reservations <aainasaini@gmail.com>"
   ```
4. Start the server:
   ```bash
   npm start
   ```
5. Open `http://localhost:3000`

> **Tip:** Without `.env`, the server runs in **preview mode** — bookings return a confirmation reference (`LX-...`) and print the formatted email straight to your terminal console.
