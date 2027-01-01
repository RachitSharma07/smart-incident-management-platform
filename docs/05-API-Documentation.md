# API Documentation

## 1. Base URL

Development:
http://localhost:5000/api/v1

## 2. Authentication APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /auth/register | Register user |
| POST | /auth/login | Login user |
| POST | /auth/logout | Logout user |
| GET | /auth/me | Get logged-in user |

## 3. User APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /users | Get all users |
| GET | /users/:id | Get user details |
| PATCH | /users/:id | Update user |
| DELETE | /users/:id | Deactivate user |

## 4. Team APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /teams | Create team |
| GET | /teams | Get all teams |
| GET | /teams/:id | Get team details |
| PATCH | /teams/:id | Update team |
| DELETE | /teams/:id | Delete team |

## 5. Service APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /services | Register service |
| GET | /services | Get all services |
| GET | /services/:id | Get service details |
| PATCH | /services/:id | Update service |
| DELETE | /services/:id | Delete service |

## 6. Incident APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /incidents | Create incident |
| GET | /incidents | Get incidents |
| GET | /incidents/:id | Get incident details |
| PATCH | /incidents/:id | Update incident |
| PATCH | /incidents/:id/acknowledge | Acknowledge incident |
| PATCH | /incidents/:id/resolve | Resolve incident |
| PATCH | /incidents/:id/reopen | Reopen incident |

## 7. Alert APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /alerts/ingest | Receive monitoring alert |
| GET | /alerts | Get alerts |
| GET | /alerts/:id | Get alert details |

## 8. Notification APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /notifications | Get notifications |
| PATCH | /notifications/:id/read | Mark notification as read |

## 9. Analytics APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /analytics/dashboard | Dashboard statistics |
| GET | /analytics/incidents | Incident analytics |
| GET | /analytics/mttr | Mean Time To Resolve |
| GET | /analytics/mtta | Mean Time To Acknowledge |

## 10. API Standards
- Use REST API conventions.
- Use JSON for request and response bodies.
- Use appropriate HTTP status codes.
- Validate incoming request data.
- Protect private APIs using authentication and authorization.
- Use centralized error handling.
- Apply pagination to large list endpoints.

Note: These are planned API endpoints. Request and response schemas will be finalized during implementation.