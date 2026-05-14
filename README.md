# Arfa Next Boilerplate

A production-ready Next.js boilerplate focused on scalability, maintainability, and developer experience. Built with the latest features of Next.js 16 and a modern feature-based architecture.

## 🚀 Tech Stack

- **Framework:** [Next.js 16 (App Router)](https://nextjs.org/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/) + [Shadcn UI](https://ui.shadcn.com/)
- **State Management:** [TanStack Query (React Query) v5](https://tanstack.com/query/latest)
- **Forms:** [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Data Tables:** [TanStack Table v8](https://tanstack.com/table/latest)
- **Authentication:** [NextAuth.js v5 (Beta)](https://authjs.dev/)
- **Environment Variables:** [@t3-oss/env-nextjs](https://env.t3.gg/)
- **Icons:** [Lucide React](https://lucide.dev/)

## 🏗️ Architecture

This project follows a **feature-based architecture** located in `src/features`. Each feature folder is self-contained:

- `api/`: React Query hooks for data fetching.
- `components/`: Feature-specific UI components.
- `services/`: Business logic and API calls.
- `schemas/`: Zod validation schemas.
- `types/`: TypeScript definitions.

## 🛠️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/fandiarfa26/arfa-next.git
cd arfa-next
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Setup environment variables

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

Required variables:

- `DATABASE_URL`: Your database connection string.
- `AUTH_SECRET`: A secret string for NextAuth.
- `NEXT_PUBLIC_API_URL`: The base URL for your API.

### 4. Run the development server

```bash
pnpm dev
```

## 📜 Scripts

- `pnpm dev`: Start development server.
- `pnpm build`: Build the production application.
- `pnpm start`: Start production server.
- `pnpm lint`: Run ESLint check.
- `pnpm format`: Format code with Prettier.
