# Scalable Web App with Authentication & Dashboard

This project is a full-stack web application built as part of a Frontend Developer Internship assignment.  
It demonstrates secure authentication, protected routes, and a responsive dashboard with CRUD functionality.



Features

Authentication
- User Signup & Login
- JWT-based authentication
- Secure password hashing
- Logout functionality
- Protected routes

Dashboard
- Add, view, and update tasks
- Mark tasks as completed or pending
- Auth-protected dashboard access
- Real-time UI updates

Frontend
- Built with Next.js (App Router)
- Material UI for clean, modern UI
- Dark / Light mode toggle
- Snackbar notifications for user feedback
- Responsive design

Backend
- Node.js + Express
- MongoDB with Mongoose
- JWT authentication middleware
- RESTful API design


Tech Stack

Frontend
- Next.js
- React
- Material UI

Backend
- Node.js
- Express
- MongoDB
- JWT
- bcrypt



Authentication Flow

1. User signs up or logs in
2. Backend returns a JWT token
3. Token is stored in localStorage
4. Protected routes validate token before access
5. Logout clears token and redirects user


API Endpoints

Auth
- POST `/api/auth/register` – Register user
- POST `/api/auth/login` – Login user

Tasks (Protected)
- GET `/api/tasks` – Fetch tasks
- POST `/api/tasks` – Create task
- PUT `/api/tasks/:id` – Toggle task completion


How to Run Locally

Backend
```bash
cd backend
npm install
npm run dev
