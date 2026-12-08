# Cynbit Project Discovery Assistant
## Technical Assessment Report

**Candidate:** Pratik Raj  
**Role:** Full Stack Developer Intern  
**Project type:** Working prototype  
**Date:** December 2026

## 1. Executive Summary

The Cynbit Project Discovery Assistant is a responsive project-intake prototype. It guides a prospective client through service selection, requirements capture, budget and timeline preferences, contact details, and review of an editable project brief. A Node.js API validates and persists completed inquiries in MongoDB.

The prototype is intended to demonstrate a structured discovery workflow. It does not replace Cynbit's existing website or claim to be integrated into Cynbit's production systems.

## 2. Problem Statement and Opportunity

A general contact message can leave early project discussions without consistent information about the requested service, intended outcome, desired features, budget range, and timeline. A structured intake flow can make those initial requirements easier to review and discuss.

This implementation explores that opportunity by collecting a consistent set of fields and presenting them together in a client-editable project brief.

**Audit note:** The live Cynbit website should be rechecked immediately before submission. This report describes the design opportunity being prototyped, not a claim that the production website lacks all inquiry functionality.

## 3. Proposed Solution

The application provides a five-step workflow:

1. Select one service category.
2. Describe the project and optionally select features.
3. Choose an indicative budget and preferred timeline.
4. Enter contact details.
5. Review and edit a generated brief, then submit it.

After a successful submission, the interface displays a generated reference code.

## 4. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React 18, Vite | Component-based user interface and development/build tooling |
| Styling | Tailwind CSS 4 | Responsive utility-first styling |
| Icons | Lucide React | Consistent interface icons |
| HTTP | Axios | API requests |
| Backend | Node.js, Express | REST API |
| Validation | Zod | Server-side request validation |
| Database | MongoDB, Mongoose | Persistent inquiry records |
| Security middleware | Helmet, express-rate-limit, CORS | Basic HTTP headers, request throttling and origin control |
| Hosting | Vercel and Render | Proposed frontend and API hosting |

## 5. Architecture

```text
Browser (React / Vite)
        |
        | POST /api/inquiries
        v
Express REST API
        |
        | Zod request validation
        v
Inquiry Controller
        |
        v
Mongoose Model
        |
        v
MongoDB Atlas
```

The frontend sends JSON to the API. The API validates the submitted data before creating a MongoDB document. A successful response contains a reference code and creation metadata.

## 6. Data Model

An inquiry stores:
- Reference code
- Name and email
- Optional company
- Selected service
- Project description
- Requested features
- Budget preference
- Timeline preference
- Editable project brief
- Created and updated timestamps

The API does not expose a public endpoint for reading all submitted inquiries.

## 7. Validation and Security

- Required fields are validated on the server.
- Email format and maximum field lengths are checked.
- Service, budget and timeline values use enumerated allowed values.
- JSON request size is limited.
- Helmet sets common security-related HTTP headers.
- API requests are rate-limited.
- CORS is restricted to the configured frontend origin.
- Secrets are supplied through environment variables and must not be committed.

For production use, additional controls such as CAPTCHA or bot protection, consent and privacy notices, retention policies, monitoring, and an authenticated administrative workflow should be considered.

## 8. Local Setup

### Backend

```bash
cd server
npm install
```

Create `server/.env` using `.env.example` and supply a valid MongoDB Atlas connection string.

```bash
npm run dev
```

The API health endpoint is `http://localhost:5000/api/health`.

### Frontend

```bash
cd client
npm install
```

Create `client/.env` using `.env.example`.

```bash
npm run dev
```

Vite serves the local frontend at `http://localhost:5173`.

## 9. Deployment Configuration

### Render API

- Root directory: `server`
- Build command: `npm install`
- Start command: `npm start`
- Environment variables: `MONGO_URI`, `CLIENT_URL`
- `PORT` is read from the hosting environment, with a local fallback.

### Vercel frontend

- Root directory: `client`
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `VITE_API_URL` set to the deployed Render API base URL.

Set `CLIENT_URL` on Render to the deployed Vercel origin. Redeploy after changing environment variables.

## 10. Testing Plan and Results

The following checks should be performed before claiming the prototype is verified:

| Check | Expected result | Actual result |
|---|---|---|
| API health endpoint | HTTP 200 and success response | Pending execution |
| Missing required field | HTTP 400 validation response | Pending execution |
| Invalid email | HTTP 400 validation response | Pending execution |
| Valid inquiry | HTTP 201 and reference code | Pending execution |
| MongoDB persistence | Inquiry document is created | Pending execution |
| Frontend production build | Vite build completes | Pending execution |
| Responsive layout | Usable on mobile and desktop | Pending manual check |

**Important:** Do not change pending results to passed unless you have run the corresponding checks.

## 11. Limitations and Future Improvements

- No authenticated admin dashboard is included.
- No email notification or CRM integration is included.
- Budget and timeline are indicative inputs, not automated estimates.
- No production analytics or conversion experiment is configured.
- The project brief is generated from user-entered fields, not by an AI model.

Possible future improvements include a private inquiry-management dashboard, email confirmation, spam protection, consent management, CRM integration, accessibility testing, and analytics.

## 12. Conclusion

The prototype demonstrates a complete structured inquiry workflow across a React frontend, validated Express API, and MongoDB persistence layer. It provides a focused implementation that can be evaluated locally or deployed independently without access to Cynbit's production codebase.
