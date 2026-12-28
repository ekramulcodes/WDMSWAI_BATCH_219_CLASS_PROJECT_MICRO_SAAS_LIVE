# Class 11: Environment Variables & LocalStorage Session Persistence

⬅️ আগের ক্লাস: [Class 10: Asynchronous Fetch & Centralized API Wrapper (`api.js`)](../class-10-fetch-api-wrapper/LESSON.md)  
➡️ পরের ক্লাস: [Class 12: Async Error Handling, Loading Spinners & Toast Feedback](../class-12-error-loading-states/LESSON.md)

**আগে জানা দরকার:** [ক্লাস 10](../class-10-fetch-api-wrapper/LESSON.md)

---

## 🎯 এই ক্লাসে কী শিখবেন
Environment variable ও `localStorage` দিয়ে session মনে রাখা।

## 🧰 এই প্রজেক্টের সেটআপ

### শুরুতে যা লাগবে
- ক্লাস ১০-এর প্রজেক্ট, Chrome DevTools
- আজ কোনো install লাগবে না

### শূন্য থেকে ধাপে ধাপে
1. প্রজেক্টে `.env.example` ফাইল বানিয়ে দেখুন (Vite-এ ক্লাস ১৯ থেকে ব্যবহার হবে)।
2. DevTools → Application → Local Storage খুলুন।
3. Console-এ `localStorage.setItem`, `getItem`, `removeItem` ও `JSON.stringify/parse` পরীক্ষা করুন।

### ⚠️ এগুলো না করলে প্রজেক্ট চলবে না
- `.env` ফাইল কখনো GitHub-এ push করবেন না।

---

## 💻 কোড ও ব্যাখ্যা


#### 📄 `frontend/.env.example`

```bash
VITE_GAS_WEB_APP_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `VITE_GAS_WEB_APP_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec` — `VITE_` দিয়ে শুরু variable-ই frontend-এ পাওয়া যায়।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

> ⚠️ `VITE_` variable ব্রাউজারে সবাই দেখতে পারে। এখানে শুধু public URL রাখুন; `GEMINI_API_KEY` কখনো নয়।

ফাইনাল `AuthContext`-এর storage অংশ (আজ Console-এ প্রতিটা লাইন চালিয়ে দেখুন):

#### 📄 `frontend/src/context/AuthContext.jsx` (ফাইলের লাইন 9–23)

```jsx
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
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 9** `useEffect(() => {` — পেজ লোডে একবার চলবে।
- **লাইন 10** `const savedUser = localStorage.getItem("cf_user");` — সংরক্ষিত user string পড়া।
- **লাইন 11** `if (savedUser) setUser(JSON.parse(savedUser));` — থাকলে `JSON.parse` করে object বানানো।
- **লাইন 12** `setLoading(false);` — চেক শেষ।
- **লাইন 13** `}, []);` — খালি `[]` — শুধু প্রথমবার।
- **লাইন 15** `const login = (userData) => {` — Login function।
- **লাইন 16** `localStorage.setItem("cf_user", JSON.stringify(userData));` — `localStorage` শুধু string রাখে, তাই `JSON.stringify`।
- **লাইন 17** `setUser(userData);` — State আপডেট।
- **লাইন 20** `const logout = () => {` — Logout function।
- **লাইন 21** `localStorage.removeItem("cf_user");` — Storage থেকে মুছে ফেলা।
- **লাইন 22** `setUser(null);` — User শূন্য করা।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

## ⚙️ কিভাবে কাজ করে
Login → storage-এ লেখা → refresh করলেও পড়ে ফেরত আনা → logout-এ মোছা।

> ⚠️ `localStorage`-এর মান user নিজে বদলাতে পারে (যেমন `role`)। তাই এটা UI-র সুবিধার জন্য, নিরাপত্তার জন্য নয়।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
Key-র নাম `cf_user` সব জায়গায় একই।

> ℹ️ আজ প্রজেক্ট ফোল্ডারে কোনো ফাইল বদলায়নি; আগের ক্লাসের ফাইল দিয়েই অনুশীলন করবেন।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ ক্লাস শেষে দেওয়া হবে।
- এই ক্লাসে আলাদা অ্যাসাইনমেন্ট নেই।

## ✅ কাজ শেষে Git commit

```bash
git add .
git commit -m "feat(class-11-env-localstorage): complete lesson milestone"
```
