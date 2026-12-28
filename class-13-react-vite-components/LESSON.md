# Class 13: React + Vite + DaisyUI Setup & Reusable Component Architecture

⬅️ আগের ক্লাস: [Class 12: Async Error Handling, Loading Spinners & Toast Feedback](../class-12-error-loading-states/LESSON.md)  
➡️ পরের ক্লাস: [Class 14: Controlled Forms & Immutable State Updates](../class-14-controlled-forms-state/LESSON.md)

**আগে জানা দরকার:** [ক্লাস 03](../class-03-tailwind-intro/LESSON.md) · [ক্লাস 04](../class-04-flexbox-grid/LESSON.md) · [ক্লাস 07](../class-07-js-data-structures/LESSON.md)

---

## 🎯 এই ক্লাসে কী শিখবেন
React component, JSX, props/`map`, `key`, Vite + Tailwind v4 + DaisyUI।

## 🧰 এই প্রজেক্টের সেটআপ

### শুরুতে যা লাগবে
- Node.js 20 বা নতুন
- VS Code, Chrome, ইন্টারনেট (package ডাউনলোডের জন্য)
- ঐচ্ছিক extension: ES7+ React snippets

### শূন্য থেকে ধাপে ধাপে
1. `node -v` দিয়ে version দেখুন (20+)।
2. নতুন প্রজেক্ট ফোল্ডারে `frontend` নামে ফোল্ডার বানান।
3. `frontend/package.json` ও `frontend/vite.config.js` বানান।
4. terminal-এ `cd frontend` করে `npm install` চালান।
5. `index.html`, `src/main.jsx`, `src/index.css`, তারপর বাকি `components`, `pages`, `context`, `services` ফাইল বানান (সব কোড এই পেজে আছে)।
6. `public/assets/images/favicon.svg` বানান।
7. মূল ফোল্ডারে `.gitignore` বানান।
8. `npm run dev` চালান ও terminal-এ দেখানো `http://localhost:5173` খুলুন।

### ⏳ কাজের মাঝখানে যে সেটআপ লাগবে (শুরুতে নয়)

| কখন | কী করবেন |
|---|---|
| পেজ চালু হওয়ার পরে | URL-এর শেষে `/login`, `/dashboard`, `/clients` লিখে অন্য পেজ দেখুন। |
| নতুন package লাগলে | dev server Ctrl+C দিয়ে বন্ধ করে `npm install package-name`, তারপর আবার `npm run dev`। |

### ⚠️ এগুলো না করলে প্রজেক্ট চলবে না
- `npm install` না করলে `vite is not recognized` error আসবে।
- `npm run dev` অবশ্যই `frontend` ফোল্ডারের ভেতর থেকে চালাতে হবে।
- ফাইলের নামে বড়/ছোট হাতের অক্ষর হুবহু হতে হবে (`LandingPage.jsx`)।

---

## 💻 কোড ও ব্যাখ্যা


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
    "@vitejs/plugin-react": "^4.3.4",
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
- **লাইন 18** `"@tailwindcss/vite": "^4.0.0",` — Tailwind v4-এর Vite plugin।
- **লাইন 19** `"@vitejs/plugin-react": "^4.3.4",` — React plugin (`vite.config.js` এটা import করে)।
- **লাইন 20–21** `"daisyui": "^5.0.0",` … — DaisyUI ও Tailwind v4।
- **লাইন 22** `"vite": "^6.0.0"` — Vite build tool।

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
`index.html` → `main.jsx` → `App` → `LandingPage` → JSX → DOM।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
Data + `map` + `key` pattern — client ও invoice table-এও একই।

## 📦 এই ক্লাসের সম্পূর্ণ ফাইল

নিচের ফাইলগুলো আজ নতুন বা বদলানো। ওপরে পুরোটা দেখানো হয়নি, তাই এখান থেকে সম্পূর্ণ কোড নিন।

<details><summary><code>.gitignore</code> (নতুন)</summary>

````
node_modules
dist
.env
.DS_Store
.vercel
````

</details>

<details><summary><code>frontend/.env.example</code> (নতুন)</summary>

````bash
VITE_GAS_WEB_APP_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
````

</details>

<details><summary><code>frontend/public/assets/images/favicon.svg</code> (নতুন)</summary>

````xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1b5ef5"/><text x="32" y="43" font-family="Arial, sans-serif" font-size="26" font-weight="700" text-anchor="middle" fill="#fff">CF</text></svg>
````

</details>

<details><summary><code>frontend/src/App.jsx</code> (নতুন)</summary>

