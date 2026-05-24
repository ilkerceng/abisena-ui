# Abisena — Patient Tracking Dashboard

Modern patient tracking panel built with React, TypeScript, Vite, Tailwind CSS, shadcn/ui, TanStack Query, TanStack Router, React Hook Form, Zod, and react-i18next.

## Features

- Fetches patients from the remote JSON API (GET only)
- Local create, update, and delete (client state)
- Search, filter, and sort with URL search param sync
- Turkish and English (i18n)
- Responsive table, loading / empty / error states
- Toast notifications (Sonner)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The app redirects to `/patients`.

### URL search params example

```
/patients?search=john&status=waiting&department=cardiology&priority=urgent&sort=appointmentDate_desc
```

## Scripts

| Command        | Description          |
| -------------- | -------------------- |
| `npm run dev`  | Start dev server     |
| `npm run build`| Production build     |
| `npm run preview` | Preview production build |

## Tech stack

- React 18+ / TypeScript / Vite
- Tailwind CSS v4 + shadcn/ui
- TanStack Query & Router
- React Hook Form + Zod
- react-i18next + date-fns + sonner + lucide-react
