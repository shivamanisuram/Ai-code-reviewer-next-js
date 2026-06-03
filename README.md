# Ai Code Reviewer Next.js

A recruiter-ready AI code review dashboard built with Next.js, React, Tailwind CSS, Better Auth, and Prisma.

Live demo: [shivamanisuram.github.io/Ai-code-reviewer-next-js](https://shivamanisuram.github.io/Ai-code-reviewer-next-js/)

Repository: [github.com/shivamanisuram/Ai-code-reviewer-next-js](https://github.com/shivamanisuram/Ai-code-reviewer-next-js)

## Highlights

- Modern Next.js App Router project with TypeScript.
- Polished landing page for presenting the code reviewer concept.
- GitHub OAuth authentication wiring with Better Auth.
- Prisma schema and migration for users, sessions, accounts, and verification records.
- GitHub Pages workflow for a public static demo.
- shadcn-style UI component foundation for extending the application.

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Prisma 7
- Better Auth
- Bun lockfile for dependency reproducibility

## Getting Started

Install dependencies:

```bash
bun install
```

Create a local environment file:

```bash
cp .env.example .env.local
```

Run the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

```bash
DATABASE_URL="postgresql://user:password@host:5432/database"
BETTER_AUTH_SECRET="replace-with-a-secure-secret"
BETTER_AUTH_URL="http://localhost:3000"
GITHUB_CLIENT_ID="your-github-oauth-client-id"
GITHUB_CLIENT_SECRET="your-github-oauth-client-secret"
```

## Deployment

This repository includes a GitHub Pages workflow at `.github/workflows/deploy.yml`. After pushing to `main`, GitHub Actions builds a static export and publishes it to GitHub Pages.

GitHub Pages hosts the static showcase page. The Better Auth API route and Prisma server modules remain in the repository for local development or server-capable deployments such as Vercel.

The public URL is:

```text
https://shivamanisuram.github.io/Ai-code-reviewer-next-js/
```

If Pages is not already enabled, open the repository on GitHub, go to **Settings > Pages**, and choose **GitHub Actions** as the source.
