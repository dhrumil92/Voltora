# Voltora — EV Charging Station Finder & Booking System

**Course:** IT645 Web and Mobile Development (M.Sc. IT, DAU)  
**Team:**
- **Dhrumil Doshi (202512088)** — Authentication & Station Discovery
- **Harsh Rathod (202512086)** — Booking Management & Admin Panel

**Live URL:** https://voltora-ji8m.onrender.com

---

## 1. Description & Features

Voltora is a mobile-first responsive MERN web application for finding EV charging stations and booking 1-hour charging slots (with sample station data and simulated slot reservations).

### Features by Role
- **Visitor (public):**
  - Browse charging stations with pagination
  - Search stations by name, filter by city and charger type (`CCS2`, `CHAdeMO`, `Type 2`), and sort by price or power
  - View station details and location on an embedded OpenStreetMap map
  - Register and log in
- **User (logged in with JWT):**
  - Book a charging slot by date and time slot (prevents booking when `totalSlots` are full)
  - View personal booking history and cancel active bookings
- **Admin:**
  - Add, edit (`PUT`), and delete charging stations
  - View all bookings, filter by status, mark bookings as `completed` or `cancelled`, and delete bookings

---

## 2. Tech Stack

- **Frontend:** React, Vite, React Router (`react-router-dom`), Tailwind CSS v4, Fetch API, OpenStreetMap `<iframe>` embed
- **Backend:** Node.js, Express, Mongoose, MongoDB Atlas, `bcryptjs`, `jsonwebtoken`, `cors`, `morgan`, `dotenv`

---

## 3. Environment Variables

Create `server/.env` (see `server/.env.example`):

| Variable | Description | Example |
|---|---|---|
| `PORT` | Port for the Express server | `5000` |
| `MONGO_URI` | MongoDB Atlas connection string | `mongodb+srv://<user>:<password>@cluster.mongodb.net/voltora` |
| `JWT_SECRET` | Secret key used to sign JWT tokens | `your_secret_key` |

---

## 4. Installation & Running Locally

### Prerequisites
- Node.js 20+ and npm 10+
- A MongoDB Atlas cluster and connection string

### Steps
1. **Install backend dependencies and configure `.env`:**
   ```bash
   cd server
   npm install
   ```
   Copy `server/.env.example` to `server/.env` and add your `MONGO_URI` and `JWT_SECRET`.

2. **Seed sample charging stations:**
   ```bash
   npm run seed
   ```

3. **Start the backend server:**
   ```bash
   npm run dev
   ```
   The API runs on `http://localhost:5000`.

4. **Install and run the React frontend (in a second terminal):**
   ```bash
   cd client
   npm install
   npm run dev
   ```
   The frontend runs on `http://localhost:5173`.

5. **Production build (single Express server serving React):**
   ```bash
   cd client
   npm run build
   cd ../server
   npm start
   ```

### Creating an Admin User
Every registered account defaults to `role: "user"`. To promote a user to admin, change their `role` field from `"user"` to `"admin"` in MongoDB Atlas / Compass, then log out and log back in.

---

## 5. Project Structure

```text
Project/
  .gitignore
  README.md
  docs/
    prd.md
    architecture.md
    phases.md
    report.md
    screenshots/postman/
  server/
    server.js
    seed.js
    package.json
    .env.example
    models/
      db.js
      User.js
      Station.js
      Booking.js
    controllers/
      authController.js
      stationController.js
      adminStationController.js
      bookingController.js
    routes/
      authRoutes.js
      stationRoutes.js
      adminStationRoutes.js
      bookingRoutes.js
    middleware/
      authMiddleware.js
      adminMiddleware.js
      errorHandler.js
    public/
  client/
    index.html
    package.json
    vite.config.js
    src/
      main.jsx
      App.jsx
      index.css
      api.js
      context/
        AuthContext.jsx
      components/
        common/
          Navbar.jsx, Footer.jsx, Loading.jsx, ErrorMessage.jsx, ProtectedRoute.jsx
        stations/
          StationCard.jsx, StationFilter.jsx, StationMap.jsx
        booking/
          BookingForm.jsx, BookingCard.jsx
        admin/
          StationForm.jsx
      pages/
        StationsPage.jsx, StationDetailsPage.jsx
        LoginPage.jsx, RegisterPage.jsx
        MyBookingsPage.jsx
        AdminStationsPage.jsx, AdminBookingsPage.jsx
```

---

## 6. API Endpoints

`"Token"` = requires `Authorization: Bearer <token>`. `"Admin"` = requires Token + `role === "admin"`.

| Method | Endpoint | Access | Owner | Purpose |
|---|---|---|---|---|
| `GET` | `/api/health` | Public | Dhrumil | API health check |
| `POST` | `/api/auth/register` | Public | Dhrumil | Register new user |
| `POST` | `/api/auth/login` | Public | Dhrumil | Log in and receive JWT |
| `GET` | `/api/auth/profile` | Token | Dhrumil | Get logged-in user profile |
| `GET` | `/api/stations` | Public | Dhrumil | List, search, filter, sort, paginate stations |
| `GET` | `/api/stations/:id` | Public | Dhrumil | Get one station by ID |
| `POST` | `/api/stations` | Admin | Harsh | Add a new station |
| `PUT` | `/api/stations/:id` | Admin | Harsh | Update station details |
| `DELETE` | `/api/stations/:id` | Admin | Harsh | Delete a station |
| `POST` | `/api/bookings` | Token | Harsh | Book a charging slot |
| `GET` | `/api/bookings/my` | Token | Harsh | Get own booking history |
| `PATCH` | `/api/bookings/:id/cancel` | Token | Harsh | Cancel own booking |
| `GET` | `/api/bookings` | Admin | Harsh | View all bookings (`?status=`) |
| `PATCH` | `/api/bookings/:id/status` | Admin | Harsh | Update booking status (`booked`, `cancelled`, `completed`) |
| `DELETE` | `/api/bookings/:id` | Admin | Harsh | Delete a booking |

---

## 7. Deployment (Render)

1. Push the repository to GitHub.
2. Create a new **Web Service** on Render connected to the GitHub repo:
   - **Build Command:** `npm install --prefix client && npm run build --prefix client && npm install --prefix server`
   - **Start Command:** `npm start --prefix server`
3. Add environment variables `MONGO_URI` and `JWT_SECRET` in Render.
4. Run `npm run seed` against your Atlas database if not already seeded.
