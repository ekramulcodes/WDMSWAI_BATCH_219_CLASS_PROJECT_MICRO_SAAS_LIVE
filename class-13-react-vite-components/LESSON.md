# Class 13: React + Vite + DaisyUI Setup & Reusable Component Architecture

| | |
|---|---|
| **Module** | ClientFlow Pro Micro-SaaS Capstone |
| **Start from** | `class-12-error-loading-states/project` |
| **End result** | `class-13-react-vite-components/project` |
| **Time plan** | 20 min concept · 65 min live coding · 15 min Q&A & git commit |

---

## 🎯 এই ক্লাসে কী শিখবে
React component, JSX, props/`map`, `key`, Vite + Tailwind v4 + DaisyUI।

## 🧰 ক্লাসের আগে মেন্টরের সেটআপ
1. Node.js 20+ (`node -v`)।
2. `frontend` ফোল্ডারে:
```bash
npm install
npm install -D @vitejs/plugin-react@^4
```
> 🔴 **দ্বিতীয় কমান্ডটা বাধ্যতামূলক।** `vite.config.js` এই package import করে কিন্তু `package.json`-এ নেই; না দিলে `npm run dev` error দেবে।
3. VS Code extension: ES7+ React snippets (ঐচ্ছিক)।
4. ক্লাস ফোল্ডারের কোড পুরো অ্যাপের ফাইল ধরে রেখেছে (যেগুলো ক্লাস ১৬–২০-এ আসে), তাই আজ নিচের **সাময়িক `main.jsx`** দিয়ে চালাবে।

## 💻 কোড
#### 📄 `frontend/package.json`

