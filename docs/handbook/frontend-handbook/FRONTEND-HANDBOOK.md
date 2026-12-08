# Chubb Claims Management – Frontend Handbook

## 1. Overview

The frontend is an Angular application for the Chubb Claims Management platform. It provides the claimant and claims-officer user interfaces.

This handbook explains how to prepare a new machine, configure the frontend, start it locally, and verify that it can communicate with the backend.

> **Before you begin:** Confirm the supported Node.js and npm versions from the project's `package.json`, Angular configuration, and Angular version. Do not assume the newest Node.js release is compatible.

## 2. Prerequisites

Install:
- Node.js compatible with this project's Angular version.
- npm (included with Node.js).
- Git, if cloning the repository.
- A code editor such as Visual Studio Code (recommended).

Check versions:

```bash
node --version
npm --version
git --version
```

## 3. Get the project

Clone the repository or download and extract the project ZIP. Open a terminal at the repository root:

```bash
cd claims-frontend
```

Important frontend locations:
- `src/app/` – Angular application.
- `src/app/features/claimant/` – claimant features.
- `src/app/features/officer/` – officer features.
- `src/app/models/` – frontend data models.
- `src/app/core/` – core application functionality.
- `angular.json` – Angular workspace configuration.
- `package.json` – dependencies and npm scripts.
- `package-lock.json` – dependency lock file.
- `tsconfig.json` and `tsconfig.app.json` – TypeScript configuration.

## 4. Install dependencies

From inside `claims-frontend`, run:

```bash
npm install
```

For a clean install based on the committed lock file, use:

```bash
npm ci
```

Use `npm ci` when `package.json` and `package-lock.json` are in sync. `node_modules/` is generated locally and should not be committed. Keep `package-lock.json` in version control.

## 5. Configure the backend API URL

The frontend must call the running Spring Boot backend.

Inspect the frontend API service/configuration and identify the configured backend base URL. Confirm that it matches the backend host and port for your environment. Do not assume a port or change the URL unless necessary.

If the backend runs on another machine, configure the frontend to use that machine's reachable address and ensure the backend permits requests from the frontend origin.

## 6. Start the frontend

List the npm scripts defined by this project:

```bash
npm run
```

If a `start` script is defined, run:

```bash
npm start
```

Otherwise, use the Angular serve command configured for the project, for example:

```bash
npx ng serve
```

Keep the terminal open while the development server runs. Open the local address printed in the terminal.

## 7. Verify the frontend

1. Confirm that the application loads without a blank screen or compilation error.
2. Check that claimant and officer views are available.
3. Try the existing claim submission and claim lookup screens.
4. Confirm API-driven information loads when the backend is running.
5. Check the browser Console and Network tabs for errors.

A frontend screen may load even when the backend is unavailable. API checks require a running and correctly configured backend.

## 8. Build the frontend

List the scripts:

```bash
npm run
```

If the project defines a `build` script, run:

```bash
npm run build
```

Resolve reported errors before treating the build as successful. Build output is generated and should not be committed.

## 9. Troubleshooting

### `node` or `npm` is not recognized
Install Node.js, confirm it is on PATH, and reopen the terminal.

### Dependency installation fails
Check Node.js compatibility with the project's Angular version, network access, and the first meaningful terminal error. If using `npm ci`, confirm the package files are in sync.

### API requests fail
Confirm the backend is running, check the configured API base URL, inspect the browser Network tab and backend logs, and check CORS configuration if the browser reports a CORS error.

### Port is already in use
Stop the other process using the port or start Angular on an available port using the supported Angular CLI option.

## 10. Fresh-machine notes

- Do not copy `node_modules/` from another computer; install dependencies locally.
- Keep `package.json` and `package-lock.json` in version control.
- Do not commit caches, build output, or local secrets.
- Use the Backend Handbook to configure and start the Spring Boot service.

---

**Related documentation:** [Backend Handbook](../backend/BACKEND-HANDBOOK.md) · [System Architecture](../architecture/ARCHITECTURE.md)
