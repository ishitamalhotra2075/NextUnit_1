# ⚛️ Next.js Course
## Unit II — Rendering Strategies & Data Fetching
### 4 Lectures × 50 minutes | B.Tech 3rd Year

---

> **Unit Roadmap**

```mermaid
flowchart LR
    L1["🖥️ Lecture 1
    SSR & SSG"] --> L2["🔁 Lecture 2
    ISR, CSR &
    Strategy Selection"]
    L2 --> L3["🧩 Lecture 3
    Server/Client Components,
    Fetch API,
    Server-side Fetching"]
    L3 --> L4["🔄 Lecture 4
    Client-side Fetching,
    Caching & Revalidation"]
```

---

# 🖥️ LECTURE 1: Server-Side Rendering (SSR) & Static Site Generation (SSG)

## 🎯 What You Will Know By the End
- Where in the "render lifecycle" a page's HTML actually gets built
- How SSR generates a page fresh on every request
- How SSG generates a page once, at build time

## 1.1 Why Rendering Strategy Even Matters 🤔

Every page needs to answer: **"When and where does React turn into HTML?"**

```mermaid
flowchart LR
    A["🧑‍💻 Write Component"] --> B{"When does it
    become HTML?"}
    B -->|"At build time"| SSG["📦 SSG"]
    B -->|"On every request"| SSR["🖥️ SSR"]
    B -->|"In the browser"| CSR["💻 CSR"]
```

| Strategy | HTML Built... | Best For |
|---|---|---|
| **SSG** | Once, at `next build` | Blogs, docs, marketing pages |
| **SSR** | On every request, on the server | Dashboards, personalized pages |
| **CSR** | In the browser, after JS loads | Highly interactive widgets |

## 1.2 Server-Side Rendering (SSR) 🖥️

With SSR, the **server builds the HTML fresh for every single request** — great when data changes often or depends on the specific user.

```mermaid
sequenceDiagram
    participant U as User
    participant S as Next.js Server
    participant DB as Database/API

    U->>S: Request /dashboard
    S->>DB: Fetch latest data
    DB-->>S: Fresh data
    S->>S: Render HTML with this data
    S-->>U: Fully-formed HTML page
```

### 🧪 Minimal Example — SSR in the App Router
In the App Router, a Server Component becomes SSR automatically when it fetches **dynamic, uncached** data:

```jsx
// app/dashboard/page.js
async function getStats() {
  const res = await fetch('https://api.example.com/stats', {
    cache: 'no-store'   // 👈 forces fresh fetch on every request = SSR
  });
  return res.json();
}

export default async function Dashboard() {
  const stats = await getStats();
  return <h1>📊 Live Users: {stats.liveUsers}</h1>;
}
```

> 💡 **Key phrase for students:** `cache: 'no-store'` = "never cache, always ask the server again" → this is what makes it SSR.

## 1.3 Static Site Generation (SSG) 📦

With SSG, the HTML is generated **once, at build time**, then served instantly to everyone from a CDN — no server work per request.

```mermaid
sequenceDiagram
    participant Dev as Developer
    participant Build as next build
    participant CDN as CDN / Server
    participant U as User

    Dev->>Build: npm run build
    Build->>Build: Pre-renders HTML pages
    Build-->>CDN: Deploys static HTML
    U->>CDN: Request /about
    CDN-->>U: ⚡ Instant static HTML (no re-render)
```

### 🧪 Minimal Example — SSG in the App Router
Default `fetch()` behaviour in the App Router **is** SSG — data is cached at build time unless told otherwise:

```jsx
// app/about/page.js
async function getCompanyInfo() {
  const res = await fetch('https://api.example.com/about');  // cached by default
  return res.json();
}

export default async function About() {
  const info = await getCompanyInfo();
  return <h1>🏢 {info.companyName}</h1>;
}
```

| | SSR | SSG |
|---|---|---|
| ⏱️ When rendered | Every request | Once, at build |
| 🚀 Speed to user | Depends on server + DB | Instant (pre-built) |
| 🔄 Freshness | Always fresh | Fixed until next build |
| `fetch()` option | `cache: 'no-store'` | default (`force-cache`) |

