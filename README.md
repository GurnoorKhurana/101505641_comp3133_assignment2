# COMP3133 - Assignment 2

**Student:** Gurnoor Khurana  
**Student ID:** 101505641  
**Course:** COMP3133 - Full Stack Development II  
**George Brown College**

---

## Project Overview

A full-stack Employee Management System built with **Angular** (frontend) and **Node.js + GraphQL + MongoDB** (backend).

## Tech Stack

**Frontend**
- Angular 21 (standalone components)
- Apollo Angular + GraphQL
- Angular Material UI
- Reactive Forms
- Route Guards + Lazy Loading

**Backend** (Assignment 1)
- Node.js + Express
- Apollo Server (GraphQL)
- MongoDB + Mongoose
- JWT Authentication
- Cloudinary (photo uploads)

---

## Features

- User Signup / Login / Logout with JWT
- View all employees in a sortable, paginated table
- Add employee with profile photo upload
- View employee details (dialog)
- Edit employee information (dialog)
- Delete employee
- Search employees by department or designation

---

## Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- Angular CLI: `npm install -g @angular/cli`

### 1. Start the Backend

```bash
cd ../Comp3133_Assignments/COMP3133_101505641_Assignment1
npm install
# Create .env with MONGO_URI, JWT_SECRET, CLOUDINARY_* vars
npm start
# Runs at http://localhost:4000/graphql
```

### 2. Start the Frontend

```bash
npm install
ng serve
# Runs at http://localhost:4200
```

### Environment

Edit `src/environments/environment.ts` to set the backend URL:

```ts
export const environment = {
  production: false,
  graphqlUrl: 'http://localhost:4000/graphql'
};
```

---

## Project Structure

```
src/app/
├── components/
│   ├── login/           # Login screen
│   ├── signup/          # Signup screen
│   ├── employee-list/   # Employee table with CRUD actions
│   ├── employee-add/    # Add employee form
│   ├── employee-view/   # View employee dialog
│   ├── employee-edit/   # Edit employee dialog
│   └── employee-search/ # Search by dept/designation
├── services/
│   ├── auth.service.ts     # JWT session management
│   └── employee.service.ts # GraphQL CRUD operations
├── guards/
│   └── auth.guard.ts    # Route protection
├── pipes/
│   └── salary-format.pipe.ts
└── graphql/
    └── queries.ts       # All GQL queries & mutations
```

---

## Deployment

- **Backend:** Deployed on Vercel/Heroku — update `environment.prod.ts` with live URL
- **Frontend:** Deploy via `ng build` then host on Vercel/Netlify
