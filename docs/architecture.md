# Voltora - Architecture

React app (client) sends `fetch()` requests to an Express REST API (server), which uses
Mongoose to read and write MongoDB Atlas.

Owner: **D** = Dhrumil, **H** = Harsh.

## 1. Folder structure

```
Project/
  .gitignore                  node_modules, .env, dist
  README.md
  docs/
  server/
    server.js                 app setup, middleware, routes
    seed.js                   inserts sample stations (D)
    .env                      PORT, MONGO_URI, JWT_SECRET
    package.json
    models/
      db.js                   MongoDB connection
      User.js                 (D)
      Station.js              (D)
      Booking.js              (H)
    routes/
      authRoutes.js           (D)
      stationRoutes.js        (D)  GET stations
      adminStationRoutes.js   (H)  POST, PUT, DELETE stations
      bookingRoutes.js        (H)
    controllers/
      authController.js       (D)
      stationController.js    (D)
      adminStationController.js (H)
      bookingController.js    (H)
    middleware/
      authMiddleware.js       authenticateToken (D)
      adminMiddleware.js      requireAdmin (H)
      errorHandler.js         common error handler (D)
    public/                   static files (images)
  client/                     created with Vite
    index.html
    package.json
    vite.config.js
    src/
      main.jsx
      App.jsx                 router and routes (each adds own routes)
      index.css               Tailwind
      api.js                  backend base URL (D)
      context/
        AuthContext.jsx       (D)
      components/
        common/               Navbar, Footer, Loading, ErrorMessage, ProtectedRoute (D)
        stations/             StationCard, StationFilter, StationMap (D)
        booking/              BookingForm, BookingCard (H)
        admin/                StationForm (H)
      pages/
        LoginPage.jsx, RegisterPage.jsx                 (D)
        StationsPage.jsx, StationDetailsPage.jsx        (D)
        MyBookingsPage.jsx                              (H)
        AdminStationsPage.jsx, AdminBookingsPage.jsx    (H)
```

## 2. Server setup (`server.js`)

Order of middleware: `cors()` -> `morgan('dev')` -> `express.json()` ->
`express.static('public')` -> routes -> error handler.

- CommonJS (`require`, `module.exports`)
- Controllers are `async` functions with `try/catch` and `next(error)`
- Invalid id is checked with `mongoose.isValidObjectId()` and returns 400
- Packages: express, mongoose, dotenv, cors, morgan, bcryptjs, jsonwebtoken; nodemon (dev)

## 3. Mongoose models

All models use `{ timestamps: true }` (adds `createdAt`, `updatedAt`).

### User (D)
| Field | Type | Rules |
|---|---|---|
| name | String | required, trim |
| email | String | required, unique, lowercase |
| password | String | required (bcrypt hash) |
| role | String | default `"user"` (`user` or `admin`) |

### Station (D)
| Field | Type | Rules |
|---|---|---|
| name | String | required, trim |
| address | String | required |
| city | String | required, trim |
| latitude | Number | required |
| longitude | Number | required |
| chargerType | String | required (e.g. `CCS2`, `CHAdeMO`, `Type 2`) |
| powerKW | Number | required, min 0 |
| pricePerUnit | Number | required, min 0 (Rs per kWh, display only) |
| totalSlots | Number | required, min 1 (number of charging points) |

### Booking (H)
| Field | Type | Rules |
|---|---|---|
| userId | String | required (taken from the token) |
| userName | String | required (taken from the token) |
| stationId | String | required |
| stationName | String | required (copied from the station) |
| date | String | required, `YYYY-MM-DD` |
| timeSlot | String | required, e.g. `10:00-11:00` |
| status | String | default `"booked"` (`booked`, `cancelled`, `completed`) |

- Names are copied into the booking so history can be shown with one simple query.
- Slot check: `countDocuments()` of `booked` bookings for the same station, date and time
  slot must be less than `totalSlots`.
- Allowed values of `role` and `status` are checked in the controller.

## 4. API endpoints

"Token" = needs `Authorization: Bearer <token>`. "Admin" = token and admin role.

