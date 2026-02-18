This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Project Overview

This is a Next.js 15 portfolio/case study website for SK Good Tech, built with React 19, TypeScript, Tailwind CSS 4, and Framer Motion for animations. The site uses the Next.js App Router and showcases client case studies with a content-driven architecture.

## Development Commands

```bash
# Development
npm run dev              # Start dev server with Turbopack

# Build
npm run build            # Production build with Turbopack

# Code Quality
npm run lint             # Run ESLint on all TS/TSX/JS/JSX files
npm run lint:fix         # Auto-fix ESLint issues
npm run format           # Run lint:fix + Prettier formatting
npm run format:commit    # Format code, stage changes, and commit
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
## Architecture

### Content Management System

The site uses a **file-based CMS** where case studies are stored as JSON files:

- **Location**: `src/app/content/cases/*.json`
- **Data Layer**: `src/app/data/cases.ts` provides three key functions:
  - `fetchAllCases()`: Reads all case JSON files from the cases directory
  - `fetchCaseBySlug(slug)`: Fetches a single case by its slug (filename without .json)
  - `getCaseSlugs()`: Returns all case slugs for static generation
- **Types**: All case-related types are defined in `src/app/types/index.tsx`

**Adding New Cases**: Create a new JSON file in `src/app/content/cases/` following the structure in `src/app/example.case.json`. The file structure includes:
- `slug`: Used for URL routing (must match filename without .json)
- `title`, `abstract`, `image`: Display metadata
- `client`: Object with `name` and `description`
- `details`: Object with `industry`, `year`, and `services` array
- `sections`: Array of objects with `title`, `content`, and optional `subpoints` array

### Project Structure

```
src/app/
├── cases/               # Case study pages (dynamic routes)
│   ├── [slug]/page.tsx  # Dynamic case page
│   └── page.tsx         # Cases listing page
├── components/          # Page-level components (Hero, Nav, Footer, etc.)
├── ui/                  # Reusable UI components organized by category
│   ├── buttons/         # Button components
│   ├── cases/           # Case-specific UI components
│   ├── cta/             # Call-to-action components
│   ├── images/          # Image wrapper components
│   ├── list/            # List components
│   └── assets/          # SVG assets and logos
├── Hooks/               # Custom React hooks (navScroll, usesIsActive)
├── utils/               # Utility functions (animations, text formatting)
├── data/                # Data fetching functions
├── types/               # TypeScript type definitions
└── content/             # JSON content files
    └── cases/           # Case study JSON files
```

### Key Design Patterns

1. **Component Organization**: UI components follow a barrel export pattern - each category has an `index.tsx` that re-exports all components from that directory.

2. **Type Definitions**: TypeScript interfaces follow the Interface Segregation Principle, with focused interfaces like `CaseBackgroundProps` and `CaseContentProps` split from the main `CaseDataProps`.

3. **File-based Routing**: Uses Next.js App Router with dynamic routes (`cases/[slug]`) for case studies.

4. **Animation System**: Framer Motion animations are centralized in `src/app/utils/globalAnimations.tsx`.

