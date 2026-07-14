        # Konverter Frontend

React + TypeScript implementation of the Konverter Reviewer Console mockup.

## Stack

- React
- TypeScript
- Vite
- React Router
- TanStack Query
- React Hook Form
- Zod
- Custom CSS design tokens
- Lucide React

## Run locally

```bash
npm install
npm run dev
```

Open the Vite development URL shown in the terminal.

## Production build

```bash
npm run build
npm run preview
```

## Current architecture

The UI is functional with mock services in `src/services/mockApi.ts`.

```text
React pages/components
        ↓
Konverter state + TanStack Query
        ↓
service layer
        ↓
mockApi.ts now
        ↓
FastAPI client later
```

When FastAPI is ready, preserve the service function interfaces and replace the mock implementations with `fetch`/HTTP calls.

Suggested future API mapping:

```text
POST   /api/documents
GET    /api/documents/{documentId}
GET    /api/documents/{documentId}/status
GET    /api/documents/{documentId}/review-items
PATCH  /api/documents/{documentId}/review-items/{itemId}
GET    /api/documents/{documentId}/metadata
PUT    /api/documents/{documentId}/metadata
POST   /api/documents/{documentId}/approve
DELETE /api/documents/{documentId}/approval
GET    /api/documents/{documentId}/exports/html
GET    /api/documents/{documentId}/exports/jsonld
```

## Main folders

```text
src/
├── components/   Shared UI components
├── data/         Prototype data
├── lib/          Browser utilities
├── pages/        Five pipeline stages
├── services/     Backend-ready service layer
├── state/        Workflow state
├── styles/       Konverter design system
└── types/        TypeScript contracts
```

## Backend integration note

Do not put FastAPI requests directly inside page components. Replace or split `src/services/mockApi.ts` into API service modules. The React pages should continue calling the same service-level operations.
