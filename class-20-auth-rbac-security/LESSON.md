# Class 20: Authentication & Role-Based Access Control (`ProtectedRoute.jsx`)

| | |
|---|---|
| **Module** | ClientFlow Pro Micro-SaaS Capstone |
| **Start from** | `class-19-apps-script-rest-api/project` |
| **End result** | `class-20-auth-rbac-security/project` |
| **Time plan** | 20 min concept · 65 min live coding · 15 min Q&A & git commit |

---

## 🎯 এই ক্লাসে কী শিখবে
Authentication বনাম Authorization, protected route, role-based access, Invoice পেজ।

## 🧰 ক্লাসের আগে মেন্টরের সেটআপ
1. তিনটা আলাদা email দিয়ে তিন role-এর user বানাও।
2. ⚠️ পুরোনো email-এর role **Sheet থেকে** আসে, dropdown থেকে নয়। Role বদলাতে `Users` tab-এ বদলাও, তারপর logout-login।
3. `App.jsx`-এ `SettingsBilling` import ও `/billing` route আজ comment করে রাখো (ক্লাস ২৩)।

## 💻 কোড
#### 📄 `frontend/src/components/ProtectedRoute.jsx`

```jsx
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const { user, loading } = useAuth();

  if (loading) return <div className="p-10 text-center">Loading workspace...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1–2** `import { Navigate } from "react-router-dom";` … — `Navigate` = redirect; auth hook।
- **লাইন 4** `export default function ProtectedRoute({ children, allowedRoles = [] }) {` — `children` = রক্ষা করা পেজ; `allowedRoles` default খালি।
- **লাইন 5** `const { user, loading } = useAuth();` — user ও loading।
- **লাইন 7** `if (loading) return <div className="p-10 text-center">Loading workspace...</div>;` — Storage পড়া শেষ না হলে অপেক্ষা।
- **লাইন 8** `if (!user) return <Navigate to="/login" replace />;` — Login নেই → `/login` (`replace` — back চাপলে ফিরবে না)।
- **লাইন 9** `if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {` — Role তালিকায় না থাকলে
- **লাইন 10** `return <Navigate to="/dashboard" replace />;` — Dashboard-এ পাঠাও।
- **লাইন 13** `return children;` — সব ঠিক থাকলে পেজ দেখাও।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### 📄 `frontend/src/App.jsx`

```jsx
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ClientsCRM from "./pages/ClientsCRM";
import Invoices from "./pages/Invoices";
import SettingsBilling from "./pages/SettingsBilling";

export default function App() {
  return (
    <div className="min-h-screen bg-base-200 text-base-content">
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/clients"
          element={
            <ProtectedRoute>
              <ClientsCRM />
            </ProtectedRoute>
          }
        />
        <Route
          path="/invoices"
          element={
            <ProtectedRoute allowedRoles={["admin", "agency_owner"]}>
              <Invoices />
            </ProtectedRoute>
          }
        />
        <Route
          path="/billing"
          element={
            <ProtectedRoute allowedRoles={["admin", "agency_owner"]}>
              <SettingsBilling />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1–9** `import { Routes, Route } from "react-router-dom";` … — Router, Navbar, guard ও সব পেজ import।
- **লাইন 11–13** `export default function App() {` … — App ও wrapper।
- **লাইন 14–15** `<Navbar />` … — Navbar ও Routes।
- **লাইন 16–17** `<Route path="/" element={<LandingPage />} />` … — Public route।
- **লাইন 18–25** `<Route` … — Login লাগবে (`/dashboard`)।
- **লাইন 26–33** `<Route` … — `/clients` — সব role।
- **লাইন 34–41** `<Route` … — `/invoices` — শুধু `admin`, `agency_owner`।
- **লাইন 42–49** `<Route` … — `/billing` — একই সীমা।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### 📄 `frontend/src/pages/Invoices.jsx`

```jsx
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";

export default function Invoices() {
  const { user } = useAuth();
  const [invoices, setInvoices] = useState([]);
  const [clientName, setClientName] = useState("");
  const [amount, setAmount] = useState("");

  const fetchInvoices = async () => {
    const res = await apiRequest("GET_INVOICES", { workspaceId: user.workspaceId }, user.token);
    setInvoices(res.invoices);
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  const createInvoice = async (e) => {
    e.preventDefault();
    await apiRequest("ADD_INVOICE", { workspaceId: user.workspaceId, clientName, amount }, user.token);
    toast.success("Invoice generated!");
    setClientName("");
    setAmount("");
    fetchInvoices();
  };

  const markPaid = async (id) => {
    await apiRequest("MARK_INVOICE_PAID", { id }, user.token);
    toast.success("Payment recorded & webhook fired!");
    fetchInvoices();
  };

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <form onSubmit={createInvoice} className="flex gap-4 bg-base-100 p-4 rounded-box shadow">
        <input
          className="input input-bordered flex-1"
          placeholder="Client Name"
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
          required
        />
        <input
          type="number"
          className="input input-bordered w-40"
          placeholder="Amount ($)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <button className="btn btn-primary">Create Invoice</button>
      </form>

      <div className="bg-base-100 rounded-box shadow overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Client</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id}>
                <td>#{inv.id}</td>
                <td>{inv.clientName}</td>
                <td>${inv.amount}</td>
                <td>
                  <span className={`badge ${inv.status === "Paid" ? "badge-success" : "badge-warning"}`}>
                    {inv.status}
                  </span>
                </td>
                <td>
                  {inv.status !== "Paid" && (
                    <button onClick={() => markPaid(inv.id)} className="btn btn-xs btn-success">
                      Mark Paid
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1–4** `import { useState, useEffect } from "react";` … — imports।
- **লাইন 6–10** `export default function Invoices() {` … — state: তালিকা, client নাম, amount।
- **লাইন 12–15** `const fetchInvoices = async () => {` … — Invoice আনা।
- **লাইন 17–19** `useEffect(() => {` … — Mount-এ একবার।
- **লাইন 21–23** `const createInvoice = async (e) => {` … — Form submit → `ADD_INVOICE`।
- **লাইন 24–27** `toast.success("Invoice generated!");` … — Toast, form খালি, তালিকা refresh।
- **লাইন 30–33** `const markPaid = async (id) => {` … — `MARK_INVOICE_PAID` → toast → refresh।
- **লাইন 36–37** `return (` … — Layout।
- **লাইন 38** `<form onSubmit={createInvoice} className="flex gap-4 bg-base-100 p-4 rounded-box shadow">` — Create form।
- **লাইন 39–45** `<input` … — Client নাম input।
- **লাইন 46–53** `<input` … — Amount (`type="number"`)।
- **লাইন 54** `<button className="btn btn-primary">Create Invoice</button>` — Submit button।
- **লাইন 57–58** `<div className="bg-base-100 rounded-box shadow overflow-x-auto">` … — Table।
- **লাইন 59–67** `<thead>` … — Header সারি।
- **লাইন 68–69** `<tbody>` … — প্রতি invoice-এ এক সারি।
- **লাইন 70–73** `<tr key={inv.id}>` … — `key`, id, নাম, amount।
- **লাইন 74–75** `<td>` … — Status অনুযায়ী badge রং (template literal + ternary)।
- **লাইন 76** `{inv.status}` — Status লেখা।
- **লাইন 79–80** `<td>` … — Unpaid হলেই button।
- **লাইন 81–82** `<button onClick={() => markPaid(inv.id)} className="btn btn-xs btn-success">` … — `() => markPaid(inv.id)` — ক্লিকে চলবে, render-এ নয়।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

## ⚙️ কিভাবে কাজ করে
URL → `ProtectedRoute` → loading? → user? → role? → পেজ।

## 🔒 সৎভাবে স্টুডেন্টকে বলো (খুব জরুরি)
এই নিরাপত্তা **শুধু ব্রাউজারে**। বর্তমান `Code.gs`:
- password যাচাই করে না (যে কেউ যে কোনো email দিয়ে ঢুকতে পারে),
- `token` যাচাই করে না,
- যে `workspaceId` পাঠানো হয় সেটাই বিশ্বাস করে।

তাই এটা **শেখার demo**, আসল customer-এর ডাটা রাখার উপযুক্ত নয়। আসল প্রোডাক্টে server-এ token যাচাই করে সেখান থেকে `workspaceId` ও `role` বের করতে হয়।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
`ProtectedRoute` লাইন ৭–১১, আর viva-তে "UI guard বনাম server check"।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ (15টি MCQ): [MCQ-QUIZ.txt](MCQ-QUIZ.txt)
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ ক্লাস শেষে Git commit

```bash
git add .
git commit -m "feat(class-20-auth-rbac-security): complete lesson milestone"
```
