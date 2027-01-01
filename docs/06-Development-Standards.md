# Development Standards

## 1. Naming Conventions

### Frontend

- Components: PascalCase
- Variables: camelCase
- Functions: camelCase
- Hooks: start with use
- CSS classes: Tailwind CSS utility classes

Examples:

- IncidentDashboard.jsx
- incidentService.js
- useIncidents.js

### Backend

- Files: lowercase with dot-separated role names
- Variables: camelCase
- Classes: PascalCase
- Constants: UPPER_SNAKE_CASE

Examples:

- incident.model.js
- incident.controller.js
- incident.service.js

## 2. Backend Responsibilities

- Routes define API endpoints.
- Controllers handle HTTP requests and responses.
- Services contain business logic.
- Models define database schemas.
- Middleware handles authentication, authorization and common request processing.
- Validation checks incoming data.

## 3. Frontend Responsibilities

- Components contain reusable UI elements.
- Pages represent application screens.
- Services handle API communication.
- Hooks contain reusable React logic.
- Context manages shared application state.
- Routes manage navigation and protected pages.

## 4. API Response Standards

Use a consistent JSON response structure.

Success response:
{
"success": true,
"message": "Operation successful",
"data": {}
}

Error response:
{
"success": false,
"message": "Something went wrong"
}

## 5. Error Handling

- Use centralized backend error handling.
- Return appropriate HTTP status codes.
- Never expose passwords, secrets or stack traces in production responses.
- Log errors appropriately.

## 6. Security Standards

- Hash passwords using bcrypt.
- Store secrets in environment variables.
- Validate and sanitize incoming data.
- Enforce role-based access control.
- Never execute arbitrary commands received through alerts.
- Require authorization and approval for sensitive recovery actions.

## 7. Git Standards

- Use main as the stable branch.
- Create feature branches for new functionality.
- Write meaningful commit messages.
- Never commit .env files or node_modules.

## 8. Code Quality

- Write reusable and modular code.
- Avoid duplicate business logic.
- Keep controllers thin.
- Keep services responsible for business logic.
- Add tests for important functionality.
- Maintain clear documentation.
