# 🔋 DeJoule — Assignment Project

This project is a high-fidelity implementation of the **DeJoule Building Management System (BMS)** marketing landing page integrated with a robust, production-ready **Admin Portal**. It is built on **Next.js 16 (App Router)**, styled with **Tailwind CSS v4.0**, and animated using advanced **GSAP (GreenSock Animation Platform)** scroll-controlled timelines. The system is backed by a **Supabase PostgreSQL** database managed via **Prisma ORM** with built-in validation by **Zod** and interactive local file upload processing.

---

## 🗺️ Architectural Overview

The application is structured as a full-stack Next.js web application utilizing the latest React Server Components (RSC) and server action patterns. Below is an overview of the structural design:

```
blacksof-assignment/
├── app/                        # Next.js App Router root
│   ├── admin/                  # Admin Management Portal (Client Component dashboard)
│   │   └── page.tsx            # Real-time card editor & live landing page preview
│   ├── api/                    # Serverless API Endpoints (Zod validated, Prisma integrated)
│   │   ├── cards/              # GET (all cards) & PUT (update card details)
│   │   │   └── reset/          # POST (drops table and re-seeds default parameters)
│   │   ├── contact/            # POST (receives and records marketing contact submissions)
│   │   └── upload/             # POST (processes and validates local media file uploads)
│   ├── globals.css             # Tailwind CSS v4.0 design tokens & layer definitions
│   ├── layout.tsx              # Root HTML wrapper and font loading
│   └── page.tsx                # Marketing Landing Page (assembled modular sections)
├── components/                 # Modular UI layout sections
│   ├── Header.tsx              # Adaptive glassmorphism navigation header
│   ├── Hero.tsx                # Dynamic scrolling Phone & Smart Alerts interface
│   ├── IntelligenceSection.tsx # GSAP Stacking parallax feature cards section
│   ├── ConnectSection.tsx      # Contact form module with API recording
│   └── Footer.tsx              # Responsive navigation links & portal shortcut
├── lib/                        # Infrastructure and utility layers
│   ├── generated/prisma/       # Automatically compiled Prisma client client code
│   └── prisma.ts               # Custom Prisma client connection pooling manager
├── prisma/                     # Database schema definitions
│   ├── schema.prisma           # Contact & Card model schema specifications
│   └── seed.ts                 # Database seeding script for feature deck
├── public/                     # Static assets (images, vectors, mockups)
├── package.json                # Project dependencies, scripts, and ORM config
└── tsconfig.json               # TypeScript compiler config
```

### Key Architectural Layers

1. **Frontend View Layer (`app/page.tsx` & `components/*`)**: Assembled with high-performance Next.js layout blocks. Utilizes Client Components exclusively for portions requiring interactive state or scroll timelines, keeping structural wrappers as Server Components.
2. **Management Dashboard Layer (`app/admin/page.tsx`)**: An interactive command center that displays cards dynamically, enables real-time edits, color changes, and bullet-point configuration, and displays a live pixel-perfect layout mockup before saving updates.
3. **Database & Connection Pooling (`lib/prisma.ts`)**: Built with a custom pooled connection layer utilizing `@prisma/adapter-pg` over Supabase PGBouncer connection pooling. Integrates graceful schema fallbacks to prevent site crashes during build processes or if connection credentials are unset.
4. **Data Verification Layer (`app/api/*`)**: Incorporates Zod schema validation directly on HTTP handlers (e.g., color hex verification, string limits) to maintain high data integrity.

---

## 🛠️ Project Setup Instructions

Follow these instructions to configure, run, and compile the project locally.

### 📋 Prerequisites

- **Node.js**: `v20` or higher
- **Package Manager**: `pnpm` (configured workspace)

### 1. Install Dependencies

Run the command below in the project root to install the workspace modules:

```bash
pnpm install
```

### 2. Set Up Environment Variables

Create a `.env` file in the root directory and specify your PostgreSQL credentials:

```ini
# Connect to Supabase via PGBouncer connection pooling
DATABASE_URL="postgresql://<username>:<password>@<host>:6543/postgres?pgbouncer=true"

# Direct connection to the database (Required for Prisma migrations)
DIRECT_URL="postgresql://<username>:<password>@<host>:5432/postgres"
```

### 3. Generate Prisma Client

Generate the type-safe client matching the direct PostgreSQL schema definitions:

```bash
pnpm postinstall
```

_(This triggers `prisma generate` which outputs custom types to `lib/generated/prisma`)_

### 4. Push Database Schema

Push the database schema directly to your PostgreSQL instance:

```bash
pnpm db:push
```

### 5. Seed the Database

