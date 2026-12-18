
# JobConnect — MERN Job Portal

JobConnect is a full-stack job portal built using the MERN stack. It connects job seekers with recruiters through a clean and responsive interface.

## Features

### Authentication
- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Role-based access for job seekers and recruiters

### Job Seeker
- Browse available jobs
- Search jobs by title, company, location and skills
- Filter jobs by employment type
- Apply for jobs
- Track application status

### Recruiter
- Create job listings
- Edit and delete owned job listings
- View applicants
- Accept or reject applications
- View dashboard statistics

## Technology Stack

- MongoDB
- Express.js
- React.js
- Node.js
- JWT
- bcryptjs
- Axios
- React Router
- Lucide React

## Project Structure

```text
JobConnect/
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
├── README.md
└── CODE0_ACTIVITY.md
```

## Installation

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd JobConnect
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local Vite URL shown in your terminal.

## API Routes

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Login |
| GET | /api/jobs | Browse and search jobs |
| POST | /api/jobs | Create a job |
| PUT | /api/jobs/:id | Update a job |
| DELETE | /api/jobs/:id | Delete a job |
| POST | /api/applications/:jobId | Apply for a job |
| GET | /api/applications/my | My applications |
| GET | /api/applications/recruiter | Recruiter applications |
| PATCH | /api/applications/:id/status | Update application status |

## Security

- Passwords are hashed before storage.
- Protected endpoints require a valid JWT.
- Recruiter-only operations use role checks.
- Recruiters can only modify their own job listings.
- Duplicate applications are prevented using a unique database index.

## Environment Variables

Never commit `.env` or expose database credentials and JWT secrets.

## Project Status

Features and workflows will be tested before release.

