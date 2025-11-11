# GEMINI.md

## Project Overview

This is a full-stack e-commerce web application for a gothic-style clothing store called "Black Legacy". It features a sleek, modern, and dark-themed user interface for customers and a comprehensive dashboard for administrators.

**Key Technologies:**

*   **Frontend:** [Next.js](https://nextjs.org/) (with Turbopack), [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS](https://tailwindcss.com/), and [Shadcn/UI](https://ui.shadcn.com/)
*   **Backend:** [Supabase](https://supabase.com/) (PostgreSQL, Auth, Storage)
*   **Deployment:** Vercel / Supabase Hosting

**Architecture:**

The application is a monolithic Next.js application. The frontend is built with React components and styled with Tailwind CSS. The backend is implemented using Next.js API routes that interact with a Supabase database. User authentication is handled by Supabase Auth.

## Building and Running

**1. Install Dependencies:**

```bash
npm install
```

**2. Run the Development Server:**

```bash
npm run dev
```

This will start the development server with Turbopack at `http://localhost:3000`.

**3. Build for Production:**

```bash
npm run build
```

This will create an optimized production build of the application.

**4. Run in Production Mode:**

```bash
npm run start
```

This will start the application in production mode.

**5. Lint the Code:**

```bash
npm run lint
```

This will run ESLint to check for any code quality issues.

## Development Conventions

*   **Styling:** The project uses Tailwind CSS for styling, with a custom theme defined in `tailwind.config.ts`. It also utilizes [Shadcn/UI](https://ui.shadcn.com/) for UI components.
*   **Database:** The database schema is defined in `supabase/schema.sql`. Any changes to the database schema should be reflected in this file.
*   **API:** The backend API is built with Next.js API routes located in the `app/api` directory.
*   **Supabase:** The Supabase client is initialized in `lib/supabase/client.ts` for the browser and `lib/supabase/server.ts` for the server.
*   **Authentication:** User authentication is handled by Supabase Auth. The application has separate layouts for authenticated and unauthenticated users.
*   **File Structure:** The project follows the standard Next.js `app` directory structure. Reusable components are located in the `components` directory.
