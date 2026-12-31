# SilentFail – Scheduled Job Monitoring System

## 1. Project Overview

SilentFail is a scheduled-job heartbeat monitoring application built using the MERN stack.

It helps users monitor scheduled tasks such as database backups, automated scripts, and background jobs. Each monitored job receives a unique check-in URL. Whenever the job runs successfully, it sends a request to that URL.

If a job does not send a check-in within its configured interval, SilentFail marks it as **MISSED**.

## 2. Features

- User registration and login using JWT authentication.
- Password hashing using bcrypt.
- Create and monitor scheduled jobs.
- Generate unique check-in URLs for jobs.
- Track job statuses: WAITING, HEALTHY, and MISSED.
- Automatically refresh dashboard information.
- View the last check-in time.
- Delete monitored jobs.
- Store user and job information in MongoDB Atlas.

## 3. Technology Stack

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

### Development Tools
- Visual Studio Code
- Git and GitHub
- CodeZero VS Code extension

## 4. Project Structure

```text
SilentFail/
│
├── client/
│   └── src/
│       ├── App.jsx
│       ├── Dashboard.jsx
│       ├── App.css
│       └── index.css
│
├── server/
│   ├── models/
│   │   ├── User.js
│   │   └── Job.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── jobs.js
│   ├── middleware/
│   │   └── auth.js
│   ├── index.js
│   └── test-flow.js
│
├── .gitignore
└── README.md
```

## 5. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### Backend Setup

Open a terminal in the project directory and run:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder with the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
```

Replace the placeholder values with your own MongoDB connection string and a strong JWT secret.

Start the backend server:

```bash
node index.js
```

The backend runs on:

`http://localhost:5000`

### Frontend Setup

Open a second terminal in the project directory and run:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## 6. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend health |
| POST | `/api/auth/signup` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/jobs` | Retrieve user's jobs |
| POST | `/api/jobs` | Create a monitored job |
| DELETE | `/api/jobs/:id` | Delete a job |
| GET | `/api/jobs/ping/:key` | Send a job check-in |

Authenticated job-management endpoints require a JWT Bearer token. The check-in endpoint uses the job's unique key.

## 7. Job Status Logic

- **WAITING:** The job has not sent its first check-in, and its initial interval has not expired.
- **HEALTHY:** The job has sent a check-in within its configured interval.
- **MISSED:** The configured interval has expired without a recent check-in.

The backend calculates job status using the last check-in time or job creation time.

## 8. Testing and Verification

The following application flows were manually tested:

- User login and authentication.
- Creating monitored jobs.
- Retrieving jobs from MongoDB.
- Sending check-in requests.
- Updating status from WAITING to HEALTHY.
- Updating status from HEALTHY to MISSED after the interval expires.
- Deleting monitored jobs.
- Automatic dashboard refresh.

These are manual verification results; a complete automated test suite has not yet been implemented.

## 9. CodeZero Usage

CodeZero was used as an AI-assisted code review and analysis tool during development.

The following five development tasks were reviewed:

1. Project structure and architecture review.
2. Authentication security review.
3. Job monitoring and API review.
4. React frontend and API integration review.
5. Testing strategy and debugging review.

The reviews identified potential improvements involving validation, authentication security, API error handling, and automated testing. These were analysis tasks and did not automatically modify project files.

## 10. Current Limitations and Future Improvements

- Add automated backend and frontend tests.
- Implement rate limiting for authentication and check-in endpoints.
- Improve token storage and session management.
- Configure environment-based API URLs.
- Add email or other notifications for missed jobs.
- Introduce configurable grace periods.
- Improve loading indicators and error handling.

## 11. Author

Developed as a Software Developer Intern assessment project.