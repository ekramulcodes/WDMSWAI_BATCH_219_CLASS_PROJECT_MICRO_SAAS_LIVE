# Class 17: Global Auth, Role & Plan State with React Context

| | |
|---|---|
| **Module** | ClientFlow Pro Micro-SaaS Capstone |
| **Start from** | `class-16-react-router-navigation/project` |
| **End result** | `class-17-context-global-state/project` |
| **Time plan** | 20 min concept · 65 min live coding · 15 min Q&A & git commit |

---

## 🎯 এই ক্লাসে কী শিখবে
Context API দিয়ে global auth state।

## 🧰 ক্লাসের আগে মেন্টরের সেটআপ
1. ক্লাস ১৪-এর সাময়িক `AuthContext.jsx` মুছে আসলটা লেখো।
2. `api.js`-এর stub **রাখো** (backend ক্লাস ১৯-এ)। Stub-এর login উত্তরে `plan: "free", workspaceId: "WS-1"` যোগ করো।
3. আজ `ProtectedRoute` নেই, তাই login না করে `/dashboard`-এ গেলে পেজ ভেঙে যাবে (`user` তখন `null`)। আগে `/login` দিয়ে ঢুকবে; এই সমস্যাটাই ক্লাস ২০-এর ভূমিকা হিসেবে দেখাও।

## 💻 কোড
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

- কুইজ (15টি MCQ): [MCQ-QUIZ.txt](MCQ-QUIZ.txt)
- এই ক্লাসে আলাদা অ্যাসাইনমেন্ট নেই।

## ✅ ক্লাস শেষে Git commit

```bash
git add .
git commit -m "feat(class-17-context-global-state): complete lesson milestone"
```
