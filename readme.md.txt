# Store Rating System

A full-stack web application that allows users to submit and manage ratings for stores. The platform supports role-based access control with separate functionalities for System Administrators, Normal Users, and Store Owners.

## 🚀 Tech Stack

### Frontend
- React.js
- Axios
- React Router DOM
- Bootstrap / CSS

### Backend
- Node.js
- Express.js
- JWT Authentication
- bcrypt.js

### Database
- PostgreSQL

---

## 📌 Features

### Authentication & Authorization
- User Registration
- User Login
- JWT-based Authentication
- Role-based Access Control

### System Administrator
- Add Stores
- Add Normal Users
- Add Admin Users
- View Total Users
- View Total Stores
- View Total Ratings
- View All Stores
- View All Users
- Filter Users and Stores
- View Detailed User Information

### Normal User
- Register and Login
- Change Password
- View All Stores
- Search Stores by Name and Address
- Submit Ratings (1-5)
- Update Submitted Ratings

### Store Owner
- Login
- Change Password
- View Users Who Rated Their Store
- View Average Store Rating

---

## 📋 Form Validations

### Name
- Minimum: 20 Characters
- Maximum: 60 Characters

### Address
- Maximum: 400 Characters

### Password
- 8 to 16 Characters
- At least 1 Uppercase Letter
- At least 1 Special Character

### Email
- Standard Email Validation

---

## 📂 Project Structure

```text
Store-Rating-System
│
├── backend
│   ├── controllers
│   ├── routes
│   ├── middleware
│   ├── models
│   ├── config
│   └── server.js
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── database
│   └── schema.sql
│
├── screenshots
│
├── .env.example
├── .gitignore
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone <repository-url>
cd Store-Rating-System
```

### Backend Setup

```bash
cd backend
npm install
npm start
```

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

---

## 🗄️ Database Setup

1. Install PostgreSQL
2. Create a Database

```sql
CREATE DATABASE store_rating_system;
```

3. Execute schema.sql file

```sql
\i schema.sql
```

4. Configure environment variables

---

## 🔐 Environment Variables

Create a `.env` file inside backend folder.

```env
PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=store_rating_system
DB_USER=postgres
DB_PASSWORD=aditya

JWT_SECRET=your_secret_key
```

---

## 📊 Database Entities

### Users
- id
- name
- email
- password
- address
- role

### Stores
- id
- name
- email
- address
- owner_id

### Ratings
- id
- user_id
- store_id
- rating

---

## 🔍 Key Functionalities

- Secure Authentication
- Password Encryption using bcrypt
- JWT Token Authorization
- Store Rating Management
- Dashboard Statistics
- Search and Filtering
- Role-Based Access Control
- Responsive User Interface

---

## 📸 Screenshots

Add screenshots of:

- Login Page
- Registration Page
- Admin Dashboard
- Store Listing
- User Dashboard
- Store Owner Dashboard

---

## 👨‍💻 Developed By

**Aditya Joag**

Full Stack Developer Intern Coding Challenge Submission

---

## ✅ Challenge Requirements Covered

- User Authentication
- Role Based Authorization
- Admin Dashboard
- Store Owner Dashboard
- User Dashboard
- Store Ratings Management
- Search & Filtering
- Password Update Functionality
- Form Validations
- Database Design
- Sorting Support
- Responsive UI
