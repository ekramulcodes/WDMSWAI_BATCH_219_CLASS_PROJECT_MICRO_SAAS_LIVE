# Class 17: Global Auth, Role & Plan State with React Context

⬅️ আগের ক্লাস: [Class 16: Client-Side Routing & Programmatic Navigation](../class-16-react-router-navigation/LESSON.md)  
➡️ পরের ক্লাস: [Class 18: Google Sheets as a Multi-Tenant Relational Database](../class-18-sheets-multitenant-db/LESSON.md)

**আগে জানা দরকার:** [ক্লাস 11](../class-11-env-localstorage/LESSON.md) · [ক্লাস 16](../class-16-react-router-navigation/LESSON.md)

---

## 🎯 এই ক্লাসে কী শিখবেন
Context API দিয়ে global auth state।

## 🧰 এই প্রজেক্টের সেটআপ

### শুরুতে যা লাগবে
- ক্লাস ১৬-এর প্রজেক্ট, Node.js

### শূন্য থেকে ধাপে ধাপে
1. `src/context/AuthContext.jsx`-এর সাময়িক কোড মুছে আসল কোড লিখুন।
2. `src/App.jsx` আপডেট করুন।
3. `npm run dev` চালিয়ে আগে `/login` দিয়ে ঢুকুন।

### ⏳ কাজের মাঝখানে যে সেটআপ লাগবে (শুরুতে নয়)

| কখন | কী করবেন |
|---|---|
| login করার পরে | DevTools → Application → Local Storage-এ `cf_user` দেখুন, refresh করে session থাকে কি না পরীক্ষা করুন। |

### ⚠️ এগুলো না করলে প্রজেক্ট চলবে না
- `AuthProvider` দিয়ে `App` মোড়ানো না থাকলে `useAuth()` থেকে `undefined` আসবে।
- পুরোনো ভুল `cf_user` থাকলে সেটা মুছে আবার login করুন।

---

## 💻 কোড ও ব্যাখ্যা


#### 📄 `frontend/src/context/AuthContext.jsx`

```jsx
import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("cf_user");
    if (savedUser) setUser(JSON.parse(savedUser));
    setLoading(false);
  }, []);

  const login = (userData) => {
    localStorage.setItem("cf_user", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("cf_user");
    setUser(null);
  };

  const upgradePlan = (newPlan) => {
    const updated = { ...user, plan: newPlan };
    localStorage.setItem("cf_user", JSON.stringify(updated));
    setUser(updated);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, upgradePlan, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `import { createContext, useContext, useState, useEffect } from "react";` — Context ও hooks।
- **লাইন 3** `const AuthContext = createContext();` — খালি context তৈরি।
- **লাইন 5** `export const AuthProvider = ({ children }) => {` — Provider; `children` = ভেতরের সব component।
- **লাইন 6** `const [user, setUser] = useState(null);` — `user` state।
- **লাইন 7** `const [loading, setLoading] = useState(true);` — `loading` — storage পড়া শেষ হয়েছে কি না।
- **লাইন 9–13** `useEffect(() => {` … — Refresh-এ `cf_user` থেকে session ফেরানো, তারপর `loading` false।
- **লাইন 15–18** `const login = (userData) => {` … — `login`: storage + state।
- **লাইন 20–23** `const logout = () => {` … — `logout`: মুছে `null`।
- **লাইন 25** `const upgradePlan = (newPlan) => {` — প্ল্যান বদল।
- **লাইন 26** `const updated = { ...user, plan: newPlan };` — পুরোনো user কপি করে `plan` বদল।
- **লাইন 27–28** `localStorage.setItem("cf_user", JSON.stringify(updated));` … — Storage ও state আপডেট।
- **লাইন 31–32** `return (` … — `value`-তে যা দেওয়া হবে, সব component পাবে।
- **লাইন 33** `{children}` — অ্যাপ এখানে render হয়।
- **লাইন 38** `export const useAuth = () => useContext(AuthContext);` — `useAuth()` — ব্যবহার সহজ করার custom hook।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### 📄 `frontend/src/App.jsx`

```jsx
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import { useAuth } from "./context/AuthContext";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ClientsCRM from "./pages/ClientsCRM";

export default function App() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-base-200 text-base-content">
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={user ? <Dashboard /> : <Login />} />
        <Route path="/clients" element={user ? <ClientsCRM /> : <Login />} />
        <Route path="*" element={<p className="p-10 text-center">This page arrives in a later class.</p>} />
      </Routes>
    </div>
  );
}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1–7** `import { Routes, Route } from "react-router-dom";` … — imports; নতুন হলো `useAuth`।
- **লাইন 9** `export default function App() {` — মূল component।
- **লাইন 10** `const { user } = useAuth();` — global state থেকে `user`।
- **লাইন 13–15** `<div className="min-h-screen bg-base-200 text-base-content">` … — Layout, Navbar, Routes।
- **লাইন 16–17** `<Route path="/" element={<LandingPage />} />` … — সবার জন্য খোলা পেজ।
- **লাইন 18–19** `<Route path="/dashboard" element={user ? <Dashboard /> : <Login />} />` … — user থাকলে পেজ, না থাকলে Login দেখায় (সহজ guard; আসল `ProtectedRoute` ক্লাস ২০-এ)।
- **লাইন 20** `<Route path="*" element={<p className="p-10 text-center">This page arrives in a later class.</p>} />` — অচেনা URL।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### 📄 `frontend/src/main.jsx`

```jsx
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
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1–3** `import ReactDOM from "react-dom/client";` … — React root, router, toast container।
- **লাইন 4–6** `import App from "./App";` … — App, AuthProvider, CSS।
- **লাইন 8** `ReactDOM.createRoot(document.getElementById("root")).render(` — Render।
- **লাইন 9** `<BrowserRouter>` — সবার বাইরে router।
- **লাইন 10** `<AuthProvider>` — তার ভেতরে auth, তাই সবাই `useAuth` পায়।
- **লাইন 11** `<Toaster position="top-right" />` — Toast কোথায় দেখাবে।
- **লাইন 12** `<App />` — অ্যাপ।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

## ⚙️ কিভাবে কাজ করে
Provider → যেকোনো গভীরের component `useAuth()` — props হাতে হাতে পাঠাতে হয় না।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
Provider-এর ক্রম, আর `loading` (ক্লাস ২০-এ না থাকলে refresh করলেই login পেজে চলে যেত)।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ ক্লাস শেষে দেওয়া হবে।
- এই ক্লাসে আলাদা অ্যাসাইনমেন্ট নেই।

## ✅ কাজ শেষে Git commit

```bash
git add .
git commit -m "feat(class-17-context-global-state): complete lesson milestone"
```
