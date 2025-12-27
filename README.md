# rapharch

Rapharch is an e-commerce platform focused on clothing in Australia. This monorepo contains the web application, admin panel, and API services that power our online clothing store.

## About Rapharch

Rapharch is Australia's premier online destination for fashion-forward clothing. Our platform offers a curated selection of apparel for all occasions, from casual wear to formal attire, with a focus on quality, style, and sustainability.

## Getting Started

Run the following command to get started:

```sh
pnpm install
```

Then start the development servers:

```sh
pnpm dev
```

## What's inside?

This monorepo includes the following packages/apps:

### Apps and Packages

- `apps/web`: The main Next.js web application for customers
- `apps/admin`: The admin panel for managing products, orders, and users
- `apps/api`: Express API server for handling business logic and data
- `@repo/ui`: A shared React component library used across applications
- `@repo/eslint-config`: ESLint configurations for consistent code quality
- `@repo/typescript-config`: Shared TypeScript configurations

Each package/app is 100% [TypeScript](https://www.typescriptlang.org/).

### Utilities

This monorepo has some additional tools already setup for you:

- [TypeScript](https://www.typescriptlang.org/) for static type checking
- [ESLint](https://eslint.org/) for code linting
- [Biome](https://biomejs.dev/) for code formatting and linting
- [Husky](https://typicode.github.io/husky/) for Git hooks
- [Turborepo](https://turborepo.com/) for fast monorepo builds

### Build

To build all apps and packages, run the following command:

```
# With pnpm
pnpm build

# Or with turbo directly
npx turbo build
```

You can build a specific package by using a [filter](https://turborepo.com/docs/crafting-your-repository/running-tasks#using-filters):

```
# Build only the web app
pnpm build --filter=web

# Build only the API
pnpm build --filter=api
```

### Develop

To develop all apps and packages, run the following command:

```
# With pnpm
pnpm dev

# Or with turbo directly
npx turbo dev
```

You can develop a specific package by using a [filter](https://turborepo.com/docs/crafting-your-repository/running-tasks#using-filters):

```
# Develop only the web app
pnpm dev --filter=web

# Develop only the admin panel
pnpm dev --filter=admin
```

## Scripts

- `pnpm dev` - Start all development servers
- `pnpm build` - Build all applications
- `pnpm lint` - Lint all code
- `pnpm format` - Format all code with Biome
- `pnpm check-types` - Check TypeScript types across all packages

## Features

- Modern Next.js applications with TypeScript
- Express API with security middleware
- Shared UI components across applications
- Automated code formatting and linting
- Git hooks for code quality enforcement
- Fast builds with Turborepo