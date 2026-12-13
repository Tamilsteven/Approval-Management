<<<<<<< HEAD
# Approval-Management
=======
# Internal Approval Request Management System
**Enterprise-Grade Fullstack Application (React.js Vite + Tailwind CSS + Node.js Express + MongoDB)**

---

## 🌟 Overview & Architecture

The **Internal Approval Request Management System** is engineered to digitize, streamline, and audit multi-tier corporate approval workflows, replacing fragmented email chains and paperwork delays.

### 🔄 End-to-End System Lifecycle Flow (Blueprint Section 2)
```
[Employee Login] ➔ [Create Request] ➔ [Select Request Type] ➔ [Enter Details] ➔ [Submit]
       ➔ [Manager Dashboard] ➔ [Approve / Reject]
              ➔ [Department Processing / Admin Fulfillment] ➔ [Completed & Stamped]
```

### 🛡️ System Access Control Matrix (Blueprint Section 5)
| User Role | Scope | Primary System Actions |
|---|---|---|
| **Employee (User)** | Read/Write own entries | Submit requisitions, upload files, track real-time life-cycle progress. |
| **Manager** | Departmental team oversight | Review team submissions, execute 1-click Approve or Reject actions with comments. |
| **Department / Admin** | Global read & processing rights | Manage fulfillment queues (Procurement, IT, Travel, HR), execute final sign-offs, mark completed. |

---

## 📁 Project Directory Structure

```
D:\Internal-Approval-Management-System\
├── backend/
│   ├── config/
│   │   ├── db.js                 # MongoDB Mongoose connection
│   │   └── mailer.js             # Nodemailer email notification service
│   ├── controllers/
│   │   ├── authController.js     # JWT generation, bcrypt password hashing & signup/login
│   │   ├── requestController.js  # Manager decision, HR finalization, merged data pipeline
│   │   └── userController.js     # Raw request creation and fetching
│   ├── middleware/
│   │   └── authMiddleware.js     # JWT verification & RBAC requireRole guards
│   ├── models/
│   │   ├── accountModel.js       # Registered accounts (Bcrypt password, JWT roles)
│   │   ├── userModel.js          # Requisitions schema (Cost, Category, Department, etc.)
│   │   ├── managerModel.js       # Manager decision stamps (Approved / Rejected)
│   │   └── hrModel.js            # HR / Admin final decision stamps
│   ├── routes/
│   │   └── userAuth.js           # Express API endpoints
│   ├── .env                      # Environment variables (PORT, MONGO_URI, JWT_SECRET, EMAIL)
│   ├── index.js                  # Express backend entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── requestApi.jsx    # Axios client with automatic Bearer JWT interceptor
    │   ├── pages/
    │   │   ├── login.jsx         # Sign in with JWT authentication & role routing
    │   │   ├── signup.jsx        # Account registration with bcrypt hashing & welcome email
    │   │   ├── layout.jsx        # Employee portal layout with sidebar navigation
    │   │   ├── dashboard.jsx     # Employee overview & status metrics
    │   │   ├── createRequest.jsx # Standardized internal approval request form
    │   │   ├── myRequest.jsx     # Employee requisition tracking with real-time status badges
    │   │   ├── manager.jsx       # Manager portal layout with supervisory sidebar
    │   │   ├── managerboard.jsx  # Manager review queue with 1-click Approve/Reject
    │   │   ├── managerHistory.jsx# Manager approval & rejection historical archive
    │   │   ├── managerAnalytics.jsx # Budget utilization & supervisory SLA velocity
    │   │   ├── admin.jsx         # Admin command layout with executive sidebar
    │   │   ├── adminboard.jsx    # Admin executive command overview & 5 KPI cards
    │   │   ├── adminQueues.jsx   # Department fulfillment queues with Final Sign-Off
    │   │   └── adminAudit.jsx    # Immutable compliance ledger with timestamps
    │   ├── App.jsx               # React Router routes with nested layouts
    │   ├── index.css             # Tailwind CSS imports & typography
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## ⚡ How to Run the Project

### 1. Start the Backend API Server
Open a terminal in the `backend` folder:
```bash
cd "D:\Internal-Approval-Management-System\backend"
npm run dev
# Server runs on: http://localhost:5001
```

### 2. Start the Frontend React Client
Open a second terminal in the `frontend` folder:
```bash
cd "D:\Internal-Approval-Management-System\frontend"
npm run dev
# Vite client runs on: http://127.0.0.1:5173/
```

---

## 🔑 User Accounts & Testing

Visit **http://127.0.0.1:5173/** in your browser:
* **Admin Account:** `admin_test@company.corp` | Password: `password123`
* **Create New Roles:** Click **Sign up** to create an Employee (`User`), `Manager`, or `Admin` account.
  * Your password will be automatically hashed with **bcryptjs**.
  * A secure **JWT token** is issued and persisted in your browser session.
  * A welcome notification is formatted and dispatched via **Nodemailer**.
>>>>>>> d67bf72 (frist commit)
