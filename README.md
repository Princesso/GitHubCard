# GitHubCard

A lightweight React application that looks up GitHub users via the public GitHub REST API and renders profile cards showing each user's avatar, name, and company.

## Prerequisites

- Node.js >= 22.22.2 (see `.nvmrc`)
- npm

## Getting Started

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm start
```

## Available Scripts

- `npm start` / `npm run dev`: Start the Vite development server.
- `npm run build`: Build the production bundle into `dist/`.
- `npm run preview`: Preview the production build locally.
- `npm test`: Run the Vitest test suite once.

## Project Structure

- `index.html`: Application entry HTML file.
- `src/index.jsx`: React root mount.
- `src/App.jsx`: Main component managing the list of GitHub profile cards.
- `src/GitForm.jsx`: Form for querying `https://api.github.com/users/<username>`.
- `src/GitCard.jsx`: Profile card and card list components.
- `src/App.test.jsx`: Unit tests for rendering, form submission, and API error handling.
