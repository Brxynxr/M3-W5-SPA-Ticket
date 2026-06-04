# Ticket Management System

Single Page Application (SPA) for managing technical support tickets with role-based access control.

## Overview

A ticket management system with three user roles and complete CRUD operations. Users can create, view, edit, and delete tickets based on their assigned role.

## Features

- **Authentication System**: User login with role-based access
- **Ticket Management**: Create, read, update, delete tickets
- **Role-Based Dashboard**: Different interfaces for admin, technician, and client
- **Auto-Logout**: 5-minute inactivity timeout
- **Session Persistence**: LocalStorage-based session management
- **Form Validation**: Client-side validation on all forms
- **Error Handling**: Comprehensive try/catch blocks throughout

## Tech Stack

- **Frontend**: JavaScript (ES6+), Tailwind CSS
- **Backend**: json-server v1.0.0-beta.15 (2 instances)
- **HTTP Client**: Axios
- **Storage**: LocalStorage API
- **Architecture**: Single Page Application with hash-based routing

## Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Three Servers (use separate terminals)

**Terminal 1 - Authentication Server (Port 3001)**
```bash
npm run auth
```

**Terminal 2 - Data Server (Port 3002)**
```bash
npm run data
```

**Terminal 3 - Development Server (Port 3000)**
```bash
npm run dev
```

### 3. Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## Project Structure

```
CRUD-JS/
├── data/
│   ├── auth-db.json          # Users and roles database
│   └── data-db.json          # Tickets database
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── navbar.js         # Navigation bar
│   │   └── modal.js          # Form modal for tickets
│   ├── config/
│   │   └── api.js            # API server configuration
│   ├── middleware/           # Route protection logic
│   │   ├── authGuard.js      # Authentication middleware
│   │   └── roleMiddleware.js # Role validation middleware
│   ├── router/
│   │   └── router.js         # SPA router engine
│   ├── services/             # Business logic
│   │   ├── authService.js    # Login, register, logout
│   │   ├── ticketService.js  # Ticket CRUD operations
│   │   ├── userService.js    # User queries
│   │   ├── httpClients.js    # Axios configuration
│   │   └── idleTimeout.js    # Auto-logout timer
│   ├── utils/                # Helper utilities
│   │   ├── session.js        # Session management
│   │   └── validators.js     # Form validation functions
│   └── views/                # Page views
│       ├── loginView.js      # Login page
│       ├── registerView.js   # Registration page
│       ├── adminView.js      # Admin dashboard
│       ├── tecnicoView.js    # Technician dashboard
│       ├── clienteView.js    # Client dashboard
│       └── deniedView.js     # Access denied page
├── index.html                # Application entry point
├── package.json
└── README.md
```

## User Roles & Permissions

### Administrator
- View all tickets in the system
- Create new tickets
- Edit any ticket
- Delete tickets
- Assign technicians to tickets
- Update ticket status (only with technician assigned)

### Technician
- View tickets assigned to them
- Create new tickets (auto-assigned to self)
- Edit their own tickets
- Update ticket status (Asignado, En proceso, Solucionado)
- Cannot view or modify other technician's tickets
- Cannot delete tickets

### Client
- View their own tickets
- Create new tickets
- Edit only unassigned tickets
- View ticket status and assigned technician
- Cannot assign technicians
- Cannot delete tickets
- Cannot edit resolved tickets

## Ticket Status Flow

```
Abierto (Open)
    ↓
Asignado (Assigned)
    ↓
En proceso (In Progress)
    ↓
Solucionado (Resolved)
```

**Status Rules:**
- Tickets start in "Abierto" state
- Status can only change if a technician is assigned
- Only technicians can update status
- Clients cannot change status of assigned tickets

## Security Features

- **Authentication**: Credentials validated against auth server (port 3001)
- **Session Management**: User data stored in LocalStorage with JSON serialization
- **Route Protection**: All protected routes validated before rendering
- **Role Verification**: Specific roles required for dashboard access
- **Idle Timeout**: Automatic logout after 5 minutes of inactivity
- **Form Validation**: Client-side validation prevents invalid submissions
- **Error Handling**: All async operations wrapped in try/catch blocks

## API Configuration

The application uses two json-server instances:

| Server | Port | Purpose |
|--------|------|---------|
| auth-db.json | 3001 | User authentication and roles |
| data-db.json | 3002 | Tickets and technicians |

Configuration is centralized in `src/config/api.js`

## Data Schema

### auth-db.json Structure

```json
{
  "users": [
    {
      "id": 1,
      "nombre": "Admin User",
      "username": "admin",
      "password": "123",
      "rolId": 1
    }
  ],
  "roles": [
    {"id": 1, "nombre": "admin"},
    {"id": 2, "nombre": "tecnico"},
    {"id": 3, "nombre": "cliente"}
  ]
}
```

### data-db.json Structure

```json
{
  "tickets": [
    {
      "id": 1,
      "nombre": "Ticket Title",
      "tipo": "urgente",
      "descripcion": "Problem description",
      "clienteId": 4,
      "tecnicoId": 2,
      "estado": "Asignado"
    }
  ],
  "tecnicos": [
    {
      "id": 1,
      "nombre": "Technician Name",
      "especialidad": "Hardware"
    }
  ]
}
```

## Test Credentials

Use these credentials to test the application:

| Role | Username | Password |
|------|----------|----------|
| Admin | admin | 123 |
| Technician | tecnico | 123 |
| Client | cliente | 123 |

## Architecture Notes

### Modular Design
- Single navbar component shared across all protected views
- Reusable modal component for ticket forms
- Centralized HTTP client with unified error handling
- Separation of concerns: views, services, middleware, utilities

### State Management
- User state stored in LocalStorage
- Session automatically cleared on logout
- Session persists across page refreshes
- Cleared on idle timeout

### Error Handling Strategy
- Try/catch blocks on all async operations
- User-friendly error messages
- Form validation before API calls
- Prevents application crashes

## Development Notes

### Adding a New Feature
1. Create service methods in `src/services/`
2. Add validation rules to `src/utils/validators.js`
3. Create view component in `src/views/`
4. Add route to `src/router/router.js`
5. Implement middleware protection if needed

### Modifying Ticket Status
Status transitions are defined in `src/views/` and controlled by ticket service methods. To add a new status, update:
1. Database schemas in `data/data-db.json`
2. Status dropdown options in views
3. Status validation logic in views

### Troubleshooting

**Blank page after login?**
- Ensure json-server instances are running (ports 3001, 3002)
- Check browser console for errors
- Verify user exists in auth-db.json

**Session lost on refresh?**
- Check if localStorage is enabled in browser
- Verify session.js methods are called correctly

**Requests failing with connection errors?**
- Verify all three servers are running
- Check that ports 3000, 3001, 3002 are not blocked
- Review API_CONFIG in src/config/api.js

## License

Riwi Educational Program
