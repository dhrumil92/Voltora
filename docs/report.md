# Voltora — IT645 Course Project Report

**Course:** IT645 Web and Mobile Development  
**Team Members:**
- Dhrumil Doshi (202512088)
- Harsh Rathod (202512086)

**GitHub Repository:** https://github.com/dhrumil92/Voltora  
**Deployed URL:** https://voltora-ji8m.onrender.com

---

## 1. Project Overview

Voltora is a mobile-first responsive EV Charging Station Finder and Slot Booking web application built with the MERN stack (MongoDB Atlas, Express, React, and Node.js). Visitors can browse, search, filter, and sort EV charging stations and view station locations on an embedded OpenStreetMap map. Logged-in users can book 1-hour charging slots and manage their bookings, while admins can manage stations and all user bookings.

---

## 2. Module Ownership & Contributions

### Dhrumil Doshi (202512088) — Authentication & Station Discovery
- **Backend:** `User` Mongoose schema (`bcryptjs` password hashing), JWT login and `authenticateToken` middleware, `/api/auth/*` endpoints, `Station` schema, sample `seed.js`, and `GET /api/stations` (search, city/charger filter, price/power sort, pagination, single station by ID).
- **Frontend:** `AuthContext` (`localStorage` persistence + expired-token logout prompt), mobile-first `Navbar`, `Footer`, `ProtectedRoute`, `LoginPage`, `RegisterPage`, `StationsPage` (`StationFilter`, `StationCard`), and `StationDetailsPage` (`StationMap` using OpenStreetMap embed).
- **Testing:** Postman tests for health check, registration (including duplicate email `400`), login (including wrong password `401`), profile (`200`, `401`, `403`), station search/filter/sort/pagination, and station by ID (`200`, `400`, `404`).

### Harsh Rathod (202512086) — Booking Management & Admin Panel
- **Backend:** `Booking` Mongoose schema, `requireAdmin` middleware, protected station CRUD (`POST`, `PUT`, `DELETE /api/stations`), slot availability checking (`countDocuments` against `totalSlots`), user bookings (`POST /api/bookings`, `GET /api/bookings/my`, `PATCH /api/bookings/:id/cancel`), and admin bookings (`GET /api/bookings?status=`, `PATCH /api/bookings/:id/status`, `DELETE /api/bookings/:id`).
- **Frontend:** `BookingForm`, `BookingCard`, `MyBookingsPage` (with cancel confirmation), `StationForm`, `AdminStationsPage` (mobile cards + desktop table, edit/delete confirmation), and `AdminBookingsPage` (status filter, Complete/Cancel/Delete actions).
- **Testing:** Postman tests for station CRUD (`201`, `400`, `200`, `404`, `401` no token), booking creation (`201`, `403` bad token, `400` slot full), booking history (`200`), cancel (`200`, `403`), and admin booking status/delete (`200`, `400`).

---

## 3. UI Screenshots

Screenshots captured from the deployed app ([https://voltora-ji8m.onrender.com](https://voltora-ji8m.onrender.com)) on desktop, tablet, and mobile viewports are saved under `docs/screenshots/ui/`:

1. **Stations Listing & Filters (Desktop):** `docs/screenshots/ui/stations-list.png`
2. **Login Page (Mobile):** `docs/screenshots/ui/login-mobile.png`
3. **My Bookings (Mobile):** `docs/screenshots/ui/my-bookings-mobile.png`
4. **Admin Stations (Mobile):** `docs/screenshots/ui/admin-stations-mobile.png`
5. **Admin Stations (Tablet):** `docs/screenshots/ui/admin-stations-tablet.png`

---

## 4. Postman API Testing Screenshots

All API test screenshots are stored in `docs/screenshots/postman/`:

- **Setup & Health:** `00-health-check-200.png`
- **Auth (Dhrumil):**
  - `01-auth-register-201.png`, `04-auth-register-duplicate-email-400.png`
  - `02-auth-login-200.jpg`, `03-auth-login-wrong-password-401.png`
  - `05-auth-profile-200.jpg`, `06-auth-profile-invalid-token-403.png`, `07-auth-profile-missing-token-401.png`
- **Stations Discovery (Dhrumil):**
  - `08-stations-get-all-200.png`
  - `15-stations-search-200.jpg`, `16-stations-filter-sort-page-200.jpg`, `17-stations-search-no-results-200.png`
  - `25-station-by-id-200.png`, `26-station-by-id-invalid-400.png`, `27-station-by-id-not-found-404.png`
- **Admin Stations (Harsh):**
  - `09-stations-create-201.jpg`, `10-stations-create-missing-fields-400.jpg`, `18-stations-create-no-token-401.png`
  - `11-stations-update-200.jpg`, `12-stations-update-invalid-id-400.jpg`
  - `13-stations-delete-200.jpg`, `14-stations-delete-not-found-404.png`
- **Bookings & Admin Bookings (Harsh):**
  - `19-bookings-create-bad-token-403.png`, `20-bookings-create-201.jpg`, `21-bookings-slot-full-400.png`
  - `22-bookings-my-200.jpg`, `23-bookings-cancel-200.jpg`, `24-bookings-cancel-bad-token-403.png`
  - `28-admin-bookings-filter-200.jpg`, `29-admin-bookings-invalid-status-400.png`, `30-admin-bookings-status-completed-200.jpg`, `31-admin-bookings-delete-200.jpg`
