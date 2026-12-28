# Class 15: Side Effects & Workspace Data Synchronization (`useEffect`)

| | |
|---|---|
| **Module** | ClientFlow Pro Micro-SaaS Capstone |
| **Start from** | `class-14-controlled-forms-state/project` |
| **End result** | `class-15-useeffect-lifecycle/project` |
| **Time plan** | 20 min concept · 65 min live coding · 15 min Q&A & git commit |

---

## 🎯 এই ক্লাসে কী শিখবে
`useEffect` দিয়ে পেজ খোলার সময় ডাটা আনা; dependency array।

## 🧰 ক্লাসের আগে মেন্টরের সেটআপ
ক্লাস ১৪-এর stub চালু রাখো। Console খোলা রাখো যাতে effect কতবার চলে দেখা যায় (`StrictMode` থাকলে dev-এ দুবার; আমাদের কোডে নেই)।

## 💻 কোড
#### 📄 `frontend/src/pages/Dashboard.jsx`

```jsx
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
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1–3** `import { useEffect, useState } from "react";` … — Hooks, auth, API।
- **লাইন 5–6** `export default function Dashboard() {` … — Component ও user।
- **লাইন 7** `const [stats, setStats] = useState({ totalClients: 0, activeLeads: 0, revenue: 0 });` — Stats-এর শুরুর মান।
- **লাইন 9** `useEffect(() => {` — `useEffect` — render-এর পরে চলে।
- **লাইন 10** `apiRequest("GET_STATS", { workspaceId: user.workspaceId }, user.token)` — `GET_STATS` পাঠানো (workspaceId সহ)।
- **লাইন 11** `.then((res) => setStats(res.stats))` — উত্তর এলে state আপডেট (`.then` = Promise style)।
- **লাইন 12** `.catch(() => {});` — Error চুপচাপ গিলে ফেলে (ভালো অভ্যাস নয় — toast দেওয়া উচিত)।
- **লাইন 13** `}, [user]);` — `[user]` — user বদলালে আবার চলবে।
- **লাইন 16–18** `<div className="max-w-6xl mx-auto p-6">` … — Layout wrapper।
- **লাইন 19** `<h1 className="text-3xl font-bold">Welcome, {user.name}</h1>` — User-এর নাম।
- **লাইন 20** `<p className="opacity-70">Role: {user.role} | Workspace: {user.workspaceId}</p>` — Role ও workspace।
- **লাইন 24** `<div className="grid md:grid-cols-3 gap-6">` — তিন কলাম।
- **লাইন 25–28** `<div className="stat bg-base-100 rounded-box shadow">` … — Total Clients card।
- **লাইন 29–32** `<div className="stat bg-base-100 rounded-box shadow">` … — Open Leads card।
- **লাইন 33–36** `<div className="stat bg-base-100 rounded-box shadow">` … — Revenue card; `$` সাধারণ অক্ষর, `{}` JavaScript।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### 📄 `frontend/src/pages/ClientsCRM.jsx` (ফাইলের লাইন 14–21)

```jsx
  const loadClients = async () => {
    const res = await apiRequest("GET_CLIENTS", { workspaceId: user.workspaceId }, user.token);
    setClients(res.clients);
  };

  useEffect(() => {
    loadClients();
  }, []);
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 14** `const loadClients = async () => {` — Client আনার function; আবার ব্যবহার করা যায়।
- **লাইন 15** `const res = await apiRequest("GET_CLIENTS", { workspaceId: user.workspaceId }, user.token);` — `GET_CLIENTS` call।
- **লাইন 16** `setClients(res.clients);` — State-এ রাখা।
- **লাইন 19** `useEffect(() => {` — Mount-এ একবার।
- **লাইন 20** `loadClients();` — Function call।
- **লাইন 21** `}, []);` — খালি `[]` = শুধু প্রথমবার।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

## ⚙️ কিভাবে কাজ করে
Render (খালি) → effect → fetch → `setState` → আবার render (ডাটাসহ)।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
Dependency array ভুল দিলে অসীম loop হয়ে Apps Script-এর quota শেষ হতে পারে।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ (15টি MCQ): [MCQ-QUIZ.txt](MCQ-QUIZ.txt)
- এই ক্লাসে আলাদা অ্যাসাইনমেন্ট নেই।

## ✅ ক্লাস শেষে Git commit

```bash
git add .
git commit -m "feat(class-15-useeffect-lifecycle): complete lesson milestone"
```
