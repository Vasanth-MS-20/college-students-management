# College Student Management System (Month 4 Project)

A full-stack **College Student Management System** built to simulate real-world backend and frontend workflows used in startups and enterprise applications.

The system manages **students, fees, marks, documents, and dashboards**, while demonstrating practical concepts such as **authentication, role-based access control (RBAC), ownership-based access (teacher assigned students), server-state handling, tables, forms, analytics, and CRUD operations**.

This project is designed for **interview readiness and real-world development practices**, focusing on structured data management systems commonly used in **schools, colleges, and training institutes**.

---

## Project Overview

The **College Student Management System** is a full-stack internship project designed to simulate how modern educational institutions manage student information and academic operations.

The application allows administrators and teachers to efficiently manage **students, fees, academic marks, document requests, and system analytics** through a structured and role-based interface.

The system demonstrates real-world development patterns such as **authentication, role-based access control (RBAC), teacher-student ownership access, dashboard analytics, server-state handling, table management, form validation, and CRUD workflows**.

This project focuses on **realistic data management scenarios used in colleges, training institutes, and internal administration tools**, making it a practical project for understanding how production-level systems are structured.

The goal of this project is to build an **interview-ready application that reflects real startup and enterprise frontend architecture**, rather than simple demo applications.

---

## Roles Implemented

### Admin

-   Full system access
-   Manage students and teachers
-   View and manage all student records
-   Manage fees, marks, and document requests
-   Access dashboard analytics and reports

### Teacher

-   View only assigned students
-   Add and update marks for assigned students
-   Manage fee updates for assigned students
-   Approve or process student document requests
-   Access dashboard insights related to assigned students

Each role is controlled using **RBAC + permissions**.

---

## Authentication & Authorization

### Authentication

-   Implemented using **mock authentication (JSON Server)**
-   Logged-in user data is stored in Redux
-   User session persists across page refresh

> This setup is intentionally frontend-focused and can be easily replaced with real authentication (JWT / Clerk) in future.

---

### Authorization (RBAC)

-   Role-Based Access Control is implemented at:  
      - Route level  
      - Feature level  
      - UI action level
    
-   Authorization checks are based on:  
      - User role  
      - Assigned permissions
    

---

### Permissions

Permissions are defined per role (example):

"STUDENT:READ""DOCUMENT:READ""MARKS:READ""MARKS:CREATE""MARKS:UPDATE""FEE:READ""FEE:UPDATE"

Permission checks are enforced before:

-   Rendering routes
-   Displaying buttons (Create / Edit / Delete)
-   Executing mutations

---

## Tech Stack

### Core

-   React.js (v18)
-   TypeScript
-   Vite

### State Management

-   Redux Toolkit – client/global state
-   React Query (TanStack Query) – server state, caching, mutations

### Tables

-   TanStack Table (React Table)

Features:

-   Pagination
-   Search
-   Sorting

### Forms & Validation

-   React Hook Form
-   Zod for schema validation

### UI & Styling

-   Bootstrap 5
-   React Icons
-   Recharts (charts and analytics)

### Routing

-   React Router DOM

### Backend (Mock)

-   JSON Server
-   REST-based CRUD using fetch

### PDF

-   React PDF Renderer

---

## Features Implemented

-   Role-based authentication (Admin, Teacher)
-   Permission-based authorization using RBAC
-   Student management CRUD workflows
-   Fee management with payment tracking (paid, partial, unpaid)
-   Marks management for academic performance tracking
-   Document request system (Bonafide, certificates, etc.)
-   Teacher–student assignment with ownership-based access
-   Dashboard with academic and financial metrics
-   Recent activity tracking for system updates
-   Server-driven pagination, search, and sorting
-   Reusable table and form components
-   Form validation using React Hook Form + Zod
-   Responsive, production-style UI

---

## Dashboard Features

-   Total students
-   Total fees collected
-   Total fees pending
-   Pending document requests
-   Average marks by department
-   Recent system activities (student updates, fee payments, marks entry)
-   Teacher assigned students count (for teacher role)

Charts and analytics are implemented using **Recharts**.

---

### Fee Calculation Rule

Due Amount = Total Amount − Paid Amount

Payment Status Logic:

-   PAID → Paid Amount = Total Amount
-   PARTIAL → Paid Amount < Total Amount
-   UNPAID → Paid Amount = 0

This rule ensures accurate tracking of **student fee payments and pending balances**.

---

## Data Handling Strategy

-   Logged-in user → Redux
-   Business data → JSON Server (`db.json`)
-   Server state → React Query

### Data Relationship Example

```ts
User {    id: number    role: "ADMIN" | "SALES"  }Customer {    id: number    assignedTo: User.id    status: "WON" | "LOST" | "NEGOTIATION"  }
```

## Environment Variables

Environment variables are required for Clerk authentication.

Example:

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxx
```

> `Note: .env` files are excluded from GitHub using `.gitignore` for security.

---

## How to Run Locally

> **Note Important:** Since this project uses Clerk authentication, some **manual setup is required** before running the project.

### 1️⃣ Clerk Setup (Required)

-   Create a Clerk account
    
-   Create a new Clerk application
    
-   Copy the **Publishable Key (`pk_`)**
    

Create a `.env` file in the project root and paste the key inside .env:

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxx
```

> `.env` is intentionally excluded from GitHub for security reasons.

### 2️⃣ Create Users in Clerk Dashboard

Manually create the following users in **Clerk Dashboard → Users **→ Create User****:

-   ADMIN
    
-   TEACHER
    

For eg, email: [admin@college.com](mailto:admin@erp.com) and password: 8 strong characters.

For each user, copy:

-   `Clerk User ID`
    
-   `Email`
    

### 3️⃣ Map Users to Roles (JSON Server)

Open `db.json` and map each Clerk user to the corresponding role:

```json
{  "clerkUserId": "user_xxx",  "email": "admin@example.com",  "role": "ADMIN"}
```

This simulates how real CRM systems map **external auth providers** to **internal role-based users**.

### 4️⃣ Run the Application

```bash
# Install dependenciesnpm install# Start JSON Servernpx json-server --watch db.json --port 3001# Start frontendnpm run dev
```

---

## Project Purpose

This project is **not focused on simple demo CRUD apps or e-commerce workflows**.

The main goals are:

-   Demonstrate **real-world education management system architecture**
    
-   Implement **authentication, RBAC, permissions, and ownership-based access (Teacher → Assigned Students, Student → Own Data)**
    
-   Simulate **real academic workflows** such as student management, fee tracking, marks entry, and document requests
    
-   Build **analytics-driven pages** like dashboards for student statistics and fee summaries
    
-   Practice **production-ready React patterns** commonly used in internal admin systems
    
-   Create scalable UI patterns using **tables, forms, validation, server-state handling, and modular components**
    

---

## Security Notes

-   Clerk **Secret Keys are never exposed**
    
-   Only **publishable keys** are used on the frontend
    
-   Environment variables are not committed to GitHub
    

---

## Status

Month 4 College Student Management System – Completed

---

## Author

**Vasanth M S**  
Frontend Developer (React .js)

---

If you are reviewing this project:

> This application is intentionally built with **frontend-heavy responsibilities** to reflect real startup workflows and interview expectations.