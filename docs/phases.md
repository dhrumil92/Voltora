# Voltora - Build Phases

Do one phase at a time. Details are in [prd.md](prd.md) and [architecture.md](architecture.md).
Test each API in Postman (success and failure) before building its page.

## Git rules (one shared machine, grouped commits)

- Harsh's tasks are done by Harsh, or together with Harsh, on this machine.
- One owner per commit: stage only that person's files, and keep commits grouped (around 1 commit per owner per phase, plus shared files as needed) rather than many small commits.
- Dhrumil's commit: `git commit -m "message"`
- Harsh's commit: `git commit --author="Harsh Rathod <121662492+harsh582005@users.noreply.github.com>" -m "message"`
- Do not change `git config user.name` or `user.email`.
- Shared files (`server.js`, `App.jsx`, `package.json`): each person commits their own lines right away, or together in the phase commit.
- Check authors with `git log --format="%an | %cn | %s"`, then `git push`.

## Phase 0: Setup

**Together**
- [x] Approve the items in architecture.md section 9
- [x] Create GitHub repository (and add `.gitignore` for `node_modules`, `.env`, `dist`)
- [x] Add Harsh as collaborator and note the email on Harsh's GitHub account (`121662492+harsh582005@users.noreply.github.com`)
- [x] Create MongoDB Atlas cluster and database user

**Dhrumil**
- [x] Backend: `server/` project, `server.js` with middleware, `.env`, `models/db.js`, error handler
- [x] Backend: `Station` model and `seed.js` with sample stations
- [x] Postman: create shared collection with `baseUrl` variable

**Harsh**
- [x] Frontend: create `client/` with Vite, set up Tailwind
- [x] Frontend: `App.jsx` with React Router and empty pages
- [x] Backend: `Booking` model

**Done when:** server connects to MongoDB, sample stations are saved, React app runs.

## Phase 1: Login and station management

**Dhrumil**
- [x] Backend: `User` model, register, login, profile APIs
- [x] Backend: `authenticateToken` middleware
- [x] Postman: register, login, profile; duplicate email, wrong password, missing and bad token
- [x] Frontend: `api.js`, `AuthContext`, Register and Login pages
- [x] Frontend: Navbar (with logout), Footer, `ProtectedRoute`

**Harsh**
- [x] Backend: add, update (PUT) and delete station APIs
- [x] Postman: add, update, delete; missing fields, invalid id, id not found
- [x] Frontend: AdminStationsPage with station table and `StationForm`
- [x] Frontend: loading, success and error messages on admin page

**Done when:** a user can register and log in; stations can be managed (not yet protected).

## Phase 2: Station search and booking

Harsh needs Dhrumil's Phase 1 login code for this phase.

**Dhrumil**
- [x] Backend: get all stations with search, filter, sort and pagination
- [x] Postman: each query parameter, combined filters, no results
- [x] Frontend: StationsPage with `StationCard` and `StationFilter`
- [x] Frontend: loading, error and "no stations" states, page buttons

**Harsh**
- [x] Backend: `requireAdmin` middleware, protect station add / update / delete
- [x] Backend: create booking (with slot check), my bookings, cancel booking
- [x] Postman: booking success; no token, normal user on admin route, slot full,
      cancelling another user's booking
- [x] Frontend: `BookingForm`, MyBookingsPage with `BookingCard` and cancel button
- [x] Frontend: send token from AdminStationsPage, protect the route

**Done when:** stations can be searched; a logged-in user can book and cancel.

## Phase 3: Station details and admin bookings

**Dhrumil**
- [x] Backend: get station by id
- [x] Postman: valid id, invalid id, id not found
- [x] Frontend: StationDetailsPage with `StationMap`
- [x] Frontend: add Harsh's `BookingForm` to the details page (login message if logged out)

**Harsh**
- [x] Backend: get all bookings, change status, delete booking
- [x] Postman: filter by status, wrong status value, normal user denied, id not found
- [x] Frontend: AdminBookingsPage with status filter, status change and delete

**Done when:** every endpoint and page in architecture.md works.

## Phase 4: Integration and polish

**Dhrumil**
- [x] Check responsive layout and semantic HTML on own pages
- [x] Handle expired token (ask the user to log in again)
- [ ] Re-run own Postman tests and export them

**Harsh**
- [x] Check responsive layout and semantic HTML on own pages
- [x] Confirm message before cancel and delete
- [ ] Re-run own Postman tests and export them

**Together**
- [x] Test the full flow: register -> search -> details -> book -> history -> cancel -> admin
- [x] Remove unused code and console logs

**Done when:** the full flow works on desktop and mobile widths.

## Phase 5: README, report and deployment

**Dhrumil**
- [x] README: description, features, install and run steps, environment variables
- [~] Backend: serve React build with `express.static()` and deploy (Express serving ready; deploy on Render next)
- [~] Report: authentication and station discovery with screenshots (template in `docs/report.md`; add UI screenshots)
- [ ] Postman: check own endpoints on the deployed URL

**Harsh**
- [x] README: project structure and API endpoint list
- [ ] Add demo data and an admin account on the deployed database
- [~] Report: booking and admin with screenshots (template in `docs/report.md`; add UI screenshots)
- [ ] Postman: check own endpoints on the deployed URL

**Together**
- [ ] Add deployed URL to README and report
- [ ] Practise explaining own code for the viva

**Done when:** deployed URL works and README and report are complete.
