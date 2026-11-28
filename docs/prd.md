# Voltora - Product Requirements (PRD)

**Course:** IT645 Web and Mobile Development
**Team:** Dhrumil Doshi (202512088), Harsh Rathod (202512086)
**Stack:** MERN (MongoDB, Express, React, Node.js)

## 1. Overview

Voltora is a web app to find EV charging stations and book a charging slot.
Users can search stations, see details and location on a map, book a slot, cancel it and
view their booking history. An admin manages stations and bookings.
The app uses sample station data and simulated bookings.

## 2. User roles

| Role | Can do |
|---|---|
| Visitor (not logged in) | Browse, search and filter stations, view details and map, register, log in |
| User | Everything above, book a slot, cancel own booking, see own booking history |
| Admin | Log in, add / update / view / delete stations, view all bookings, change booking status, delete a booking |

Every new registration is a `user`. An admin is made by changing `role` to `admin` in
MongoDB Compass / Atlas.

## 3. Features by module

### Module 1: Authentication (Dhrumil)
- Register with name, email and password (password stored hashed)
- Log in and receive a JWT
- Protected routes in backend and frontend
- View own profile details (name, email, role)
- Log out

### Module 2: Station discovery (Dhrumil)
- List all stations
- Search by station name
- Filter by city and charger type
- Sort by price or power
- Pagination
- Station details page
- Map showing the station location

### Module 3: Booking management (Harsh)
- Book a slot by choosing a date and time slot
- A slot cannot be booked if all charging points are already taken
- Booking history of the logged-in user
- Cancel a booking

### Module 4: Admin (Harsh)
- Add, update, view and delete stations
- View all bookings, filter by status
- Mark a booking as completed or cancelled
- Delete a booking

Each member does the frontend, backend and Postman testing of their own modules.

## 4. Common requirements (both)

- Semantic HTML, mobile-first responsive layout (clean on mobile, tablet, and desktop), Tailwind CSS
- Loading, success and error messages on every page that calls the backend
- Correct HTTP status codes and error handling
- README, short report with screenshots, GitHub repository, deployed URL

## 5. Out of scope

- Smart-socket or any charging hardware
- Real charging-network (CPO) APIs
- Online payments
- Live charger control or live charger status
- Mobile app (web only)
- Password reset, email or SMS notifications, reviews and ratings
