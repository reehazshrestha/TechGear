# TechGear Pro

A modern e-commerce web application for PC components and accessories.

## Technology Stack

- **Next.js 16** - React framework with App Router
- **TypeScript 5** - Type-safe JavaScript
- **Tailwind CSS 4** - Utility-first CSS framework
- **shadcn/ui** - Accessible UI components built on Radix UI
- **Framer Motion** - Animations and transitions
- **Prisma** - TypeScript ORM with SQLite
- **Zustand** - State management
- **TanStack Query** - Data fetching and caching

## Quick Start

```bash
# Install dependencies
npm install

# Set up environment
echo 'DATABASE_URL="file:./db/custom.db"' > .env

# Push database schema and seed data
npx prisma db push
node --experimental-strip-types prisma/seed.ts

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── page.tsx         # Home (Hero, Categories, Featured, Products)
│   ├── support/         # Support page (Contact, FAQs, Shipping, etc.)
│   └── about/           # About page (Company, Careers, Blog, Press)
├── components/          # React components
│   └── ui/              # shadcn/ui components
├── store/               # Zustand stores
└── lib/                 # Utilities and DB client
```

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run lint` | Lint code |
| `npm run db:push` | Push schema to database |
| `npm run db:reset` | Reset and reseed database |