---

## ✅ CHECKPOINT — Lecture 1
- [ ] Explain in one sentence when HTML is built for SSR vs SSG
- [ ] Write a fetch call that forces SSR using `cache: 'no-store'`
- [ ] Write a fetch call that uses SSG (default caching)
- [ ] Match SSR/SSG to an appropriate real-world page type

---

# 🔁 LECTURE 2: Incremental Static Regeneration (ISR), Client-Side Rendering & Strategy Selection

## 🎯 What You Will Know By the End
- How ISR gives you "static speed with periodic freshness"
- How Client-Side Rendering (CSR) works and when it's appropriate
- A decision framework for picking the right strategy per page

## 2.1 The Problem ISR Solves 🤷

SSG is fast but **stale** until the next full rebuild. Rebuilding the *entire* site for one product price change is wasteful.

```mermaid
flowchart LR
    Problem["😩 SSG: fast but goes
    stale until rebuild"] --> ISR["✅ ISR: fast AND
    auto-refreshes in background"]
```

## 2.2 Incremental Static Regeneration (ISR) 🔁

ISR serves the **cached static page instantly**, then regenerates it in the background after a set time — the *next* visitor gets the fresh version.

```mermaid
sequenceDiagram
    participant U1 as User 1 (t=0s)
    participant Cache as Static Cache
    participant S as Server
    participant U2 as User 2 (t=65s)

    U1->>Cache: Request page
    Cache-->>U1: ⚡ Instant (cached HTML)
    Note over Cache,S: revalidate: 60 → after 60s,<br/>next request triggers regeneration
    U2->>Cache: Request page (t=65s, stale!)
    Cache-->>U2: ⚡ Instant (old HTML, served anyway)
    Cache->>S: Regenerate in background
    S-->>Cache: New HTML cached for future visitors
```

### 🧪 Minimal Example
```jsx
// app/products/[id]/page.js
async function getProduct(id) {
  const res = await fetch(`https://api.example.com/products/${id}`, {
    next: { revalidate: 60 }   // 👈 regenerate at most once every 60 seconds
  });
  return res.json();
}

export default async function Product({ params }) {
  const product = await getProduct(params.id);
  return <h1>🛒 {product.name} — ₹{product.price}</h1>;
}
```

> 📌 **Analogy for class:** ISR is like a newspaper stand that keeps selling yesterday's paper until the new print run arrives — nobody waits, but everyone eventually gets fresh news.

## 2.3 Client-Side Rendering (CSR) 💻

With CSR, the server sends a **near-empty HTML shell**; the browser's JavaScript fetches data and renders content *after* the page loads.

```mermaid
sequenceDiagram
    participant U as User
    participant S as Server
    participant B as Browser (JS)
    participant API as API

    U->>S: Request page
    S-->>U: Minimal HTML + JS bundle
    B->>B: JS runs, mounts React
    B->>API: fetch data (useEffect)
    API-->>B: JSON data
    B-->>U: UI updates with data
```

### 🧪 Minimal Example
```jsx
// app/profile/ProfileWidget.js
'use client';
import { useState, useEffect } from 'react';

