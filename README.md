# Home_App_JM

A basic full‑stack web app starter with:
- Spring Boot backend (Java 17, Maven)
- React frontend (Vite + React 18)

This repo now contains a minimal backend API and a frontend that calls it.

## Structure
- backend/ — Spring Boot app exposing GET /api/hello
- frontend/ — Vite React app that fetches /api/hello and displays the response

## Prerequisites
- Java 17+
- Maven 3.9+
- Node.js 18+ and npm (or pnpm/yarn)

## Running the backend
```
cd backend
mvn spring-boot:run
```
Backend will start at http://localhost:8080

## Running the frontend
```
cd frontend
npm install
npm run dev
```
Frontend dev server will start at http://localhost:5173

The Vite dev server proxies requests starting with /api to the backend on :8080 so CORS is handled for local development.

## Building for production
- Backend: `cd backend && mvn package`
- Frontend: `cd frontend && VITE_API_BASE="https://your-backend.example.com" npm run build` (outputs to `dist/`)
  - In production, set VITE_API_BASE to the publicly reachable backend URL. In local dev, leave it unset to use the Vite proxy.

## Endpoint
- GET http://localhost:8080/api/hello → returns a greeting string

---