````jsx
// Starter routes so every page can be opened. Routing is explained in Class 16.
import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ClientsCRM from "./pages/ClientsCRM";

export default function App() {
  return (
    <div className="min-h-screen bg-base-200 text-base-content">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/clients" element={<ClientsCRM />} />
      </Routes>
    </div>
  );
}
````

</details>

<details><summary><code>frontend/src/components/Navbar.jsx</code> (নতুন)</summary>

````jsx
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar bg-base-100 shadow-sm px-6">
      <div className="flex-1">
        <Link to="/" className="text-xl font-bold text-primary">
          ClientFlow Pro
        </Link>
      </div>
      <div className="flex gap-4 items-center">
        {user ? (
          <>
            <Link to="/dashboard" className="btn btn-ghost btn-sm">Dashboard</Link>
            <Link to="/clients" className="btn btn-ghost btn-sm">CRM & AI</Link>
            {(user.role === "admin" || user.role === "agency_owner") && (
              <>
                <Link to="/invoices" className="btn btn-ghost btn-sm">Invoices</Link>
                <Link to="/billing" className="btn btn-ghost btn-sm">
                  Plan: <span className="badge badge-primary uppercase">{user.plan}</span>
                </Link>
              </>
            )}
            <button onClick={logout} className="btn btn-outline btn-error btn-sm">Logout</button>
          </>
        ) : (
          <Link to="/login" className="btn btn-primary btn-sm">Sign In</Link>
        )}
      </div>
    </nav>
  );
}
````

</details>

<details><summary><code>frontend/src/context/AuthContext.jsx</code> (নতুন)</summary>

````jsx
// Temporary demo auth. The real AuthContext is written in Class 17.
const demoUser = {
  name: "Demo Founder",
  email: "founder@agency.com",
  role: "agency_owner",
  plan: "free",
  workspaceId: "WS-DEMO",
  token: "demo",
};

export const AuthProvider = ({ children }) => children;

export const useAuth = () => ({
  user: demoUser,
  loading: false,
  login: () => {},
  logout: () => {},
  upgradePlan: () => {},
});
````

</details>

<details><summary><code>frontend/src/main.jsx</code> (নতুন)</summary>

````jsx
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthProvider>
      <Toaster position="top-right" />
      <App />
    </AuthProvider>
  </BrowserRouter>
);
````

</details>

<details><summary><code>frontend/src/pages/ClientsCRM.jsx</code> (নতুন)</summary>

````jsx
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";

