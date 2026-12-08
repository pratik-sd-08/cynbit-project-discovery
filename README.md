# Cynbit Project Discovery Assistant

A MERN-style full-stack prototype for structured project intake and editable project brief generation, prepared for the Cynbit Full Stack Developer Intern technical assessment.

## Features

- Five-step project discovery workflow
- Service, requirements, budget and timeline capture
- Optional feature selection
- Client-editable project brief
- Downloadable brief text file
- Server-side Zod validation
- MongoDB persistence with generated inquiry reference
- Responsive dark UI
- Helmet security headers, CORS allowlist and API rate limiting

## Stack

React, Vite, Tailwind CSS 4, Node.js, Express, MongoDB Atlas, Mongoose, Zod, Axios.

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- MongoDB Atlas database or local MongoDB instance

## Run locally

### 1. Backend

```bash
cd server
npm install
```

Copy `.env.example` to `.env`, then set a valid `MONGO_URI`. For local development:

```env
PORT=5000
MONGO_URI=mongodb+srv://...
CLIENT_URL=http://localhost:5173
```

Start the API:

```bash
npm run dev
```

Health check: `http://localhost:5000/api/health`

### 2. Frontend

In a second terminal:

```bash
cd client
npm install
```

Copy `.env.example` to `.env`:

```env
VITE_API_URL=http://localhost:5000
```

Start Vite:

```bash
npm run dev
```

Open `http://localhost:5173`.

## API

### `GET /api/health`

Returns API health status.

### `POST /api/inquiries`

Creates an inquiry after server-side validation.

Example request:

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "company": "Example Labs",
  "service": "Web Development",
  "description": "We need a customer portal for service requests and account management.",
  "features": ["User authentication", "Admin dashboard"],
  "budget": "₹50,000 - ₹1,00,000",
  "timeline": "1 - 3 months",
  "projectBrief": "Project discovery brief with requirements and contact information."
}
```

Successful response: HTTP 201 with a generated `inquiryId`.

## Deploy

### Render backend

- Create a Web Service from the GitHub repository.
- Root directory: `server`
- Build command: `npm install`
- Start command: `npm start`
- Set `MONGO_URI` and `CLIENT_URL` environment variables.

### Vercel frontend

- Import the repository.
- Root directory: `client`
- Build command: `npm run build`
- Output directory: `dist`
- Set `VITE_API_URL` to the Render API base URL.

Set Render's `CLIENT_URL` to the deployed Vercel site origin. Redeploy after environment changes.

## Security notes

- Never commit `.env` files or database credentials.
- Configure MongoDB network access with the narrowest practical allowlist.
- Use a dedicated database user with least-privilege access.
- This prototype has no admin listing endpoint and no authentication system.
- Do not enter sensitive or confidential personal data into the demo.

## Assessment report

See [`docs/technical-report.md`](docs/technical-report.md). Update the testing table with actual results and add the final public repository and deployment URLs before submission.

## Scope honesty

This is an independent prototype, not an integration into Cynbit's production website. The project brief is generated from the form data using application logic; no AI model or CRM integration is claimed.
