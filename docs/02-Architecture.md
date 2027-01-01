# System Architecture

## 1. Architecture Pattern

We will use Modular Monolith Architecture.

The application will have one backend application, but its features will be divided into separate modules.

## 2. Technology Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- React Router
- Axios

### Backend

- Node.js
- Express.js
- REST APIs

### Database

- MongoDB
- Mongoose

### Authentication

- JWT
- bcrypt

### Real-Time Communication

- Socket.IO

### Background Processing

- Redis
- BullMQ

### Monitoring

- Prometheus
- Grafana

### DevOps

- Git
- GitHub
- Docker
- GitHub Actions

## 3. Main Application Components

### Frontend

Responsible for:

- User interface
- Login and registration
- Incident dashboard
- Alert dashboard
- Team management
- Real-time updates

### Backend

Responsible for:

- Authentication
- Business logic
- Incident management
- Alert processing
- Notifications
- Escalation
- Recovery workflows

### Database

Responsible for storing:

- Users
- Teams
- Services
- Alerts
- Incidents
- Notifications
- Runbooks
- Postmortems

## 4. Backend Modules

- Auth
- Users
- Teams
- Services
- Incidents
- Alerts
- Notifications
- Escalation
- Runbooks
- Postmortems
- Analytics

## 5. Main Alert Processing Flow

1. Monitoring system sends an alert.
2. Backend receives the alert.
3. Backend validates the alert.
4. System generates an alert fingerprint.
5. Duplicate alerts are detected.
6. Related alerts are grouped.
7. System determines incident severity.
8. A new incident is created or an existing one is updated.
9. Responsible team members are notified.
10. Incident is investigated and resolved.

## 6. Incident Lifecycle

New → Acknowledged → Investigating → Resolved

An incident can also be reopened if the issue occurs again.

## 7. Communication Flow

React Frontend ↔ Express Backend ↔ MongoDB

The backend will also communicate with Redis, BullMQ, and Socket.IO when those features are implemented.

## 8. Security

- JWT-based authentication.
- Role-based authorization.
- Password hashing.
- Input validation.
- Protected APIs.
- Approved and restricted recovery actions.
