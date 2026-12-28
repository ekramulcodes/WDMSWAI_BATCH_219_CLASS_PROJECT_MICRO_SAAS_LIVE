# Class 16: Client-Side Routing & Programmatic Navigation

⬅️ আগের ক্লাস: [Class 15: Side Effects & Workspace Data Synchronization (`useEffect`)](../class-15-useeffect-lifecycle/LESSON.md)  
➡️ পরের ক্লাস: [Class 17: Global Auth, Role & Plan State with React Context](../class-17-context-global-state/LESSON.md)

**আগে জানা দরকার:** [ক্লাস 13](../class-13-react-vite-components/LESSON.md) · [ক্লাস 14](../class-14-controlled-forms-state/LESSON.md)

---

## 🎯 এই ক্লাসে কী শিখবেন
React Router: `Routes`, `Route`, `Link`, `useNavigate`।

## 🧰 এই প্রজেক্টের সেটআপ

### শুরুতে যা লাগবে
- ক্লাস ১৫-এর প্রজেক্ট, Node.js
- `react-router-dom` আগেই `package.json`-এ আছে, আলাদা ইনস্টল লাগবে না

### শূন্য থেকে ধাপে ধাপে
1. `npm run dev` চালান।
2. `src/App.jsx` আপডেট করুন ও `components/Navbar.jsx` পড়ুন।
3. Navbar-এর লিংকে ক্লিক করে পরীক্ষা করুন।

### ⚠️ এগুলো না করলে প্রজেক্ট চলবে না
- `main.jsx`-এ `BrowserRouter` না থাকলে সাদা পেজ ও router error আসবে।

---

## 💻 কোড ও ব্যাখ্যা


#### 📄 `frontend/src/App.jsx`

```jsx
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ClientsCRM from "./pages/ClientsCRM";

export default function App() {
  return (
    <div className="min-h-screen bg-base-200 text-base-content">
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/clients" element={<ClientsCRM />} />
        <Route path="*" element={<p className="p-10 text-center">This page arrives in a later class.</p>} />
      </Routes>
    </div>
  );
}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1–6** `import { Routes, Route } from "react-router-dom";` … — Router, Navbar ও চারটা পেজ import। (`Invoices`, `Billing` পরের ক্লাসে।)
- **লাইন 8** `export default function App() {` — মূল component।
- **লাইন 10** `<div className="min-h-screen bg-base-200 text-base-content">` — পুরো স্ক্রিন ব্যাকগ্রাউন্ড।
- **লাইন 11** `<Navbar />` — `Navbar` `Routes`-এর বাইরে, তাই সবসময় দেখা যায়।
- **লাইন 12** `<Routes>` — URL মিলিয়ে একটা Route দেখায়।
- **লাইন 13** `<Route path="/" element={<LandingPage />} />` — হোম।
- **লাইন 14** `<Route path="/login" element={<Login />} />` — Login।
- **লাইন 15** `<Route path="/dashboard" element={<Dashboard />} />` — Dashboard।
- **লাইন 16** `<Route path="/clients" element={<ClientsCRM />} />` — CRM।
- **লাইন 17** `<Route path="*" element={<p className="p-10 text-center">This page arrives in a later class.</p>} />` — `*` মানে অন্য যেকোনো URL — "পরের ক্লাসে আসছে" বার্তা।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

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

- কুইজ ক্লাস শেষে দেওয়া হবে।
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ কাজ শেষে Git commit

```bash
git add .
git commit -m "feat(class-16-react-router-navigation): complete lesson milestone"
```
