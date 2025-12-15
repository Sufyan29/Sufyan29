# Fullstack Project

A modern full-stack application featuring a React frontend with Vite and an Express backend, built with TypeScript.

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **ESLint** + **Prettier** for code quality
- Hot reload for development

### Backend
- **Express.js** with TypeScript
- **CORS** for cross-origin requests
- **Helmet** for security headers
- **Nodemon** for development hot reload

## Project Structure

```
/
├── apps/
│   ├── web/              # React frontend application
│   │   ├── src/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   └── types/
│   │   ├── index.html
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── vite.config.ts
│   └── server/           # Express backend application
│       ├── src/
│       │   ├── routes/
│       │   ├── middleware/
│       │   ├── types/
│       │   ├── utils/
│       │   └── index.ts
│       ├── package.json
│       └── tsconfig.json
├── package.json          # Root package.json with workspace scripts
├── tsconfig.json         # Root TypeScript configuration
├── .eslintrc.json        # ESLint configuration
├── .prettierrc           # Prettier configuration
└── .env                  # Environment variables
```

## Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Development

Start both frontend and backend development servers:

```bash
npm run dev
```

This command runs both applications concurrently:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3001

### Individual Development

You can also run each application separately:

```bash
# Frontend only
npm run dev:web

# Backend only
npm run dev:server
```

## API Endpoints

The backend server provides the following endpoints:

- `GET /` - Root endpoint with API information
- `GET /api` - API root endpoint
- `GET /api/health` - Health check endpoint

## Building for Production

Build both applications:

```bash
npm run build
```

Or build individually:

```bash
npm run build:web    # Build frontend
npm run build:server # Build backend
```

## Starting Production Server

After building, start the production server:

```bash
npm start
```

## Code Quality

The project is configured with ESLint and Prettier for consistent code formatting and quality.

### Linting

```bash
# Lint all code
npm run lint

# Lint and fix issues
npm run lint:fix
```

### Code Formatting

```bash
# Format all code with Prettier
npm run format
```

## Environment Variables

Copy `.env.example` to `.env` and configure the following variables:

```env
# Frontend Environment Variables
VITE_API_URL=http://localhost:3001/api

# Backend Environment Variables
PORT=3001
NODE_ENV=development
```

## Features

- ✅ Hot reload for both frontend and backend
- ✅ TypeScript support throughout
- ✅ ESLint + Prettier configuration
- ✅ CORS enabled for cross-origin requests
- ✅ Security headers with Helmet
- ✅ Workspace-based npm scripts
- ✅ Responsive React frontend
- ✅ RESTful API backend

## Scripts Reference

| Script | Description |
|--------|-------------|
| `npm run dev` | Start both frontend and backend in development mode |
| `npm run dev:web` | Start frontend development server |
| `npm run dev:server` | Start backend development server |
| `npm run build` | Build both applications |
| `npm run build:web` | Build frontend application |
| `npm run build:server` | Build backend application |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint on all code |
| `npm run lint:fix` | Run ESLint and auto-fix issues |
| `npm run format` | Format code with Prettier |

## License

This project is private.
