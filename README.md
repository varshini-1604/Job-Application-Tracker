# Job Application Tracker (MERN)

A full-stack app to track job applications: company, role, status, notes and progress.

## Problem it solves
Job seekers apply to many companies and lose track of which stage each application is at. This app keeps everything in one searchable dashboard.

## Features
- Add, edit and delete applications
- Status pipeline: Applied, Interview, Offer, Rejected (quick change from each card)
- Search by company or role, and filter by status
- Dashboard counts per status
- Client-side and server-side validation
- Centralized error handling
- 10 automated API tests (Jest + Supertest)

## Technologies
MongoDB Atlas, Express.js, React (Vite), Node.js, Mongoose, Jest, Supertest

## Architecture
```
React (Vite, :5173) --/api proxy--> Express (:5000) --> Mongoose --> MongoDB
```
- `server/models`: schema and validation rules
- `server/controllers`: request handling logic
- `server/routes`: API endpoints
- `server/middleware`: error handling
- `server/tests`: API tests
- `client/src/components`: UI components
- `client/src/api.js`: all API calls in one place

## API
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/applications?status=&q= | List, filter, search |
| GET | /api/applications/stats | Count per status |
| GET | /api/applications/:id | Get one |
| POST | /api/applications | Create |
| PUT | /api/applications/:id | Update |
| DELETE | /api/applications/:id | Delete |

## Setup
Prerequisites: Node.js 18+ and a MongoDB database (local or Atlas).

```bash
git clone https://github.com/varshini-1604/Job-Application-Tracker.git
cd Job-Application-Tracker

cd server
npm install
cp .env.example .env    # then put your MongoDB connection strings in .env

cd ../client
npm install
```

## Run
Terminal 1:
```bash
cd server
npm run dev
```
Terminal 2:
```bash
cd client
npm run dev
```
Open http://localhost:5173

## Tests
```bash
cd server
npm test
```

## Screenshots
![Dashboard](docs/screenshots/dashboard.png)

## Manual testing done
Add, validation errors (client and server), status change, edit and cancel, search and filter, delete, and the backend-down message.

## Known limitations
- No authentication (all data is shared)
- No pagination
- Tests cover the API only, not the React UI
- Search is a simple regex match, not full-text

## AI development experience (Code0)

### How I used Code0
WRITE 2-3 SENTENCES IN YOUR OWN WORDS.

### Tasks
1. **Task:** Test cleanup error
   - **Prompt I gave Code0:** (your prompt)
   - **How it helped:** (your words)
   - **What I verified:** reran `npm test` after replacing `dropDatabase` with `deleteMany`
   - **Outcome:** all 10 tests pass

2. **Task:** Mongoose deprecation warning
   - **Prompt I gave Code0:** (your prompt)
   - **How it helped:** (your words)
   - **What I verified:** reran `npm test` and the warning was gone
   - **Outcome:** replaced `new: true` with `returnDocument: 'after'`

3. **Task:** (a third task)