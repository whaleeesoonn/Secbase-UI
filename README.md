# Frontend (Vue 3 + Vite)

## Stack

- Vue 3 (Composition API, `<script setup>`)
- Vite
- Vue Router
- Pinia
- Axios
- CPSU SecBase UI styles from `skills/cpsu-secbase-ui`

## Setup

```bash
npm install
```

Copy `.env.example` to `.env` and adjust if needed:

```bash
copy .env.example .env
```

The API client sends credentials (`withCredentials`) so the backend's HttpOnly
session cookie is used. No passwords or tokens are stored in local storage.

## Scripts

```bash
npm run dev      # start dev server on http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Routes

| Route                | Purpose                              |
| -------------------- | ------------------------------------ |
| `/setup/admin`       | First-time administrator setup       |
| `/select-role`       | Role selection                       |
| `/login/admin`       | Administrator login                  |
| `/login/student`     | Student login                        |
| `/login/faculty`     | Faculty login                        |
| `/admin/dashboard`   | Administrator dashboard (protected)  |
| `/student/dashboard` | Student dashboard (protected)        |
| `/faculty/dashboard` | Faculty dashboard (protected)        |

The router first checks `/api/auth/setup-status`. If no administrator exists,
every route is redirected to `/setup/admin`. Authenticated users are sent to
their own role dashboard; cross-role access is redirected.

## Environment variables

| Variable            | Description                        | Default                     |
| ------------------- | ---------------------------------- | --------------------------- |
| `VITE_API_BASE_URL` | Base URL of the FastAPI backend    | `http://localhost:8000/api` |

The Vite dev server also proxies `/api` to `http://localhost:8000`, so you can
set `VITE_API_BASE_URL=/api` if you prefer proxy-based requests.

## Project structure

```
src/
  assets/       ui.css (design system), auth.css (extensions), main.css
  components/   AuthShell, AuthField, PasswordStrength, RoleLoginCard,
                AppShell, AccountCard, AppIcon
  composables/  role dashboard data loading
  constants/    central role definitions and route mapping
  router/       routes and setup/auth/RBAC navigation guards
  services/     axios instance
  stores/       auth and health stores
  views/        setup, role select, logins, dashboards
```
