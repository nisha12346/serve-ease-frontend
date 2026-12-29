# ServeEase – Local Service Booking Platform

A responsive frontend prototype for a local services marketplace.

## Run locally
1. Download and extract the ZIP.
2. Open the `ServeEase` folder in Visual Studio Code.
3. Open `index.html` with the VS Code Live Server extension (or open the file in a browser).
4. Explore the service cards, booking form, and demo role dashboards.

## Included demo functionality
- Responsive landing page and service category cards.
- Search/filter services.
- Customer, Service Provider, and Admin demo role selection.
- Booking request form.
- Provider demo dashboard to accept or decline booking requests.
- Customer and Admin demo dashboards.
- Demo bookings stored in browser `localStorage`.

## Important project scope
This is a **frontend-only prototype**. Login/registration is a role-selection demo, not secure authentication. Booking data is stored only in the current browser. No real backend, MySQL database, payment processing, email, or provider verification is connected.

## Suggested next development phase
Build a Node.js + Express backend, connect a MySQL database, add secure authentication and role-based authorization, then replace the localStorage demo with API calls.
