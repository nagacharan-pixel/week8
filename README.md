# 🚀 TaskPulse Pro - Full Stack Task Management Application

A modern, production-ready Full Stack Task Management application built with **React (TypeScript + Vite + Tailwind CSS)** on the frontend and **Spring Boot (Java 17 + JPA + Security + WebSockets)** on the backend.

---

## 🌟 Key Features

- **🔐 JWT Authentication & Refresh Tokens**: Secure login/registration flow with automatic access token renewal via Axios interceptors.
- **📋 Drag-and-Drop Kanban Board**: Interactive status columns (`TO DO`, `IN PROGRESS`, `COMPLETED`) with smooth HTML5 drag-and-drop.
- **⚡ Real-Time WebSocket Sync**: Real-time STOMP over SockJS notifications broadcasting task updates across connected clients.
- **💬 Task Comments & Details**: Detailed task view modal with comment threads, priority badges, and due date indicators.
- **🔍 Search & Filter**: Real-time search by title/description and priority filtering.
- **🌙 Dark & Light Theme**: Seamless theme switcher preserving user preference.
- **🐳 Docker Containerization**: Multi-stage Docker builds and `docker-compose` setup for PostgreSQL, Spring Boot, and Nginx.
- **🧪 Comprehensive Testing**: Unit & integration tests for both Spring Boot backend (`mvn test`) and React frontend (`npm test`).

---

## 🏗️ Technical Architecture

```
                               ┌────────────────────────────────┐
                               │     React TypeScript Client    │
                               │   Vite + Tailwind + STOMP.js   │
                               └──────────────┬─────────────────┘
                                              │
                       ┌──────────────────────┴──────────────────────┐
                       │ REST API (JSON)      │ STOMP WebSocket     │
                       ▼                      ▼                     │
           ┌──────────────────────┐  ┌──────────────────────┐       │
           │  Spring Boot REST    │  │ Spring WebSocket     │       │
           │  Controllers & JWT   │  │  Message Broker      │       │
           └──────────┬───────────┘  └──────────┬───────────┘       │
                      │                         │                   │
                      └────────────┬────────────┘                   │
                                   ▼                                │
                        ┌─────────────────────┐                     │
                        │ Spring Data JPA     │                     │
                        └──────────┬──────────┘                     │
                                   ▼                                │
                        ┌─────────────────────┐                     │
                        │ H2 / PostgreSQL DB  │                     │
                        └─────────────────────┘                     │
```

---

## 🛠️ Tech Stack

### Backend
- **Framework**: Spring Boot 3.2.2 (Java 17)
- **Security**: Spring Security 6, JWT (`jjwt 0.11.5`)
- **Database**: H2 (in-memory dev) & PostgreSQL (Docker profile)
- **WebSockets**: Spring Messaging & STOMP with SockJS
- **Build Tool**: Maven

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS & Glassmorphism Design System
- **HTTP Client**: Axios with Request/Response Interceptors
- **Icons**: Lucide React

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Java 17+**
- **Node.js 18+** & **npm**
- **Docker & Docker Compose** (optional for containerized run)

---

### 2. Running Backend (Spring Boot)

```bash
cd backend
mvn clean spring-boot:run
```
- Server starts at: `http://localhost:8080`
- H2 Console: `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:taskdb`, User: `sa`, Password: *blank*)
- Demo credentials seeded automatically:
  - **Email**: `user@example.com`
  - **Password**: `password123`

---

### 3. Running Frontend (React)

```bash
cd frontend
npm install
npm run dev
```
- Frontend application runs at: `http://localhost:3000`

---

### 4. Running with Docker Compose

```bash
docker-compose up --build
```
- **Frontend (Nginx)**: `http://localhost:3000`
- **Backend (Spring Boot)**: `http://localhost:8080`
- **PostgreSQL Database**: `localhost:5432`

---

## 🧪 Testing

### Backend Unit & Integration Tests
```bash
cd backend
mvn test
```

### Frontend Component Tests
```bash
cd frontend
npm test
```

---

## 📡 REST API Summary

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/auth/register` | Register a new user | ❌ No |
| `POST` | `/api/auth/login` | Login and receive JWT tokens | ❌ No |
| `POST` | `/api/auth/refresh` | Refresh access token | ❌ No |
| `GET` | `/api/auth/me` | Get current authenticated user | ✅ Yes |
| `GET` | `/api/tasks` | Get paginated tasks list with search/filters | ✅ Yes |
| `POST` | `/api/tasks` | Create a new task | ✅ Yes |
| `PUT` | `/api/tasks/{id}` | Update existing task | ✅ Yes |
| `PUT` | `/api/tasks/{id}/status` | Update task status (`TODO`, `IN_PROGRESS`, `COMPLETED`) | ✅ Yes |
| `DELETE` | `/api/tasks/{id}` | Delete task by ID | ✅ Yes |
| `POST` | `/api/tasks/{id}/comments` | Add comment to a task | ✅ Yes |
| `GET` | `/api/tasks/stats` | Get workspace task metrics | ✅ Yes |
