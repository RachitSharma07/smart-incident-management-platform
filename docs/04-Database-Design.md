# Database Design

## 1. Database
MongoDB with Mongoose ODM.

## 2. Collections

### Users
Stores user information.
- name
- email
- password
- role
- teamId
- isActive
- createdAt

### Teams
Stores team information.
- name
- description
- members
- teamLead
- createdAt

### Services
Stores registered applications and services.
- name
- description
- ownerTeam
- environment
- status
- dependencies

### Alerts
Stores monitoring alerts.
- source
- title
- description
- fingerprint
- severity
- serviceId
- status
- receivedAt

### Incidents
Stores production incidents.
- title
- description
- severity
- status
- serviceId
- assignedTeam
- assignedResponders
- relatedAlerts
- createdAt
- acknowledgedAt
- resolvedAt

### IncidentEvents
Stores incident activity history.
- incidentId
- eventType
- description
- performedBy
- timestamp

### EscalationPolicies
Stores escalation configurations.
- name
- teamId
- escalationLevels
- acknowledgementTimeout

### Notifications
Stores notification records.
- userId
- incidentId
- message
- type
- isRead
- createdAt

### Runbooks
Stores predefined recovery procedures.
- title
- description
- serviceId
- steps
- approvalRequired

### Postmortems
Stores incident analysis reports.
- incidentId
- rootCause
- impact
- resolution
- lessonsLearned
- correctiveActions

### AuditLogs
Stores important system activities.
- userId
- action
- resource
- resourceId
- timestamp

## 3. Relationships
- A team can have multiple users.
- A team can own multiple services.
- A service can generate multiple alerts.
- Multiple alerts can be associated with one incident.
- An incident can have multiple events.
- An incident can have multiple assigned responders.
- An incident can have one or more postmortem records, subject to the chosen reporting design.

## 4. Database Rules
- Use MongoDB ObjectId references where appropriate.
- Store passwords as hashes, never plain text.
- Add timestamps to important collections.
- Validate data before saving.
- Use indexes for frequently searched fields such as email, fingerprint and incident status.
- Prevent duplicate alert processing using idempotency and appropriate database constraints.