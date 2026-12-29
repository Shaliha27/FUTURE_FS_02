
# Client Lead Management System

**Future Interns – Full Stack Web Development Internship | Task 2**

## Project Overview

The Client Lead Management System is a web-based CRM application designed to help administrators manage client leads efficiently in one place.

## Technologies Used

### Frontend
- React.js
- Vite
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- MySQL
- JWT Authentication
- bcryptjs

## Features

- Admin Login and Logout
- JWT Authentication
- Dashboard with lead statistics
- Add new leads
- View all leads
- Search leads by name or email
- Update lead status (New, Contacted, Converted)
- Add notes and follow-up dates
- View saved notes
- Delete leads

## Project Structure

```text
Client_Lead_Management_System/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Shaliha27/FUTURE_FS_02.git
cd FUTURE_FS_02
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder with your database credentials and JWT secret.

### 3. Start Backend

```bash
npm run dev
```

### 4. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Security

- JWT-based admin authentication.
- Protected lead management API routes.
- Environment variables for sensitive credentials.

## Project Status

Completed – Future Interns Task 2.
