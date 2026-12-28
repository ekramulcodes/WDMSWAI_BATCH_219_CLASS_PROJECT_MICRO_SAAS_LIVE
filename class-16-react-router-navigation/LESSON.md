# Class 16: Client-Side Routing & Programmatic Navigation

| | |
|---|---|
| **Module** | ClientFlow Pro Micro-SaaS Capstone |
| **Start from** | `class-15-useeffect-lifecycle/project` |
| **End result** | `class-16-react-router-navigation/project` |
| **Time plan** | 20 min concept · 65 min live coding · 15 min Q&A & git commit |

---

## 🎯 এই ক্লাসে কী শিখবে
React Router: `Routes`, `Route`, `Link`, `useNavigate`।

## 🧰 ক্লাসের আগে মেন্টরের সেটআপ
1. ক্লাস ১৪-এর stub রাখো।
2. ফাইনাল `App.jsx` `ProtectedRoute`, `Invoices`, `SettingsBilling` import করে — এগুলো ক্লাস ২০ ও ২৩-এ আসবে। তাই আজ নিচের ছোট ভার্সন ব্যবহার করো।

## 💻 কোড
#### ✍️ সাময়িক src/App.jsx

```jsx
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ClientsCRM from "./pages/ClientsCRM";
export default function App() {
  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/clients" element={<ClientsCRM />} />
      </Routes>
    </div>
  );
}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `import { Routes, Route } from "react-router-dom";` — Router component
- **লাইন 2** `import Navbar from "./components/Navbar";` — সব পেজে থাকবে
- **লাইন 3** `import LandingPage from "./pages/LandingPage";` — `/`
- **লাইন 4** `import Login from "./pages/Login";` — `/login`
- **লাইন 5** `import Dashboard from "./pages/Dashboard";` — `/dashboard`
- **লাইন 6** `import ClientsCRM from "./pages/ClientsCRM";` — `/clients`
- **লাইন 7** `export default function App() {` — মূল component
- **লাইন 9** `<div className="min-h-screen bg-base-200">` — পুরো স্ক্রিন ব্যাকগ্রাউন্ড
- **লাইন 10** `<Navbar />` — `Routes`-এর বাইরে, তাই সবসময় দেখা যায়
- **লাইন 11** `<Routes>` — URL মিলিয়ে একটা Route দেখায়
- **লাইন 12** `<Route path="/" element={<LandingPage />} />` — হোম
- **লাইন 13** `<Route path="/login" element={<Login />} />` — Login
- **লাইন 14** `<Route path="/dashboard" element={<Dashboard />} />` — Dashboard
- **লাইন 15** `<Route path="/clients" element={<ClientsCRM />} />` — CRM

`main.jsx`-এ `<LandingPage />`-এর জায়গায় `<App />` বসাও।

#### 📄 `frontend/src/components/Navbar.jsx`

```jsx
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
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1–2** `import { Link } from "react-router-dom";` … — `Link` ও auth hook।
- **লাইন 4–5** `export default function Navbar() {` … — Component; `user` ও `logout`।
- **লাইন 8** `<nav className="navbar bg-base-100 shadow-sm px-6">` — DaisyUI `navbar`।
- **লাইন 9–13** `<div className="flex-1">` … — বামে brand, হোমে লিংক।
- **লাইন 14** `<div className="flex gap-4 items-center">` — ডানে মেনু।
- **লাইন 15** `{user ? (` — Ternary: user থাকলে এক মেনু, না থাকলে অন্য।
- **লাইন 16** `<>` — Fragment — অতিরিক্ত `div` ছাড়া একাধিক element।
- **লাইন 17–18** `<Link to="/dashboard" className="btn btn-ghost btn-sm">Dashboard</Link>` … — Dashboard ও CRM লিংক।
- **লাইন 19** `{(user.role === "admin" || user.role === "agency_owner") && (` — `&&` — শুধু `admin` বা `agency_owner` হলে দেখাবে।
- **লাইন 20** `<>` — Fragment।
- **লাইন 21** `<Link to="/invoices" className="btn btn-ghost btn-sm">Invoices</Link>` — Invoices লিংক।
- **লাইন 22–24** `<Link to="/billing" className="btn btn-ghost btn-sm">` … — Billing লিংকে বর্তমান প্ল্যান badge।
- **লাইন 27** `<button onClick={logout} className="btn btn-outline btn-error btn-sm">Logout</button>` — Logout button।
- **লাইন 30** `<Link to="/login" className="btn btn-primary btn-sm">Sign In</Link>` — Login না থাকলে Sign In।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

## ⚙️ কিভাবে কাজ করে
URL বদলায়, পেজ reload হয় না; React শুধু component বদলায় (SPA)।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
লাইন ১৯ শুধু **লিংক লুকায়**। আসল আটকানো ক্লাস ২০-এর `ProtectedRoute`।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ (15টি MCQ): [MCQ-QUIZ.txt](MCQ-QUIZ.txt)
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ ক্লাস শেষে Git commit

```bash
git add .
git commit -m "feat(class-16-react-router-navigation): complete lesson milestone"
```
