# Psychotropic Consent Management System

A web application designed to help healthcare staff manage and track psychotropic medication consent records, physician (MD) and resident representative (RR) signature statuses, and document upload statuses.

## Tech Stack

- Pug — HTML templates and reusable layouts
- CSS — Styling and responsive design
- TypeScript — Application logic
- Node.js and Express — Backend and routing
- tsx — TypeScript development runner
- Oxlint — Code linting

## Planned Features

- User login and sign-up
- Dashboard for consent status summaries
- Add, view, and edit consent records
- Search and filter consent records
- Track MD and RR signatures and upload statuses
- Responsive desktop and mobile layouts

## Getting Started

Requires Node.js (LTS) and npm.

1. Open the project directory in your terminal.
2. Install dependencies:

   ```bash
   npm ci
   ```

   If no `package-lock.json` exists, use `npm install` instead.
3. Start the development server:

   ```bash
   npm run dev
   ```
4. Open http://localhost:3000.

## Project Structure

```text
src/           # Backend TypeScript and routes
views/         # Pug pages, layouts, and components
public/        # CSS, JavaScript, images, and icons
package.json   # Dependencies and scripts
tsconfig.json  # TypeScript configuration
```

## Available Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Compile TypeScript |
| `npm start` | Run the compiled server |
| `npm run lint` | Run Oxlint |
| `npm run typecheck` | Check TypeScript types |


