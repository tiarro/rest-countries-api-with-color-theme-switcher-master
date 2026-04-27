# Setup Initial Project with React + TypeScript

## Description
Set up the initial React + TypeScript project structure on a new feature branch.

## Tasks
- [ ] Create a new branch from `main` (e.g., `feature/react-typescript-setup`)
- [ ] Initialize React + TypeScript project (e.g., using Vite: `npm create vite@latest . -- --template react-ts`)
- [ ] Set up folder structure:
  - `src/components/` - Reusable UI components
  - `src/pages/` - Page components (Home, CountryDetail)
  - `src/hooks/` - Custom React hooks
  - `src/services/` - API service layer
  - `src/types/` - TypeScript type definitions
  - `src/utils/` - Utility functions
  - `src/context/` - React context providers (theme, etc.)
- [ ] Configure routing (e.g., React Router)
- [ ] Set up TypeScript strict mode configuration
- [ ] Create base CSS with theme variables (light/dark mode)
- [ ] Set up ESLint and Prettier for code quality
- [ ] Configure environment variables if needed
- [ ] Test the setup by running the dev server

## Tech Stack
- **Framework:** React
- **Language:** TypeScript
- **Build Tool:** Vite (recommended)
- **Routing:** React Router
- **Styling:** Tailwindcss
- **HTTP Client:** fetch or axios

## Dependencies to Consider
- `react-router-dom` - Client-side routing
- `axios` or `ky` - HTTP requests (optional, can use fetch)
- Additional dev tools as needed

## Notes
- Reference the design files in `/design` folder for component breakdown
- Use `data.json` as fallback if REST Countries API is unavailable during development
- Set up TypeScript types for the country data structure early to avoid refactoring later
- Consider how to handle theme state (Context API, Zustand, etc.)

## Checklist
- [ ] Branch created and checked out
- [ ] React + TypeScript project initialized
- [ ] Folder structure created
- [ ] Routing configured
- [ ] Theme variables set up
- [ ] TypeScript configuration (strict mode)
- [ ] Dev tools configured (ESLint, Prettier)
- [ ] Dev server runs without errors
- [ ] Ready to start building components
