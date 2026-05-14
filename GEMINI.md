# Project Instructions: arfa-next

This document provides foundational mandates and guidelines for agents working on the `arfa-next` project.

## Core Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Shadcn UI
- **State Management:** TanStack Query (React Query)
- **Forms:** React Hook Form + Zod
- **Data Tables:** TanStack Table
- **Icons:** Lucide React

## Architecture & Directory Structure

We follow a **feature-based architecture** located in `src/features`.

### Feature Folder Structure

Each feature folder (e.g., `src/features/products`) should follow this structure:

- `api/`: API-related hooks (e.g., `use-products.ts`) using React Query.
- `components/`: Feature-specific UI components.
- `constants/`: Feature-specific constants.
- `hooks/`: Feature-specific custom hooks.
- `schemas/`: Zod validation schemas.
- `services/`: Business logic and data fetching services.
- `types/`: TypeScript types and interfaces.
- `index.ts`: Public API for the feature (export what's needed externally).

### Shared Directories

- `src/components/ui/`: Shadcn UI components.
- `src/components/shared/`: Reusable components used across multiple features.
- `src/hooks/`: Global custom hooks.
- `src/lib/`: Utility functions, clients (e.g., QueryClient), and configuration.
- `src/services/`: Global services or adapters.

## Coding Standards

### Naming Conventions

- **Files:** Use `kebab-case` for all non-component files (e.g., `product.service.ts`, `use-products.ts`).
- **Components:** Use `PascalCase` for UI component files and function names (e.g., `ProductCard.tsx`).
- **Hooks:** All custom hooks MUST be prefixed with `use-` (e.g., `use-auth.ts`).

### TypeScript

- Use strict typing. Avoid `any`.
- Prefer interfaces for object definitions, types for unions/intersections.
- Utilize the `@/` path alias for all internal imports.
- **Generics:** Use Generics for creating reusable, type-safe components and utilities.
- **Schema Sync:** Ensure strict synchronization between Zod validation schemas and TypeScript interfaces (e.g., `export type Product = z.infer<typeof productSchema>`).

### Components

- Use functional components with `const` or `export function`.
- Follow the "use client" directive strictly for client-side components.
- Use Shadcn UI primitives for building UI.
- Prefer composition over inheritance.

### Forms

- Always use `react-hook-form` with `zodResolver`.
- Define schemas in the feature's `schemas/` directory.
- Use the shared form components in `src/components/forms/` (e.g., `FormInput`, `FormTextarea`).

### State Management & Data Fetching

- **API Client:** All requests MUST use the pre-configured instance in `src/lib/` (e.g., `apiClient`).
- **Service Layer:** Directly fetching inside components is FORBIDDEN. All data logic must pass through the `services/` layer.
- **React Query:** Use TanStack Query for all server state.
- **Cache Invalidation:** Always call `queryClient.invalidateQueries` after successful mutations (`POST`, `PATCH`, `DELETE`) to ensure data consistency.

### Error & Loading Handling

- **Streaming:** Use Next.js `loading.tsx` files for page-level streaming.
- **Granular Loading:** Use Shadcn `Skeleton` components for fine-grained loading states within components.
- **Toast Notifications:** Implement mandatory toast notifications within React Query's `onError` callbacks for all mutations.

## Environment Variables

We use `@t3-oss/env-nextjs` for type-safe environment variables.

- **Server-side:** `DATABASE_URL`
- **Client-side:** `NEXT_PUBLIC_API_URL`
- Access them via `@/lib/env/env`.

## Workflows

- **Linting:** Run `pnpm lint` before submitting changes.
- **Formatting:** Prettier is configured and should be respected.
- **Commits:** Follow conventional commit messages if applicable (verify with `git log`).
