# 🚀 TechPath - Learning Management System (LMS)


TechPath is a full-stack Learning Management System (LMS) built using the **MERN Stack**. It provides an interactive platform where instructors can create and manage courses, while students can discover, purchase, and learn from high-quality educational content.

The platform focuses on secure authentication, role-based access, course management, online payments, and a seamless learning experience.

---

# 📌 Features

### 👨‍🎓 Student Features
- User Registration & Login
- Email OTP Verification
- Forgot Password & Password Reset
- Browse Available Courses
- Purchase Courses
- Secure Payment Integration
- Enroll in Courses
- Watch Course Videos
- Track Learning Progress
- Update Profile Information

### 👨‍🏫 Instructor Features
- Instructor Dashboard
- Create New Courses
- Edit Existing Courses
- Delete Courses
- Upload Course Thumbnail & Content
- Add Sections and Lectures
- View Course Analytics
- Manage Published Courses

### 🔐 Authentication & Security
- JWT Authentication
- Role-Based Access Control (RBAC)
- Password Encryption using Bcrypt
- Protected API Routes
- Secure Cookie & Token Handling

---

# 🏗️ Tech Stack

## Frontend
- React.js
- Redux Toolkit
- Tailwind CSS
- React Router DOM
- Axios

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## Authentication
- JWT
- Bcrypt

## Media Storage
- Cloudinary

## Payment Gateway
- Razorpay

---

# 🏛️ System Architecture

TechPath follows a **Client-Server Architecture**.

```
             React Frontend
                    │
          REST API Requests
                    │
             Express Server
                    │
       Business Logic (Controllers)
                    │
              MongoDB Database
                    │
        Cloudinary / Razorpay
```

The frontend communicates with the backend through REST APIs. The backend processes requests, performs authentication and authorization, interacts with MongoDB, uploads media to Cloudinary, and handles payments through Razorpay.

---

# 📂 Project Structure

```text
TechPath
│
├── assets/                 # Static assets and project images
├── public/                 # Public static files
├── server/                 # Backend (Node.js + Express)
│   ├── config/
│   ├── controllers/
│   ├── mail/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── uploads/
│   └── index.js
│
├── src/                    # Frontend (React + Vite)
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── redux/
│   ├── services/
│   ├── slices/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
│
├── .env.example            # Environment variables template
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── tailwind.config.js
└── vite.config.js
```

# 🔥 Core Functionalities

## Authentication

- User Signup
- Login
- Email Verification using OTP
- Password Reset
- JWT Token Generation
- Protected Routes

---

## Course Management

Instructors can

- Create Courses
- Upload Thumbnail
- Add Sections
- Add Lectures
- Edit Course Details
- Delete Courses

Students can

- Browse Courses
- View Course Details
- Purchase Courses
- Enroll
- Watch Lectures

---

## Payment Workflow

```
Student

     │

Select Course

     │

Checkout

     │

Razorpay Payment

     │

Payment Verification

     │

Course Enrollment

     │

Confirmation Email
```

---

## Cloudinary Integration

Course thumbnails and media files are uploaded to Cloudinary.

Benefits

- Fast Delivery
- Optimized Images
- Secure Storage

---

## 🗄️ Database Schema

The following diagram illustrates the database design and relationships between the collections used in TechPath.

<p align="center">
  <img src="./assets/schema.png" alt="TechPath Database Schema" width="900"/>
</p>

### Main Collections

- Users
- Profile
- Courses
- Section
- SubSection
- RatingAndReviews
- Tags
- CourseProgress
- Invoices

# 🔐 API Modules

### Authentication APIs

- Signup
- Login
- Send OTP
- Change Password
- Reset Password

---

### Course APIs

- Create Course
- Update Course
- Delete Course
- Get All Courses
- Get Course Details

---

### Category APIs

- Create Category
- Get Categories

---

### Rating APIs

- Add Rating
- Get Course Reviews

---

### Payment APIs

- Capture Payment
- Verify Payment
- Send Payment Success Email

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/yourusername/TechPath.git
```

Move into the project

```bash
cd TechPath
```

Install backend dependencies

```bash
npm install
```

Move to frontend

```bash
cd client
npm install
```

---

# 🔑 Environment Variables

Create a `.env` file inside the server directory.

```env
PORT=

MONGODB_URL=

JWT_SECRET=

MAIL_HOST=
MAIL_USER=
MAIL_PASS=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

RAZORPAY_KEY=
RAZORPAY_SECRET=

FOLDER_NAME=
```

---

# ▶️ Running the Project

Backend

```bash
npm run dev
```

Frontend

```bash
cd client

npm start
```

---

# 📈 Future Enhancements

- Live Classes
- Video Progress Tracking
- Certificates
- Quiz & Assignments
- Discussion Forum
- Admin Dashboard
- AI-based Course Recommendation
- Notifications

---

# 📚 Key Learning Outcomes

- MERN Stack Development
- RESTful API Design
- JWT Authentication
- Role-Based Authorization
- MongoDB Schema Design
- Cloudinary Integration
- Razorpay Payment Gateway
- Redux State Management
- MVC Architecture
- Secure Backend Development

---

# 👨‍💻 Author

**Ankit Patel**

- GitHub: https://github.com/Ankit05p
- LinkedIn: https://www.linkedin.com/in/ankit-patel-995697296