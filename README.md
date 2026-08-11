# Growbit React

Responsive React interface for Growbit, based on the supplied `growbit.html` product prototype.

## Stack

- React 19
- Vite 8
- Tailwind CSS 4
- Lucide React icons

## Development

```bash
npm install
npm run dev
```

The application opens at `http://localhost:5173` by default.

```bash
npm run lint
npm run build
npm run preview
```

## Current implementation

The interface currently uses local seed data and includes:

- Responsive desktop and mobile navigation
- Dashboard metrics, focus tasks, active goals, and progress chart
- Searchable goal and task lists
- Goal details with weighted progress
- Task completion, skipping, creation, editing, and deletion
- Goal creation, editing, and deletion
- Progress-history and profile views
- Global search, status filters, modal forms, and toast feedback

The mock data uses the same status and progress concepts as the Growbit NestJS API, making it straightforward to replace local state with API requests.
