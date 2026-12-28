# Class 14: Controlled Forms & Immutable State Updates

| | |
|---|---|
| **Module** | ClientFlow Pro Micro-SaaS Capstone |
| **Start from** | `class-13-react-vite-components/project` |
| **End result** | `class-14-controlled-forms-state/project` |
| **Time plan** | 20 min concept · 65 min live coding · 15 min Q&A & git commit |

---

## 🎯 এই ক্লাসে কী শিখবে
`useState`, controlled input, immutable update (`...form`)।

## 🧰 ক্লাসের আগে মেন্টরের সেটআপ
1. React DevTools extension।
2. `Login.jsx` ও `ClientsCRM.jsx` এমন দুটো ফাইল import করে যা এখনো পড়ানো হয়নি। তাই এই **সাময়িক stub** দুটো রাখো (ক্লাস ১৭ ও ১৯-এ আসলটা বসবে):

#### ✍️ সাময়িক src/context/AuthContext.jsx

```jsx
export const useAuth = () => ({
  user: { name: "Demo", plan: "free", role: "agency_owner", workspaceId: "WS-1", token: "" },
  login: (u) => console.log("login", u),
  logout: () => {},
});
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `export const useAuth = () => ({` — নকল hook
- **লাইন 2** `user: { name: "Demo", plan: "free", role: "agency_owner", workspaceId: "WS-1", token: "" },` — নকল user
- **লাইন 3** `login: (u) => console.log("login", u),` — শুধু দেখায়
- **লাইন 4** `logout: () => {},` — খালি

#### ✍️ সাময়িক src/services/api.js

```js
export async function apiRequest(action, payload = {}) {
  console.log(action, payload);
  const user = { name: "Demo", role: payload.role };
  return { success: true, user, clients: [], invoices: [], stats: { totalClients: 0, activeLeads: 0, revenue: 0 }, reply: "Demo reply" };
}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `export async function apiRequest(action, payload = {}) {` — নকল API
- **লাইন 2** `console.log(action, payload);` — কী পাঠানো হচ্ছে দেখা
- **লাইন 3** `const user = { name: "Demo", role: payload.role };` — নকল login উত্তর
- **লাইন 4** `return { success: true, user, clients: [], invoices: [], stats: { totalClients: 0, activeLeads: 0, revenue:...` — সব action-এর নকল উত্তর

`main.jsx`-এ `LandingPage`-এর জায়গায় `<Login />` বা `<ClientsCRM />` বসিয়ে দেখাও।

## 💻 কোড
#### 📄 `frontend/src/pages/Login.jsx`

```jsx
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
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1–5** `import { useState } from "react";` … — `useState`, navigation, toast, auth hook, API import।
- **লাইন 7** `export default function Login() {` — Login component।
- **লাইন 8** `const [email, setEmail] = useState("founder@agency.com");` — `email` মান ও বদলানোর function `setEmail`; শুরুর মান দেওয়া।
- **লাইন 9–10** `const [password, setPassword] = useState("123456");` … — password ও role state।
- **লাইন 11** `const { login } = useAuth();` — Auth থেকে `login` নেওয়া।
- **লাইন 12** `const navigate = useNavigate();` — কোডে পেজ বদলানোর function।
- **লাইন 14** `const handleSubmit = async (e) => {` — Submit handler।
- **লাইন 15** `e.preventDefault();` — `preventDefault` — পেজ reload বন্ধ।
- **লাইন 16** `try {` — try শুরু।
- **লাইন 17** `const res = await apiRequest("LOGIN", { email, password, role });` — Server-এ `LOGIN` পাঠানো।
- **লাইন 18** `login(res.user);` — User সংরক্ষণ।
- **লাইন 19** `` toast.success(`Logged in as ${res.user.role}`); `` — Toast-এ role দেখানো।
- **লাইন 20** `navigate("/dashboard");` — Dashboard-এ যাওয়া।
- **লাইন 21–22** `} catch (err) {` … — Error হলে বার্তা।
- **লাইন 26–28** `return (` … — Card layout ও শিরোনাম।
- **লাইন 29** `<form onSubmit={handleSubmit} className="space-y-4">` — `onSubmit` form-এ।
- **লাইন 30–37** `<input` … — Controlled input: `value={email}` state থেকে, `onChange` state-এ লেখে।
- **লাইন 38–45** `<input` … — Password input একইভাবে।
- **লাইন 46–54** `<select` … — Controlled `select` ও তিনটা role।
- **লাইন 55** `<button type="submit" className="btn btn-primary w-full">Access SaaS</button>` — Submit button।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### 📄 `frontend/src/pages/ClientsCRM.jsx` (ফাইলের লাইন 6–12)

```jsx
export default function ClientsCRM() {
  const { user } = useAuth();
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ name: "", email: "", status: "Lead", notes: "" });
  const [aiDraft, setAiDraft] = useState("");
  const [generating, setGenerating] = useState(false);
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 6** `export default function ClientsCRM() {` — CRM component।
- **লাইন 7** `const { user } = useAuth();` — Login করা user।
- **লাইন 8** `const [clients, setClients] = useState([]);` — Client তালিকা, শুরুতে খালি array।
- **লাইন 9** `const [search, setSearch] = useState("");` — Search শব্দ।
- **লাইন 10** `const [form, setForm] = useState({ name: "", email: "", status: "Lead", notes: "" });` — পুরো form এক object-এ।
- **লাইন 11** `const [aiDraft, setAiDraft] = useState("");` — AI-এর লেখা।
- **লাইন 12** `const [generating, setGenerating] = useState(false);` — Loading flag।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### 📄 `frontend/src/pages/ClientsCRM.jsx` (ফাইলের লাইন 61–95)

```jsx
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
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 61–62** `<div className="card bg-base-100 shadow p-6 h-fit">` … — Form card ও শিরোনাম।
- **লাইন 63** `<form onSubmit={handleAddClient} className="space-y-3">` — Submit হলে `handleAddClient`।
- **লাইন 64–70** `<input` … — নাম input; `{ ...form, name: ... }` পুরোনো সব কপি করে শুধু `name` বদলায়।
- **লাইন 71–77** `<input` … — Email input (`type="email"` দিলে আরও ভালো)।
- **লাইন 78–86** `<select` … — Status dropdown।
- **লাইন 87–92** `<textarea` … — Notes textarea।
- **লাইন 93** `<button className="btn btn-primary w-full">Save Client</button>` — `form`-এর ভেতরের button default-ভাবে submit।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

## ⚙️ কিভাবে কাজ করে
টাইপ → `onChange` → `setState` → re-render → input-এ নতুন `value`।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
`setForm({ ...form, field: value })` — `form.name = x` লিখলে UI আপডেট হবে না।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ (15টি MCQ): [MCQ-QUIZ.txt](MCQ-QUIZ.txt)
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ ক্লাস শেষে Git commit

```bash
git add .
git commit -m "feat(class-14-controlled-forms-state): complete lesson milestone"
```
