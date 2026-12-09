This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Lab 1: Projects

- **Why do we await `params` in Next.js 16?** Route params are asynchronous in Next.js 16, so awaiting them gives the page the slug before it uses it.
- **When do `loading.tsx` and `error.tsx` show?** `loading.tsx` is shown while a route is waiting to render; `error.tsx` is shown if that route throws an error.
- **Why must `error.tsx` start with `"use client"`?** Error boundaries need client-side behavior so their retry button can respond to clicks.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


# Lab 3 – Searchable Projects Page

## Questions and Answers

### 1. Which of your files are Client Components, and why?

My `project-search.tsx` and `favorite-button.tsx` are Client Components because they use `useState` to handle user interactions. The search component filters projects while the favorite button changes its text when clicked.

### 2. Why is your `/projects` page not a Client Component?

My `/projects` page is a Server Component because it gets and displays the project data on the server. It does not need `"use client"` because it does not handle interactive features directly.

### 3. How does the list get from the server page to the search box?

The server page gets the project data and passes it to the search component through props. The search component receives the list and filters the projects based on what the user types.
