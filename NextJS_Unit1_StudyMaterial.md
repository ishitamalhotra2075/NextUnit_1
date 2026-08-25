# ⚛️ Next.js Course
## Unit I — Fundamentals of Next.js & Routing/Navigation
### 4 Lectures × 50 minutes | B.Tech 3rd Year

---

> **Unit Roadmap**

```mermaid
flowchart LR
    L1["🚀 Lecture 1
    Intro, Features,
    Project Structure"] --> L2["🗂️ Lecture 2
    App Router,
    Dev Workflow"]
    L2 --> L3["🛣️ Lecture 3
    File-based, Dynamic
    & Nested Routes"]
    L3 --> L4["🎨 Lecture 4
    Layouts, Navigation,
    Error/Loading UI"]
```

---

# 🚀 LECTURE 1: Introduction to Next.js, Features & Project Structure

## 🎯 What You Will Know By the End
- What Next.js is and why it exists on top of React
- The headline features that make it different from plain React
- How a freshly created Next.js project is organized

## 1.1 What is Next.js? 🤔

**Next.js** is a **React framework** — React gives you components, Next.js gives you everything around them: routing, rendering strategies, bundling, and optimization, out of the box.

```mermaid
flowchart TD
    React["⚛️ React
    (UI library only)"] --> Gap["❓ You must add:
    routing, build tooling,
    SSR, image optimization..."]
    Next["▲ Next.js
    (React + batteries)"] --> Solved["✅ Routing, SSR/SSG,
    optimization — built in"]
```

| Plain React | Next.js |
|---|---|
| You pick a router (e.g., react-router) | File-based routing is built in |
| Client-side rendering by default | Server-side rendering, static generation, and client rendering — your choice |
| You configure Webpack/Vite yourself | Zero-config build system |
| No built-in image/font optimization | `next/image`, `next/font` included |

## 1.2 Key Features of Next.js ✨

```mermaid
mindmap
  root((Next.js Features))
    Rendering
      Server-Side Rendering SSR
      Static Site Generation SSG
      Client-Side Rendering CSR
    Routing
      File-based Routing
      App Router
    Performance
      Automatic Code Splitting
      Image Optimization
      Font Optimization
    Developer Experience
      Fast Refresh
      TypeScript support
      Built-in CSS support
```

| Feature | 🌟 Why It Matters |
|---|---|
| 🖥️ **SSR/SSG** | Pages can render on the server → faster first paint, better SEO |
| 📁 **File-based Routing** | Create a file, get a route — no router config |
| ✂️ **Code Splitting** | Only the JS needed for the current page is sent to the browser |
| 🖼️ **Image Optimization** | `next/image` auto-resizes & lazy-loads images |
| 🔥 **Fast Refresh** | See UI changes instantly while coding |

## 1.3 Setting Up Your First Project 🛠️

```bash
npx create-next-app@latest my-nextjs-app
cd my-nextjs-app
npm run dev
```
Visit `http://localhost:3000` 🎉

### Setup Prompts You'll See
```
✔ Would you like to use TypeScript?  … Yes
✔ Would you like to use ESLint?      … Yes
✔ Would you like to use App Router? (recommended) … Yes
```

## 1.4 Project Structure 📁

```mermaid
flowchart TD
    Root["my-nextjs-app/"] --> App["app/
    📄 pages & layouts (App Router)"]
    Root --> Public["public/
    🖼️ static assets (images, favicon)"]
    Root --> Node["node_modules/
    📦 installed packages"]
    Root --> Pkg["package.json
    📋 project metadata & scripts"]
    Root --> Next["next.config.js
    ⚙️ Next.js configuration"]

    App --> Layout["layout.js
    🖼️ root layout"]
    App --> Page["page.js
    🏠 home page ('/')"]
    App --> Globals["globals.css
    🎨 global styles"]
```

| File/Folder | Purpose |
|---|---|
| `app/page.js` | The UI for the `/` route |
| `app/layout.js` | Shared shell (wraps every page) |
| `public/` | Files served as-is (e.g., `/logo.png`) |
| `next.config.js` | Customize build/runtime behavior |
| `package.json` | Scripts (`dev`, `build`, `start`) & dependencies |

### 🧪 Minimal Example — `app/page.js`
```jsx
export default function Home() {
  return <h1>👋 Hello, Next.js!</h1>;
}
```

---

## ✅ CHECKPOINT — Lecture 1
- [ ] State one thing Next.js adds on top of plain React
- [ ] Name 3 built-in Next.js features
- [ ] Create a new project with `npx create-next-app@latest`
- [ ] Identify what `app/page.js` and `app/layout.js` each do

---

# 🗂️ LECTURE 2: The App Router & Development Workflow

