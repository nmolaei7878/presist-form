## Installation

After cloning the repository, navigate to the root folder and run:

```bash
npm install
npm run start
```

#### Watch `localhost:3000`

> you will need nodejs installed on your computer

## Structure

The project follows a fully modular folder structure. Any query,
component, hook, or validation schema related to a specific feature is
placed next to its own page. This improves discoverability and prevents
scattered files.

- UI components
- Query + Async API functions
- Zod schemas
- Custom hooks
- Types & mappers
- Local utils
- i18n

```
├── app
│   ├── (step)
│   │   ├── hooks
│   │   ├── components
│   │   ├── constants
│   │   ├── store
│   │   ├── types
│   │   └── page.tsx
----------------------
```

### Global Layer (`shared/`)

This folder contains:

- Global configs
- Error handling utilities
- Reusable hooks
- Reusable components
- Wrappers and providers used across the entire application
