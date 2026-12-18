# JobConnect – MERN Stack Job Portal

JobConnect is a full-stack job portal developed using the MERN stack. It provides a platform where job seekers can discover opportunities, apply for jobs, and track their applications, while recruiters can manage job listings and applicants.

**GitHub Repository:** https://github.com/kaushaldiwale-bot/JobConnect

## Features

### Authentication and Security
- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Protected routes and role-based authorization
- Authentication rate limiting
- CORS configuration
- Request body size validation

### Job Seeker
- Browse available jobs
- Search jobs by title, company, location, and skills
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

| Technology | Purpose |
|---|---|
| MongoDB | Database |
| Express.js | Backend framework |
| React.js | Frontend |
| Node.js | JavaScript runtime |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Axios | API requests |
| React Router | Frontend navigation |
| Lucide React | Icons |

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

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/kaushaldiwale-bot/JobConnect.git
cd JobConnect
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
FRONTEND_ORIGINS=http://localhost:5173
```

Use your own MongoDB connection string and a randomly generated JWT secret. Never share or commit your actual `.env` file.

Start the backend:

```bash
npm run dev
```

Backend runs on:

`http://localhost:5000`

### 3. Frontend setup

Open another terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL displayed in the terminal, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |
| GET | `/api/jobs` | Browse and search jobs |
| POST | `/api/jobs` | Create a job |
| PUT | `/api/jobs/:id` | Update a job |
| DELETE | `/api/jobs/:id` | Delete a job |
| POST | `/api/applications/:jobId` | Apply for a job |
| GET | `/api/applications/my` | View my applications |
| GET | `/api/applications/recruiter` | View recruiter applications |
| PATCH | `/api/applications/:id/status` | Update application status |

## Security Measures

- Passwords are hashed before being stored.
- JWT authentication protects private endpoints.
- Role-based authorization restricts recruiter operations.
- Recruiters can modify only their own job listings.
- Duplicate job applications are prevented using a database-level unique index.
- Authentication requests are rate-limited.
- CORS restricts browser access to configured frontend origins.
- Environment variables are used for sensitive configuration.

## Testing

The project has been manually checked during development.

- Backend startup and MongoDB connection
- API health endpoint
- Frontend application loading
- User registration and login
- Job portal functionality

Further testing should be performed before production deployment.

## Environment Variables

Never upload the following sensitive information to GitHub:

- MongoDB connection credentials
- JWT secret
- Actual `.env` files

The repository includes an `.env.example` file for configuration reference.

## Future Improvements

- Email notifications
- Resume upload functionality
- Advanced job recommendations
- Deployment and live hosting
- Automated backend and frontend tests

## Developer

**Project:** JobConnect  
**Type:** Full-Stack Web Development  
**Stack:** MERN (MongoDB, Express.js, React.js, Node.js)

GitHub: https://github.com/kaushaldiwale-bot/JobConnect