Populate the database tables with the default DeJoule features, descriptions, and styling:

```bash
npx prisma db seed
```

### 6. Start the Development Server

Launch the local development environment:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the live website, or visit [http://localhost:3000/admin](http://localhost:3000/admin) to manage card content.

### 7. Compile for Production

To validate typescript rules, compile code, and export the production build:

```bash
pnpm build
```

---

## 📱 Responsive Approach

Designing a premium interface that feels natural on both wide screens and mobile viewports requires a hybrid CSS and Javascript responsive architecture:

1. **Tailwind CSS v4 Fluid Grids**: Utilizing percentage widths, CSS custom properties, and flex layouts (e.g., `flex-col md:flex-row`). Standard column structures expand seamlessly into multi-column layouts on larger displays.
2. **Adaptive Breakpoints & Containers**: Defined custom breakpoint variables and custom `container-custom` utility in `app/globals.css` ensuring fluid margins (`px-4 sm:px-6 lg:px-8`) that prevent layout overflows.
3. **GSAP Responsive Timelines (`matchMedia`)**:
   In `components/Hero.tsx`, scroll pinning and coordinate translations are calculated responsively:

   ```typescript
   const mm = gsap.matchMedia(sectionRef);
   mm.add({
     isDesktop: "(min-width: 768px)",
     isMobile: "(max-width: 767px)",
   }, (context) => {
     const { isDesktop } = context.conditions;

     // Scrub timeline configurations
     const scrollTl = gsap.timeline({ ... });

     // Glide the phone out of center ONLY on desktop viewports
     // preventing it from clipping off-screen on narrow mobile widths
     scrollTl.to(imageRef.current, {
       xPercent: isDesktop ? 50 : 0,
       x: isDesktop ? "10vw" : 0,
       y: isDesktop ? -100 : 0,
       duration: 1.5
     });
   });
   ```

4. **Adaptive Asset Delivery**: Mockup items that occupy screen real estate (like custom card illustrations) are dynamically hidden (`hidden md:block`) on mobile viewport ratios to maintain text readability and prioritize user focus on core marketing points.

---

## 🎬 Animation Approach and Libraries

To reflect the high-end technology behind a smart building management system, we implemented dynamic micro-interactions and scroll sequences:

### Animation Framework

- **GSAP (GreenSock Animation Platform) v3.15.0**: Leveraged for standard animations and multi-stage scrolling pins.
- **ScrollTrigger**: Handles pinning page layouts, connecting animation timelines to scroll velocity, and triggering enter/leave states.
- **`@gsap/react` v2.1.2**: Provides the `useGSAP` hook for safe react scoping, immediate rendering setup, and automatic memory cleanup during page changes.

### Core Timelines & Sequences

1. **Interactive Hero Progression (`components/Hero.tsx`)**:
   - **Entrance Phase**: Fades in marketing headers from a downward translation (`y: 50`) while executing a 3D float-in rotation (`rotateX: 40`) for the centerpiece mobile phone mockup.
   - **Visual Transition**: Detects the entry scroll trigger and switches mockup images smoothly (from standard home dashboard to the interactive alerts dashboard) with non-scrubbed timing for optimal fluid visuals.
   - **Smart Alert Tooltips**: Fades in three specific real-time alerts sequentially with smooth 2D transformations (`x` and `y` offsets) to showcase app capabilities.
   - **Unified Horizontal Glide**: Pins the section, fades out the hero header, moves the phone horizontally to the right on desktop, fades in the Alert Features, and displays three descriptive items sequentially as the user continues to scroll.
2. **Stacking Deck Parallax (`components/IntelligenceSection.tsx`)**:
   - Pins the entire intelligence section container (`pin: true`, `scrub: 1`).
   - Cards are placed in an absolute stack with progressive `z-index` and minor vertical layout offsets (`top: index * 10`).
   - As scroll continues, cards slide up sequentially from `yPercent: 100` to `yPercent: 0` to overlap preceding elements, mimicking a deck of cards stacking together.

---

## 🚀 Performance Optimization Methods

High-fidelity animations and database integration require robust optimizations to prevent scroll jank and keep page load times lightning-fast:

- **Next.js Native Image Delivery (`next/image`)**: Leveraged for responsive sizes, layout shift prevention, lazy loading, and modern WebP image conversion.
- **Advanced Connection Handling**: Standard database clients create new connection handshakes on every serverless API request, leading to connection depletion. DeJoule stores the connection pool in a `globalThis` cache during local development:
  ```typescript
  const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined;
  };
  export const prisma = globalForPrisma.prisma ?? getPrismaClient();
  ```
- **Build-Safe DB Client Generation**: If build actions compile without database credentials (e.g. CI/CD runners), `lib/prisma.ts` catches undefined connection urls, logs a console warning, and returns a placeholder rather than breaking the Next.js compile stage.
- **Local Pristine Fallbacks**: API routes incorporate catch fallbacks. If the Postgres client encounters a network failure, the application dynamically serves a local copy of default features, ensuring uninterrupted website uptime.
- **GPU Accelerated Transitions**: Animations utilize transform shortcuts (`yPercent`, `scale`, `opacity`) compiled by GSAP to leverage GPU composite layers, preventing heavy browser reflows.
- **Automatic ScrollTrigger Reversion**: `@gsap/react` handles teardowns. When component routes unmount, listeners are deleted from the window instance to prevent performance-degrading memory leaks.

---

## ♿ Accessibility Considerations (A11y)

A beautiful interface must be an inclusive one. The site was built to exceed basic color-contrast parameters and maintain proper landmark hierarchies:

- **Semantic HTML5 Markup**: Content is organized using semantic wrappers (`<header>`, `<main>`, `<section>`, `<footer>`, `<article>`).
- **Logical Heading Structure**: Incorporates a single `<h1>` on the landing page, with downstream sub-elements using `<h2 >`, `<h3>`, and `<h4>` levels sequentially in the DOM order.
- **Visual Focus Indicators**: Focusable controls are customized with high-visibility rings (e.g. `focus:ring-2 focus:ring-primary focus:ring-offset-2`).
- **Interactive Keyboard Controls**: Stacking card bullet features are focusable (`tabIndex={0}`) and adapt their borders (`focus-within:border-primary`) for keyboard-only users.
- **Aria Context Declarations**:
  - Interactive lists utilize descriptive aria labels (`aria-label="Feature details"`).
  - Stacking cards are structured with `role="article"` and explicitly bound to their dynamic titles via `aria-labelledby={\`card-title-\${card.id}\`}`.
  - Image assets include descriptive alt tags for screen readers.

---

## 💡 Assumptions and Decisions Taken

1. **Tailwind CSS v4.0 Adoption**: Chose Tailwind CSS v4.0 for its high-performance CSS-based theme injection (`@theme inline`) and fast build times, removing the need for a separate Javascript config file.
2. **Graceful Connection Architecture**: Decided to build connection fail-safes so database connectivity is treated as an enhancement. The landing page remains functional even if database endpoints are offline or unconfigured.
3. **Local Server Image Storage**: For image uploads in `/api/upload`, we chose to save files locally to `public/images` to facilitate immediate local validation and speed up development, removing the need for external cloud storage dependencies in this assignment.
4. **Zod Validation at Endpoint Boundary**: Used Zod schemas inside `/api/cards` PUT handlers, acting as a gatekeeper to validate inputs (e.g. confirming strict hex color formatting) before database upserts.

---

## 🧗 Challenges Faced & Solutions

- **React 19 Concurrent Mode and GSAP Syncing**: React 19's strict render lifecycle can trigger double-initialization of animations in development mode.
  _Solution_: Utilized the `@gsap/react` hook with `gsap.context()` for scoped cleanup and explicit cleanup triggers to prevent double-rendering bugs.
- **Mobile Scroll Pin Overlaps**: Mobile devices with low height viewports can experience overlapping text when scroll-trigger pins are active.
  _Solution_: Configured `gsap.matchMedia` to restrict complex horizontal translations on smaller screens, keeping simple linear layouts for mobile.
- **Prisma Connection Overhead**: Serverless hot-reloads create multiple Prisma Client instantiations, leading to PostgreSQL connection limit exhaustion.
  _Solution_: Implemented a singleton client pattern inside global scope, reusing the connection instance across hot-reloads.

---

## 🔮 Suggestions for Future Improvements

1. **Secure Admin Authentication**: Implement OAuth authentication (e.g. Next-Auth or Supabase Auth) on `/admin` routes to restrict card modification to verified administrators.
2. **Cloud Media Storage**: Refactor `/api/upload` to store files on a cloud service (e.g. Supabase Storage, AWS S3, or Cloudinary) to support horizontal scaling in serverless environments where local filesystems are ephemeral.
3. **Contact Submission Dashboard**: Add an admin tab to view, filter, and export the submitted inquiries from the `Contact` database table.
4. **Localization (i18n)**: Implement localization frameworks to translate feature cards and text descriptions, accommodating globally distributed facility management teams.
5. **Real-time Telemetry Previews**: Integrate interactive graphs (e.g. Recharts) inside the admin page preview card to display mock real-time energy savings.