| # | Method | URL | Access | Owner | Purpose |
|---|---|---|---|---|---|
| 1 | POST | `/api/auth/register` | Public | D | Create account |
| 2 | POST | `/api/auth/login` | Public | D | Log in, get token |
| 3 | GET | `/api/auth/profile` | Token | D | Logged-in user details |
| 4 | GET | `/api/stations` | Public | D | List, search, filter, sort, paginate |
| 5 | GET | `/api/stations/:id` | Public | D | One station |
| 6 | POST | `/api/stations` | Admin | H | Add station |
| 7 | PUT | `/api/stations/:id` | Admin | H | Replace station details |
| 8 | DELETE | `/api/stations/:id` | Admin | H | Delete station |
| 9 | POST | `/api/bookings` | Token | H | Book a slot |
| 10 | GET | `/api/bookings/my` | Token | H | Own booking history |
| 11 | PATCH | `/api/bookings/:id/cancel` | Token | H | Cancel own booking |
| 12 | GET | `/api/bookings` | Admin | H | All bookings (`?status=`) |
| 13 | PATCH | `/api/bookings/:id/status` | Admin | H | Change booking status |
| 14 | DELETE | `/api/bookings/:id` | Admin | H | Delete a booking |

Query parameters for #4: `search`, `city`, `chargerType`, `sort` (`price` or `power`),
`page`, `limit`. Example: `/api/stations?city=Ahmedabad&sort=price&page=1&limit=6`

`stationRoutes.js` and `adminStationRoutes.js` are both mounted on `/api/stations`.

### Status codes
| Code | When |
|---|---|
| 200 | Success |
| 201 | Created (register, add station, book slot) |
| 400 | Missing or invalid input, invalid id, email already used, slot full |
| 401 | Wrong email or password, token missing |
| 403 | Token invalid or expired, not an admin, not your booking |
| 404 | Record not found |
| 500 | Server error (error handler) |

## 5. Authentication flow

1. Register: password is hashed with `bcrypt.hash()` and saved.
2. Login: `bcrypt.compare()`, then `jwt.sign({ userId, name, role }, JWT_SECRET, { expiresIn: '1h' })`.
3. React saves the token and user in `localStorage` and in `AuthContext`.
4. Protected requests send the `Authorization` header.
5. `authenticateToken` verifies the token and sets `req.user`.
   `requireAdmin` runs after it and checks `req.user.role`.

## 6. React pages and routes

| Route | Page | Access | Owner |
|---|---|---|---|
| `/` | StationsPage | Public | D |
| `/stations/:id` | StationDetailsPage (map; shows Harsh's BookingForm) | Public (booking needs login) | D |
| `/login` | LoginPage | Public | D |
| `/register` | RegisterPage | Public | D |
| `/my-bookings` | MyBookingsPage | User | H |
| `/admin/stations` | AdminStationsPage | Admin | H |
| `/admin/bookings` | AdminBookingsPage | Admin | H |

- Routing: `BrowserRouter`, `Routes`, `Route`, `Link`
- Layout: mobile-first responsive design (base styles for mobile, `sm:`/`md:`/`lg:` for larger screens)
- `ProtectedRoute` uses conditional rendering: shows the page, or a "please log in" message
  with a link
- `useState` for form, data, loading and error; `useEffect` for `fetch()`;
  `useRef` to focus the first input (search box, station form); `useContext` for login data
- Only `fetch()` (no axios), checking `response.ok`

## 7. Third-party Web API

**OpenStreetMap embed map**, shown in an `<iframe>` on the station details page using the
station's latitude and longitude. No API key and no extra library.

## 8. Deployment (planned)

MongoDB Atlas for the database. The React app is built (`npm run build`) and served by
Express with `express.static()`, so one server and one URL.

## 9. Not covered in the Notes (to be approved before use)

| Item | Why needed | Proposed | Alternative |
|---|---|---|---|
| `useParams` | Read station id in `/stations/:id` | Use it (part of react-router-dom) | No clean in-course option |
| `useNavigate` | Go to another page after login | Use it | Show success message with a `Link` |
| Tailwind with Vite | Slides show only general steps | Tailwind v4 with `@tailwindcss/vite` and `@import "tailwindcss"` | Tailwind v3 steps from the slides |
| Map `<iframe>` | Slides name map APIs but show no map code | OpenStreetMap embed | Leaflet library, or Google Maps (needs billing) |
| Backend URL setting | Different URL locally and when deployed | Constant in `api.js` | Vite `import.meta.env` |
| Deployment steps | Platforms are only named (Vercel, Netlify) | Render, one web service | Vercel / Netlify |
| Page refresh on deployed React routes | Express must return `index.html` | One last `app.use` with `res.sendFile` | - |