export default function ClientsCRM() {
  const { user } = useAuth();
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ name: "", email: "", status: "Lead", notes: "" });
  const [aiDraft, setAiDraft] = useState("");
  const [generating, setGenerating] = useState(false);

  const loadClients = async () => {
    const res = await apiRequest("GET_CLIENTS", { workspaceId: user.workspaceId }, user.token);
    setClients(res.clients);
  };

  useEffect(() => {
    loadClients();
  }, []);

  const handleAddClient = async (e) => {
    e.preventDefault();
    if (user.plan === "free" && clients.length >= 5) {
      return toast.error("Free plan limit reached (5 clients). Upgrade to Pro!");
    }
    try {
      await apiRequest("ADD_CLIENT", { ...form, workspaceId: user.workspaceId }, user.token);
      toast.success("Client added & webhook triggered!");
      setForm({ name: "", email: "", status: "Lead", notes: "" });
      loadClients();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleGenerateAI = async (client) => {
    if (user.plan === "free") {
      return toast.error("AI Assistant requires Pro or Business plan.");
    }
    setGenerating(true);
    try {
      const res = await apiRequest("AI_FOLLOWUP", { client }, user.token);
      setAiDraft(res.reply);
      toast.success("AI reply drafted!");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setGenerating(false);
    }
  };

  const filtered = clients.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.status.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto p-6 grid lg:grid-cols-3 gap-6">
      <div className="card bg-base-100 shadow p-6 h-fit">
        <h2 className="text-xl font-bold mb-4">Add New Lead / Client</h2>
        <form onSubmit={handleAddClient} className="space-y-3">
          <input
            className="input input-bordered w-full"
            placeholder="Client / Company Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            className="input input-bordered w-full"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <select
            className="select select-bordered w-full"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option value="Lead">Lead</option>
            <option value="Proposal Sent">Proposal Sent</option>
            <option value="Active Client">Active Client</option>
          </select>
          <textarea
            className="textarea textarea-bordered w-full"
            placeholder="Project requirements or inquiry notes..."
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
          <button className="btn btn-primary w-full">Save Client</button>
        </form>
      </div>

      <div className="lg:col-span-2 space-y-6">
        <input
          className="input input-bordered w-full bg-base-100"
          placeholder="Search clients by name or pipeline status..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {aiDraft && (
          <div className="alert bg-base-100 border-primary shadow">
            <div className="w-full">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-primary">AI Suggested Follow-Up</span>
                <button className="btn btn-xs" onClick={() => navigator.clipboard.writeText(aiDraft)}>
                  Copy
                </button>
              </div>
              <p className="whitespace-pre-line text-sm">{aiDraft}</p>
            </div>
          </div>
        )}

        <div className="overflow-x-auto bg-base-100 rounded-box shadow">
          <table className="table">
            <thead>
              <tr>
                <th>Client</th>
                <th>Status</th>
                <th>Notes</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((client) => (
                <tr key={client.id}>
                  <td>
                    <div className="font-bold">{client.name}</div>
                    <div className="text-xs opacity-60">{client.email}</div>
                  </td>
                  <td><span className="badge badge-outline">{client.status}</span></td>
                  <td className="max-w-xs truncate">{client.notes}</td>
                  <td>
                    <button
                      disabled={generating}
                      onClick={() => handleGenerateAI(client)}
                      className="btn btn-xs btn-secondary"
                    >
                      {generating ? "Thinking..." : "AI Draft"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
````

</details>

<details><summary><code>frontend/src/pages/Dashboard.jsx</code> (নতুন)</summary>

````jsx
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ totalClients: 0, activeLeads: 0, revenue: 0 });

  useEffect(() => {
    apiRequest("GET_STATS", { workspaceId: user.workspaceId }, user.token)
      .then((res) => setStats(res.stats))
      .catch(() => {});
  }, [user]);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Welcome, {user.name}</h1>
          <p className="opacity-70">Role: {user.role} | Workspace: {user.workspaceId}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="stat bg-base-100 rounded-box shadow">
          <div className="stat-title">Total Clients</div>
          <div className="stat-value text-primary">{stats.totalClients}</div>
        </div>
        <div className="stat bg-base-100 rounded-box shadow">
          <div className="stat-title">Open Leads</div>
          <div className="stat-value text-secondary">{stats.activeLeads}</div>
        </div>
        <div className="stat bg-base-100 rounded-box shadow">
          <div className="stat-title">Paid Revenue</div>
          <div className="stat-value text-success">${stats.revenue}</div>
        </div>
      </div>
    </div>
  );
}
````

</details>

<details><summary><code>frontend/src/pages/Login.jsx</code> (নতুন)</summary>

````jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("founder@agency.com");
  const [password, setPassword] = useState("123456");
  const [role, setRole] = useState("agency_owner");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await apiRequest("LOGIN", { email, password, role });
      login(res.user);
      toast.success(`Logged in as ${res.user.role}`);
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 card bg-base-100 shadow-lg p-8">
      <h2 className="text-2xl font-bold mb-6">Workspace Sign In</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          className="input input-bordered w-full"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Work Email"
          required
        />
        <input
          type="password"
          className="input input-bordered w-full"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
        />
        <select
          className="select select-bordered w-full"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="agency_owner">Agency Owner (Full Access)</option>
          <option value="team_member">Team Member (CRM & Tasks Only)</option>
          <option value="admin">Platform Super Admin</option>
        </select>
        <button type="submit" className="btn btn-primary w-full">Access SaaS</button>
      </form>
    </div>
  );
}
````

</details>

<details><summary><code>frontend/src/services/api.js</code> (নতুন)</summary>

````js
// Temporary in-memory API. The real fetch() version is connected in Class 19.
const clients = [
  { id: "CL-1", name: "Rahim Traders", email: "rahim@example.com", status: "Lead", notes: "Needs a website" },
];

export async function apiRequest(action, payload = {}, token = "") {
  if (action === "LOGIN") {
    const user = {
      name: payload.email.split("@")[0],
      email: payload.email,
      role: payload.role,
      plan: "free",
      workspaceId: "WS-DEMO",
      token: "demo",
    };
    return { success: true, user };
  }
  if (action === "ADD_CLIENT") clients.push({ ...payload, id: "CL-" + Date.now() });
  if (action === "AI_FOLLOWUP") return { success: true, reply: "Demo draft for " + payload.client.name };
  const activeLeads = clients.filter((c) => c.status === "Lead").length;
  return { success: true, clients: [...clients], stats: { totalClients: clients.length, activeLeads, revenue: 0 } };
}
````

</details>

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ ক্লাস শেষে দেওয়া হবে।
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ কাজ শেষে Git commit

```bash
git add .
git commit -m "feat(class-13-react-vite-components): complete lesson milestone"
```