export default function ProfileWidget() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch('/api/user')
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, []);

  if (!user) return <p>⏳ Loading profile...</p>;
  return <h2>👤 Welcome, {user.name}!</h2>;
}
```

## 2.4 Rendering Strategy Selection 🧭

```mermaid
flowchart TD
    Start["New Page?"] --> Q1{"Does content change
    per-user or in real-time?"}
    Q1 -->|Yes| SSR["🖥️ Use SSR"]
    Q1 -->|No| Q2{"Does content change
    occasionally?"}
    Q2 -->|"Yes, periodically"| ISR["🔁 Use ISR"]
    Q2 -->|"Rarely/never"| SSG["📦 Use SSG"]
    Q1 -->|"Only after user interaction
    (e.g., dashboard widgets)"| CSR["💻 Use CSR"]
```

| Page Example | Best Strategy | Why |
|---|---|---|
| Blog post | SSG | Content rarely changes |
| Product listing (price updates hourly) | ISR | Balance speed + freshness |
| User's private dashboard | SSR | Must be fresh & personalized |
| Live chat widget | CSR | Purely interactive, client-only |

---

## ✅ CHECKPOINT — Lecture 2
- [ ] Explain ISR using the "newspaper stand" (or your own) analogy
- [ ] Add `next: { revalidate: 60 }` to a fetch call
- [ ] Build a Client Component that fetches data inside `useEffect`
- [ ] Given 3 example pages, correctly pick SSR/SSG/ISR/CSR for each

---

# 🧩 LECTURE 3: Server Components, Client Components & the Fetch API

## 🎯 What You Will Know By the End
- A deeper, practical look at Server vs Client Components for data fetching
- How the native `fetch()` API works inside Next.js
- How to fetch data directly inside a Server Component (server-side fetching)

## 3.1 Recap + Deep Dive: Server vs Client Components 🧩

```mermaid
flowchart LR
    SC["🖥️ Server Component
    - async/await directly in component
    - Can access DB/secrets safely
    - Zero JS shipped to browser"]
    CC["💻 Client Component
    - 'use client' directive
    - useState/useEffect for fetching
    - Runs in the browser"]
```

| | Server Component | Client Component |
|---|---|---|
| Fetching style | `await fetch()` directly in the function | `useEffect` + `fetch` |
| Can use hooks (`useState`)? | ❌ No | ✅ Yes |
| Access secrets/DB directly? | ✅ Yes (safe, never sent to browser) | ❌ No (would expose secrets) |
| Adds to JS bundle size? | ❌ No | ✅ Yes |

> 💡 **Golden Rule:** Fetch data as close to the server as possible. Only drop to a Client Component when you need interactivity (clicks, state, effects).

## 3.2 The Fetch API in Next.js 🌐

Next.js **extends** the native browser/Node `fetch()` with extra caching controls (`cache`, `next.revalidate`) — same familiar API, superpowers added.

```mermaid
flowchart TD
    Fetch["fetch(url, options)"] --> Opt1["cache: 'force-cache' → SSG (default)"]
    Fetch --> Opt2["cache: 'no-store' → SSR"]
    Fetch --> Opt3["next: { revalidate: N } → ISR"]
```

### 🧪 Minimal Example — Basic Fetch Syntax
```javascript
const res = await fetch('https://api.example.com/courses');
const data = await res.json();
console.log(data);
```

## 3.3 Server-Side Data Fetching (in Server Components) 🖥️

Server Components can be `async` functions directly — no `useEffect`, no loading state juggling.

### 🧪 Minimal Working Example
```jsx
// app/courses/page.js
async function getCourses() {
  const res = await fetch('https://api.example.com/courses');
  if (!res.ok) throw new Error('Failed to fetch courses');
  return res.json();
}

export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <ul>
      {courses.map((c) => (
        <li key={c.id}>📘 {c.title}</li>
      ))}
    </ul>
  );
}
```

**What's happening:**
```mermaid
sequenceDiagram
    participant N as Next.js Server
    participant API as External API
    participant B as Browser

    N->>API: fetch('/courses') during render
    API-->>N: JSON course list
    N->>N: Renders <ul> with data as HTML
    N-->>B: Sends finished HTML (no client fetch needed!)
```

> 📌 **No loading spinner needed here** — the HTML the browser receives *already contains* the data.

---

## ✅ CHECKPOINT — Lecture 3
- [ ] State the golden rule for choosing Server vs Client Component
- [ ] Write a basic `fetch()` call and parse the JSON response
- [ ] Fetch data directly inside an `async` Server Component
- [ ] Explain why Server Component fetching needs no `useEffect`

---

# 🔄 LECTURE 4: Client-Side Fetching, Caching & Revalidation

## 🎯 What You Will Know By the End
- When and how to fetch data from the client (and why)
- How Next.js caches fetch responses automatically
- How to manually revalidate (refresh) cached data

## 4.1 Client-Side Fetching — When You Actually Need It 💻

Use client-side fetching for data that depends on **user interaction happening after page load** (search-as-you-type, live polling, form submission results).

### 🧪 Minimal Example
```jsx
// app/search/SearchBox.js
'use client';
import { useState } from 'react';

export default function SearchBox() {
  const [results, setResults] = useState([]);
  const [query, setQuery] = useState('');

  async function handleSearch(e) {
    e.preventDefault();
    const res = await fetch(`/api/search?q=${query}`);
    const data = await res.json();
    setResults(data);
  }

  return (
    <form onSubmit={handleSearch}>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <button type="submit">🔍 Search</button>
      <ul>{results.map((r) => <li key={r.id}>{r.title}</li>)}</ul>
    </form>
  );
}
```

## 4.2 Caching in Next.js 🗄️

Next.js caches `fetch()` results at multiple layers so repeated requests don't hit your API/DB unnecessarily.

```mermaid
flowchart TD
    Req["Page Request"] --> Cache{"Data in
    cache & still fresh?"}
    Cache -->|Yes| Fast["⚡ Serve cached HTML/data
    (no network call)"]
    Cache -->|No / expired| Fetch["🌐 Fetch fresh data"]
    Fetch --> Store["💾 Store in cache"]
    Store --> Fast
```

| `fetch()` option | Cache Behaviour |
|---|---|
| *(default)* | Cached indefinitely (SSG-like) |
| `{ cache: 'no-store' }` | Never cached (SSR-like) |
| `{ next: { revalidate: 60 } }` | Cached, auto-refreshed every 60s (ISR-like) |

## 4.3 Revalidation — Refreshing Cached Data 🔄

Two ways to say "this cached data is now stale, refresh it":

```mermaid
flowchart LR
    Rev["Revalidation"] --> Time["⏱️ Time-based
    next: { revalidate: N }"]
    Rev --> OnDemand["🎯 On-demand
    revalidatePath() / revalidateTag()"]
```

### a) Time-Based (automatic)
```javascript
fetch('https://api.example.com/news', {
  next: { revalidate: 30 }   // refresh at most every 30 seconds
});
```

### b) On-Demand (triggered manually, e.g., after an admin edits content)
```javascript
// app/actions.js
'use server';
import { revalidatePath } from 'next/cache';

export async function updateCourse(id, newData) {
  await fetch(`https://api.example.com/courses/${id}`, {
    method: 'PUT',
    body: JSON.stringify(newData),
  });

  revalidatePath('/courses');   // 👈 forces /courses to regenerate now
}
```

```mermaid
sequenceDiagram
    participant Admin as Admin User
    participant Action as Server Action
    participant Cache as Next.js Cache
    participant Visitor as Site Visitor

    Admin->>Action: Submits updated course
    Action->>Action: Updates data in DB/API
    Action->>Cache: revalidatePath('/courses')
    Note over Cache: Cached HTML for /courses<br/>marked stale
    Visitor->>Cache: Requests /courses
    Cache-->>Visitor: 🔄 Freshly regenerated page
```

---

## ✅ CHECKPOINT — Lecture 4
- [ ] Build a Client Component that fetches on a button click / form submit
- [ ] Explain the 3 caching behaviours: default, `no-store`, `revalidate: N`
- [ ] Add time-based revalidation with `next: { revalidate: N }`
- [ ] Call `revalidatePath()` inside a Server Action to force a refresh

---

# 🏁 Unit II Summary Map

```mermaid
mindmap
  root((Unit II: Rendering & Data Fetching))
    Rendering Strategies
      SSR - every request
      SSG - build time
      ISR - periodic refresh
      CSR - browser only
      Strategy Selection
    Data Fetching
      Server Components
      Client Components
      Fetch API
      Client-side Fetching
      Server-side Fetching
      Caching
      Revalidation
        Time-based
        On-demand
```