## 🎯 What You Will Know By the End
- How the App Router (introduced in Next.js 13+) organizes an app
- The difference between Server and Client Components
- The typical day-to-day dev workflow (edit → save → auto-refresh → build)

## 2.1 What is the App Router? 🗺️

The **App Router** uses the `app/` directory, where **folders define routes** and special files define UI for each route segment.

```mermaid
flowchart LR
    Folder["📁 app/about/"] -->|"contains page.js"| Route["🔗 Route: /about"]
    Folder2["📁 app/"] -->|"contains page.js"| RootRoute["🔗 Route: /"]
```

### Special Files Inside `app/`
| File | Role |
|---|---|
| `page.js` | The unique UI for a route (makes the folder public) |
| `layout.js` | Shared UI wrapping child pages |
| `loading.js` | Loading UI shown while a page loads |
| `error.js` | Error UI shown when something breaks |
| `not-found.js` | Custom 404 UI |

## 2.2 Server Components vs Client Components ⚖️

**By default, every component in the App Router is a Server Component** — it renders on the server, sends only HTML to the browser, and keeps JS bundle size small.

```mermaid
flowchart TD
    Comp["Component in app/"] --> Server["🖥️ Server Component
    (default)
    - Runs on server
    - No 'use client' needed
    - Can't use useState/onClick"]
    Comp --> Client["💻 Client Component
    - Needs 'use client' at top
    - Can use hooks & browser events"]
```

### 🧪 Minimal Example — Server Component (default)
```jsx
// app/page.js — runs on the server, no directive needed
export default function Home() {
  return <h1>🖥️ Rendered on the Server</h1>;
}
```

### 🧪 Minimal Example — Client Component
```jsx
// app/Counter.js
'use client';   // 👈 required to use hooks / interactivity
import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      🔢 Clicked {count} times
    </button>
  );
}
```

> 💡 **Rule of Thumb:** Use Server Components by default. Add `'use client'` **only** when you need interactivity, state, or browser-only APIs.

## 2.3 The Development Workflow 🔄

```mermaid
sequenceDiagram
    participant Dev as Developer
    participant CLI as npm run dev
    participant Browser as Browser

    Dev->>CLI: npm run dev
    CLI->>Browser: Serves app at localhost:3000
    Dev->>Dev: Edits a component file
    Dev->>CLI: Saves file
    CLI-->>Browser: ⚡ Fast Refresh (instant update, no full reload)
```

### Everyday Commands
```bash
npm run dev     # 🔥 start local dev server with Fast Refresh
npm run build   # 📦 create an optimized production build
npm run start   # ▶️ run the production build locally
npm run lint    # 🔍 check code quality with ESLint
```

---

## ✅ CHECKPOINT — Lecture 2
- [ ] Explain what makes a folder in `app/` become a public route
- [ ] Name 2 special files (`layout.js`, `loading.js`, etc.) and their role
- [ ] Explain the difference between a Server and a Client Component
- [ ] Run `npm run dev` and edit a page to see Fast Refresh in action

---

# 🛣️ LECTURE 3: File-based Routing, Dynamic Routes & Nested Routes

## 🎯 What You Will Know By the End
- How folder structure directly maps to URL structure
- How to create routes with dynamic segments (e.g., `/blog/[id]`)
- How to nest routes to build multi-level page hierarchies

## 3.1 File-based Routing 📁➡️🔗

No router library, no config — **the folder structure *is* the routing table**.

```mermaid
flowchart TD
    A["app/page.js"] --> A1["/"]
    B["app/about/page.js"] --> B1["/about"]
    C["app/contact/page.js"] --> C1["/contact"]
```

### 🧪 Minimal Example
```
app/
├── page.js            → /
├── about/
│   └── page.js         → /about
└── contact/
    └── page.js         → /contact
```
```jsx
// app/about/page.js
export default function About() {
  return <h1>ℹ️ About Us</h1>;
}
```

## 3.2 Dynamic Routes 🎲

Wrap a folder name in **square brackets** `[param]` to capture a variable part of the URL.

```mermaid
flowchart LR
    URL["/blog/hello-world"] --> Match["app/blog/[slug]/page.js"]
    Match --> Params["params.slug = 'hello-world'"]
```

### 🧪 Minimal Example
```
app/
└── blog/
    └── [slug]/
        └── page.js     → /blog/:slug
```
```jsx
// app/blog/[slug]/page.js
export default function BlogPost({ params }) {
  return <h1>📝 Reading post: {params.slug}</h1>;
}
```
Visiting `/blog/nextjs-routing` renders: **"Reading post: nextjs-routing"**

## 3.3 Nested Routes 🪆

