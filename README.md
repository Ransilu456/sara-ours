# Saranath College Website

The Saranath College website and content-management interface. React and Vite provide the frontend, while Express serves the API, static media, and production frontend.

> **Not production-ready for content management:** application records are currently held in process memory. Admin edits, users, feedback, sessions, and audit history are lost when the server restarts. Firebase is the planned persistent backend, but it has not been integrated yet.

## Features

- Public college website with news, events, academics, clubs, houses, and gallery pages
- Admin interface for changing news, events, gallery photos, feedback, and sports results
- Express JSON API with request validation, password hashing, session controls, and login rate limits
- Same-origin frontend and API in development and production

## Technology

- React 19, TypeScript, React Router, TanStack Query
- Vite 6 and Tailwind CSS 4
- Node.js, Express 5, and Zod
- Firebase is a planned backend migration, not an active dependency

## Admin account setup

The backend can provision an initial superadmin from environment variables when it starts. Credentials are checked and the password is hashed on the server; login is never validated in the frontend.

| Variable | Purpose |
| --- | --- |
| `ADMIN_USERNAME` | Initial superadmin username; an email address such as `admin@gmail.com` is accepted |
| `ADMIN_PASSWORD` | Initial superadmin password; must meet the backend password rules |
| `ADMIN_FULL_NAME` | Optional display name for the initial superadmin |
| `SECRET_KEY` | Stable secret used for sessions and cryptographic operations |
| `DATA_ENCRYPTION_KEY` | Stable key used to encrypt protected data |
| `PORT` | Port provided by the runtime; defaults to `3000` |
| `NODE_ENV` | Set to `production` for a production deployment |

For local development, copy `.env.example` to `.env` and set these values there, or provide them through your shell or IDE. The backend loads the root `.env` at startup; environment values already set by the shell or hosting platform take precedence. `.env` is ignored by Git. `ADMIN_USERNAME` may be `admin@gmail.com`; set `ADMIN_PASSWORD` to a private password of at least 12 characters with letters and numbers, plus either mixed case or a symbol. The backend rejects common passwords and passwords containing the username.

`admin123` is intentionally rejected: it is too short and predictable. Do not add a shared default password to source control, frontend code, or a public deployment. Keep credentials and cryptographic keys private and stable across restarts.

## Firebase backend plan

The intended next step is to move persistent application data to Firebase's no-cost Spark plan where its quotas and supported services fit the site. This repository still uses the Express API and in-memory store; no Firebase project, SDK, database, or authentication integration is configured.

Before migration:

1. Choose Firebase Authentication and Firestore services, and verify current Spark-plan quotas for the expected traffic and data.
2. Keep privileged Firebase Admin credentials only in the trusted server environment. Never bundle service-account credentials or secrets into Vite variables or browser code.
3. Verify Firebase ID tokens in the Express API and enforce admin roles on the server. Do not rely on hidden controls or client-side checks for authorization.
4. Define Firestore security rules that deny untrusted client writes, then test the rules and role boundaries.
5. Keep school identity, principal information, academic pathways, clubs, history, and house definitions as static source data. Do not copy these reference values into Firestore.
6. Persist only content that staff actively change, such as news, events, gallery updates, feedback, and sports points. Use Firebase Authentication for accounts and roles; plan uploads, backups, export, and recovery separately.
7. Keep the current Express API as the trusted boundary until the Firebase migration and security rules have been tested.

The admin panel intentionally does not expose editors for static college details. This keeps reference content out of the future database and avoids unnecessary writes. The Spark plan has quotas and service limitations; it should not be treated as unlimited hosting or storage. Confirm current Firebase pricing and feature availability before deployment. Until persistent storage, authentication, authorization, backups, and recovery are verified, do not use this app for live administrative data.

## Project structure

```text
backend/
  assets/
    public/               # Images served by Express at /assets
      branding/           # College marks and branding
      school/             # School photography grouped by subject
    source-images/        # Original images; not publicly served
  data/                   # Seed content and in-memory application store
  routes/                 # Public, authentication, and admin API routes
  security/               # Sessions, authentication, and security helpers
  validation/             # Request schemas
  server.ts               # Express entry point
  types.ts                # Backend data types
frontend/
  src/
    admin/                # Admin app, authentication, shared UI, and pages
    app/                  # React startup, routes, and global styles
    components/           # Shared content, layout, school, and UI components
    lib/                  # API client, hooks, and utilities
    pages/                # Public page-specific components
    ErrorPage.tsx          # Error boundary page
    NotFound.tsx           # Not-found page
data/
  uploads/                # Runtime admin uploads; created by the server
dist/                     # Generated production frontend; do not edit directly
```

### Images and uploads

- Commit bundled images under `backend/assets/public/`. Express serves these at `/assets/...`; for example, `backend/assets/public/school/college/hero-sunset.jpeg` is available at `/assets/school/college/hero-sunset.jpeg`.
- Use descriptive, lowercase, hyphen-separated filenames in the appropriate category folder.
- Original/unoptimized files are kept under `backend/assets/source-images/`; this directory is not mounted as a public URL.
- Admin uploads are stored separately under `data/uploads/` and served from `/uploads/...`. The directory must be writable and backed up by the deployment host.

## Development and validation

| Command | Description |
| --- | --- |
| `npm run dev` | Start Express with Vite development middleware |
| `npm run build` | Type-check the frontend and create the production build in `dist/` |
| `npm run lint` | Run ESLint on frontend and backend code |
| `npm run start` | Start the production server after building |

Before submitting changes, run:

```sh
npm run lint
npm run build
```

## Current deployment notes

The production frontend is generated by `npm run build`. The Express server serves the frontend, API, bundled images, and uploads; static-only hosting is not sufficient for the current API.

The existing in-memory store is not suitable for live administrative data. Complete and test the planned Firebase migration, secure server-side authorization, persistent upload storage, backups, and recovery before using the admin panel in production.
