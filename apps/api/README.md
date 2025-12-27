# API

This is the API service for the rapharch monorepo, built with Express and TypeScript.

## Getting Started

First, make sure you have pnpm installed:

```bash
npm install -g pnpm
```

Then install the dependencies:

```bash
cd apps/api
pnpm install
```

## Development

To run the API in development mode:

```bash
pnpm dev
```

The server will start on port 3001 (or the port specified in your `.env` file).

## Building

To build the API for production:

```bash
pnpm build
```

## Scripts

- `pnpm dev` - Start the development server with hot reloading
- `pnpm build` - Build the TypeScript code
- `pnpm start` - Start the production server
- `pnpm lint` - Lint the code
- `pnpm check-types` - Check TypeScript types