Folders inside folders create **nested URL segments** naturally.

```mermaid
flowchart TD
    App["app/"] --> Dash["dashboard/
    page.js → /dashboard"]
    Dash --> Settings["settings/
    page.js → /dashboard/settings"]
    Dash --> Profile["profile/
    page.js → /dashboard/profile"]
```

### 🧪 Minimal Example
```
app/
└── dashboard/
    ├── page.js              → /dashboard
    ├── settings/
    │   └── page.js           → /dashboard/settings
    └── profile/
        └── page.js           → /dashboard/profile
```
```jsx
// app/dashboard/settings/page.js
export default function Settings() {
  return <h1>⚙️ Dashboard Settings</h1>;
}
```

> 📌 **Note:** Only folders containing a `page.js` become **visitable** routes — a folder without one is just an organizational segment.

---

## ✅ CHECKPOINT — Lecture 3
- [ ] Create two static routes (e.g., `/about`, `/contact`) using folders
- [ ] Create a dynamic route `[id]` and read `params.id` in the component
- [ ] Build a 2-level nested route (e.g., `/dashboard/settings`)
- [ ] Explain why a folder without `page.js` is not a route

---

# 🎨 LECTURE 4: Layouts, Navigation, Error & Loading UI

## 🎯 What You Will Know By the End
- How `layout.js` shares UI (like navbars) across pages without re-rendering
- How to navigate between pages with `<Link>`
- How to show custom loading and error states per route

## 4.1 Layouts 🖼️

A `layout.js` wraps its child routes and **persists across navigation** (it doesn't re-mount when you switch pages inside it).

```mermaid
flowchart TD
    RootLayout["app/layout.js
    🧭 Navbar + Footer (always visible)"] --> Page1["app/page.js"]
    RootLayout --> Page2["app/about/page.js"]
    RootLayout --> Page3["app/contact/page.js"]
```

### 🧪 Minimal Example — `app/layout.js`
```jsx
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav>🧭 My Site Navbar</nav>
        {children}   {/* 👈 the current page renders here */}
        <footer>© 2026 INT Next.js Class</footer>
      </body>
    </html>
  );
}
```

## 4.2 Navigation with `<Link>` 🔗

Use Next.js's `<Link>` (not a plain `<a>`) for **client-side navigation** — no full page reload.

```mermaid
sequenceDiagram
    participant U as User
    participant L as "<Link href='/about'>"
    participant N as Next.js Router

    U->>L: Clicks link
    L->>N: Client-side navigation
    N-->>U: /about renders instantly (no full reload)
```

### 🧪 Minimal Example
```jsx
import Link from 'next/link';

export default function Home() {
  return (
    <nav>
      <Link href="/">🏠 Home</Link>
      <Link href="/about">ℹ️ About</Link>
      <Link href="/blog/hello-world">📝 Sample Post</Link>
    </nav>
  );
}
```

## 4.3 Loading UI ⏳

Add a `loading.js` file next to `page.js` — Next.js shows it **automatically** while the page's data is being fetched.

### 🧪 Minimal Example
```
app/
└── dashboard/
    ├── page.js
    └── loading.js
```
```jsx
// app/dashboard/loading.js
export default function Loading() {
  return <p>⏳ Loading dashboard...</p>;
}
```

## 4.4 Error UI 🚨

Add an `error.js` file to catch runtime errors in that route segment and show a friendly fallback instead of crashing the whole app.

```mermaid
flowchart LR
    Page["page.js throws an error"] --> Boundary["error.js
    catches it automatically"]
    Boundary --> UI["🚨 Friendly fallback UI
    + optional 'Retry' button"]
```

### 🧪 Minimal Example
```jsx
// app/dashboard/error.js
'use client';   // error.js must be a Client Component

export default function Error({ error, reset }) {
  return (
    <div>
      <p>🚨 Something went wrong: {error.message}</p>
      <button onClick={() => reset()}>🔄 Try Again</button>
    </div>
  );
}
```

---

## ✅ CHECKPOINT — Lecture 4
- [ ] Add a navbar/footer to `app/layout.js` shared across all pages
- [ ] Replace an `<a>` tag with `<Link>` for internal navigation
- [ ] Add a `loading.js` to a route and simulate a delay to see it trigger
- [ ] Add an `error.js` with a "Retry" button using `reset()`

---

# 🏁 Unit I Summary Map

```mermaid
mindmap
  root((Unit I: Next.js Fundamentals))
    Fundamentals
      What is Next.js
      Features
      Project Structure
      App Router
      Dev Workflow
    Routing
      File-based Routing
      Dynamic Routes
      Nested Routes
    UI Structure
      Layouts
      Navigation with Link
      Loading UI
      Error UI
```