```json
{
  "name": "clientflow-pro",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  },
  "dependencies": {
    "lucide-react": "^0.460.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-hot-toast": "^2.4.1",
    "react-router-dom": "^7.0.0"
  },
  "devDependencies": {
    "@tailwindcss/vite": "^4.0.0",
    "daisyui": "^5.0.0",
    "tailwindcss": "^4.0.0",
    "vite": "^6.0.0"
  }
}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `{` — শুরু।
- **লাইন 2–4** `"name": "clientflow-pro",` … — নাম, private, version।
- **লাইন 5** `"type": "module",` — `import/export` (ES module) চালু।
- **লাইন 6–9** `"scripts": {` … — `npm run dev` (development) ও `npm run build` (production)।
- **লাইন 10** `"dependencies": {` — অ্যাপ চলতে যা লাগে।
- **লাইন 11** `"lucide-react": "^0.460.0",` — Icon library।
- **লাইন 12–13** `"react": "^19.0.0",` … — React ও DOM renderer।
- **লাইন 14** `"react-hot-toast": "^2.4.1",` — Toast notification।
- **লাইন 15** `"react-router-dom": "^7.0.0"` — Routing।
- **লাইন 17** `"devDependencies": {` — শুধু development-এ লাগে।
- **লাইন 18–20** `"@tailwindcss/vite": "^4.0.0",` … — Tailwind v4 ও DaisyUI।
- **লাইন 21** `"vite": "^6.0.0"` — Vite build tool।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### 📄 `frontend/vite.config.js`

```js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `import { defineConfig } from "vite";` — Config helper।
- **লাইন 2** `import react from "@vitejs/plugin-react";` — React (JSX, fast refresh) plugin।
- **লাইন 3** `import tailwindcss from "@tailwindcss/vite";` — Tailwind v4 plugin।
- **লাইন 5–6** `export default defineConfig({` … — দুটো plugin চালু।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### 📄 `frontend/index.html`

```html
<!doctype html>
<html lang="en" data-theme="corporate">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>ClientFlow Pro — AI-Powered Business & Client Management SaaS</title>
    <meta name="description" content="Multi-user Micro-SaaS for freelancers and agencies to manage clients, leads, invoices, webhooks, and AI follow-ups." />
    <link rel="icon" href="/assets/images/favicon.svg" type="image/svg+xml" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1–2** `<!doctype html>` … — HTML5; `data-theme="corporate"` DaisyUI theme।
- **লাইন 3–5** `<head>` … — head, encoding, viewport।
- **লাইন 6–8** `<title>ClientFlow Pro — AI-Powered Business & Client Management SaaS</title>` … — title, description, favicon।
- **লাইন 10** `<body>` — body।
- **লাইন 11** `<div id="root"></div>` — `#root` — React পুরো অ্যাপ এখানে বসায়।
- **লাইন 12** `<script type="module" src="/src/main.jsx"></script>` — `main.jsx` থেকে অ্যাপ শুরু।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### 📄 `frontend/src/index.css`

```css
@import "tailwindcss";
@plugin "daisyui";
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `@import "tailwindcss";` — Tailwind v4 — এক লাইনেই।
- **লাইন 2** `@plugin "daisyui";` — DaisyUI component class (`btn`, `card`...)।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### ✍️ সাময়িক src/main.jsx (ক্লাস ১৭ পর্যন্ত)

```jsx
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import "./index.css";
ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <LandingPage />
  </BrowserRouter>
);
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `import ReactDOM from "react-dom/client";` — React 19 root API
- **লাইন 2** `import { BrowserRouter } from "react-router-dom";` — `Link` কাজ করতে router লাগে
- **লাইন 3** `import LandingPage from "./pages/LandingPage";` — আজকের পেজ
- **লাইন 4** `import "./index.css";` — Style
- **লাইন 5** `ReactDOM.createRoot(document.getElementById("root")).render(` — `#root`-এ render
- **লাইন 6** `<BrowserRouter>` — Router মোড়ানো
- **লাইন 7** `<LandingPage />` — Component ব্যবহার

#### 📄 `frontend/src/pages/LandingPage.jsx`

```jsx
import { Link } from "react-router-dom";

export default function LandingPage() {
  const plans = [
    { name: "Free", price: "$0", limit: "Up to 5 Clients • Basic CRM", features: ["Client Directory", "1 Workspace", "Manual Follow-ups"] },
    { name: "Pro", price: "$19/mo", limit: "Unlimited Clients • AI Replies", features: ["Gemini AI Lead Replies", "Automated Invoices", "Webhook Triggers"] },
    { name: "Business", price: "$49/mo", limit: "Multi-User Team • Admin Controls", features: ["Unlimited Team Roles", "Custom Webhooks", "Priority Analytics"] }
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <section className="text-center max-w-3xl mx-auto mb-16">
        <span className="badge badge-secondary mb-3">AI-Powered Agency & Freelancer OS</span>
        <h1 className="text-5xl font-extrabold mb-4">Close Leads Faster & Automate Client Operations</h1>
        <p className="text-lg opacity-80 mb-8">
          Manage leads, projects, invoices, webhooks, and AI follow-ups from one unified workspace.
        </p>
        <Link to="/login" className="btn btn-primary btn-lg">Launch Workspace</Link>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        {plans.map((p) => (
          <div key={p.name} className="card bg-base-100 shadow-md border border-base-300">
            <div className="card-body">
              <h2 className="card-title text-2xl">{p.name}</h2>
              <p className="text-3xl font-bold text-primary my-2">{p.price}</p>
              <p className="text-sm opacity-70 mb-4">{p.limit}</p>
              <ul className="space-y-2 mb-6">
                {p.features.map((f) => <li key={f}>✓ {f}</li>)}
              </ul>
              <Link to="/login" className="btn btn-outline btn-primary w-full">Choose {p.name}</Link>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `import { Link } from "react-router-dom";` — `Link` — পেজ reload ছাড়া navigation।
- **লাইন 3** `export default function LandingPage() {` — Component = JSX return করা function; নাম বড় হাতের।
- **লাইন 4** `const plans = [` — প্ল্যানগুলো data হিসেবে।
- **লাইন 5–7** `{ name: "Free", price: "$0", limit: "Up to 5 Clients • Basic CRM", features: ["Client Directory", "1 Worksp...` … — প্রতিটা প্ল্যানের নাম, দাম, সীমা, feature।
- **লাইন 11** `<div className="max-w-6xl mx-auto px-6 py-16">` — `class`-এর বদলে `className`।
- **লাইন 12–19** `<section className="text-center max-w-3xl mx-auto mb-16">` … — Hero: badge, শিরোনাম, বর্ণনা, `Link` button।
- **লাইন 21** `<section className="grid md:grid-cols-3 gap-6">` — Responsive grid।
- **লাইন 22** `{plans.map((p) => (` — `map` দিয়ে প্রতিটা প্ল্যানে একটা card; `{}`-এ JavaScript।
- **লাইন 23** `<div key={p.name} className="card bg-base-100 shadow-md border border-base-300">` — `key` — React-কে item চিনতে সাহায্য করে।
- **লাইন 24** `<div className="card-body">` — Card body।
- **লাইন 25–27** `<h2 className="card-title text-2xl">{p.name}</h2>` … — `{p.name}` ইত্যাদি মান বসানো।
- **লাইন 28–29** `<ul className="space-y-2 mb-6">` … — Nested `map` দিয়ে feature list।
- **লাইন 31** `<Link to="/login" className="btn btn-outline btn-primary w-full">Choose {p.name}</Link>` — Button-এর লেখায়ও variable।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

## ⚙️ কিভাবে কাজ করে
`index.html` → `main.jsx` → `LandingPage` → JSX → DOM।

```bash
npm run dev
```

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
Data + `map` + `key` pattern — client ও invoice table-এও একই।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ (15টি MCQ): [MCQ-QUIZ.txt](MCQ-QUIZ.txt)
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ ক্লাস শেষে Git commit

```bash
git add .
git commit -m "feat(class-13-react-vite-components): complete lesson milestone"
```
