# Short URL Management System

## Overview

This project is a full-stack web application that allows users to generate and manage short URLs. It includes authentication, link creation, activation control, and redirection functionality. The system is built using React for the frontend, Node.js with Express for the backend, and MySQL as the database.

---

## Tech Stack

Frontend:

* React (Vite)
* Tailwind CSS
* Axios
* React Router DOM

Backend:

* Node.js
* Express.js
* MySQL (mysql2)
* JWT Authentication
* bcrypt / bcryptjs
* nanoid

---

## Features

* User Registration and Login
* JWT-based Authentication
* Create Short URLs
* Redirect using Short Code
* Enable / Disable Links
* Delete Links
* Protected Routes
* Clean Dashboard UI

---

## Project Structure

```
short-url-app/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── utils/
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   ├── tailwind.config.js
│   └── package.json
```

---

## Installation

### 1. Clone the repository

```
git clone <your-repo-url>
cd short-url-app
```

---

## Backend Setup

```
cd backend
npm install
```

Create a `.env` file in backend:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=mern
JWT_SECRET=secretkey
```

Run backend server:

```
npm start
```

---

## Database Setup

Run the following SQL:

```
CREATE DATABASE mern;

USE mern;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE links (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    title VARCHAR(255),
    original_url TEXT,
    short_code VARCHAR(20) UNIQUE,
    is_active BOOLEAN DEFAULT TRUE,
    start_time DATETIME NULL,
    end_time DATETIME NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

---

## Frontend Setup

```
cd frontend
npm install
npm run dev
```

Create `.env` file in frontend:

```
VITE_API_URL=http://localhost:5000
```

---

## API Endpoints

Auth:

* POST /auth/register
* POST /auth/login

Links:

* POST /links
* GET /links
* PATCH /links/:id
* DELETE /links/:id

Redirect:

* GET /:shortCode

---

## Usage Flow

1. User lands on Login page by default
2. Register a new account if not registered
3. Login to receive JWT token
4. After login, user is redirected to Dashboard
5. Create and manage short URLs
6. Access short URLs using generated code
---

## Notes

* Ensure MySQL server is running before starting backend
* Backend runs on port 5000 by default
* Token is stored in browser localStorage
* Protected routes require valid JWT token

---

## Future Improvements

* Copy to clipboard feature
* Click analytics
* Link expiration UI
* Pagination and search
* Deployment setup (Vercel + Render)
----
## Routing Behavior
/ → Redirects to /login
/login → Login page
/register → Register page
/dashboard → Protected dashboard (requires token)
---

## License

This project is for educational and interview purposes.
