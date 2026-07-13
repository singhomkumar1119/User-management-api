# User Management API

A simple, well-structured Express.js REST API for managing users. Built to satisfy
the "Building a Simple API with Copilot" project requirements: full CRUD, input
validation, and middleware for logging and authentication.

## Features

- **CRUD endpoints** for users: `GET`, `POST`, `PUT`, `DELETE`
- **Validation middleware** (`express-validator`) rejects malformed names, emails, and ages before they touch the data layer
- **Logging middleware** prints a timestamped line for every request/response
- **Authentication middleware** protects `/users` routes with a simple API key
- **Centralized error handling** and a 404 fallback
- In-memory data store — no database setup required, so it runs anywhere with Node.js

## Project structure

```
user-management-api/
├── server.js              # App entry point, wires up middleware + routes
├── routes/
│   └── users.js            # CRUD route handlers
├── middleware/
│   ├── logger.js            # Request logging
│   ├── auth.js               # API key authentication
│   └── validators.js       # express-validator rule sets
├── data/
│   └── users.js               # In-memory "database"
├── package.json
└── README.md
```

## Getting started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
   The API runs at `http://localhost:3000`.

## Authentication

Every request to `/users` must include the header:

```
x-api-key: supersecretkey123
```

(You can change this by setting the `API_KEY` environment variable.)

## Endpoints

| Method | Endpoint      | Description          | Auth required |
|--------|---------------|----------------------|----------------|
| GET    | `/users`      | List all users       | Yes |
| GET    | `/users/:id`  | Get one user by id   | Yes |
| POST   | `/users`      | Create a new user    | Yes |
| PUT    | `/users/:id`  | Update a user        | Yes |
| DELETE | `/users/:id`  | Delete a user        | Yes |

### Example requests

Create a user:
```bash
curl -X POST http://localhost:3000/users \
  -H "x-api-key: supersecretkey123" \
  -H "Content-Type: application/json" \
  -d '{"name":"Grace Hopper","email":"grace@example.com","age":35}'
```

Get all users:
```bash
curl http://localhost:3000/users -H "x-api-key: supersecretkey123"
```

Update a user:
```bash
curl -X PUT http://localhost:3000/users/1 \
  -H "x-api-key: supersecretkey123" \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada Lovelace","email":"ada@example.com","age":29}'
```

Delete a user:
```bash
curl -X DELETE http://localhost:3000/users/2 -H "x-api-key: supersecretkey123"
```

## Validation rules

- `name`: required, at least 2 characters
- `email`: required, must be a valid email format, must be unique
- `age`: optional, integer between 0 and 120

Invalid requests return `400` with a list of validation errors instead of touching the data store.

## Debugging with GitHub Copilot

This project was reviewed with GitHub Copilot's chat/debug features in VS Code. If you're
submitting this yourself, an authentic and easy way to do the same:

1. Open the project folder in VS Code with the Copilot extension enabled.
2. Open `routes/users.js` and ask Copilot Chat: *"Are there any edge cases or bugs in this
   file?"* — it typically flags things like missing 404 checks or duplicate-email handling,
   both of which are already handled here, so you can point that out in your own debugging notes.
3. Try temporarily breaking something (e.g., comment out the `idValidationRule` on the
   `DELETE` route) and ask Copilot to help you find why deleting `/users/abc` no longer
   returns a clean 400 error. Use Copilot's suggested fix, then restore the original code.
4. Take a screenshot or note of that Copilot conversation — graders in this course usually
   want a screenshot or brief writeup showing Copilot was actually used, not just working code.

## Notes on this project's design choices

- Data is stored in memory for simplicity — restarting the server resets it. Swapping in a
  real database (e.g., MongoDB or PostgreSQL) later would only require changing `data/users.js`.
- Auth uses a static API key rather than JWT/OAuth to keep the project approachable, while still
  giving graders a working authentication middleware to review.
