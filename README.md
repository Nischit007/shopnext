This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## shadcn/ui

This project uses shadcn/ui with the Radix Nova preset. To initialize it in a new project:

```bash
npx shadcn@4.24.1 init -t next -b radix -p nova -y --no-monorepo --no-rtl
```

Use double-dash options (`--no-monorepo`, `--no-rtl`), not slash-prefixed arguments such as `/-no-monorepo`. The CLI interprets slash-prefixed values as component or registry item names, which can produce a registry URL ending in `//-no-monorepo.json` or `//-no-rtl.json`.

If `components.json` already exists, add `--force --no-reinstall` to the command to overwrite the configuration without reinstalling existing UI components. That recovery command was used to complete this project's setup.

References: [shadcn CLI](https://ui.shadcn.com/docs/cli) and [Next.js installation](https://ui.shadcn.com/docs/installation/next).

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
