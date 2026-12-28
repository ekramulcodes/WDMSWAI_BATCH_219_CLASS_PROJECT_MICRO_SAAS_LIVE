# Class 11: Environment Variables & LocalStorage Session Persistence

| | |
|---|---|
| **Module** | ClientFlow Pro Micro-SaaS Capstone |
| **Start from** | `class-10-fetch-api-wrapper/project` |
| **End result** | `class-11-env-localstorage/project` |
| **Time plan** | 20 min concept · 65 min live coding · 15 min Q&A & git commit |

---

## 🎯 এই ক্লাসে কী শিখবে
Environment variable ও `localStorage` দিয়ে session মনে রাখা।

## 🧰 ক্লাসের আগে মেন্টরের সেটআপ
1. DevTools → Application → Local Storage খোলা রাখো।
2. `.env` আর `.env.example`-এর পার্থক্য বোঝানোর জন্য দুটো ফাইল বানিয়ে দেখাও।

## 💻 কোড
#### 📄 `frontend/.env.example`

```bash
VITE_GAS_WEB_APP_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `VITE_GAS_WEB_APP_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec` — `VITE_` দিয়ে শুরু variable-ই frontend-এ পাওয়া যায়।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

> ⚠️ `VITE_` variable ব্রাউজারে সবাই দেখতে পারে। এখানে শুধু public URL রাখো; `GEMINI_API_KEY` কখনো নয়।

ফাইনাল `AuthContext`-এর storage অংশ (আজ Console-এ প্রতিটা লাইন চালিয়ে দেখাও):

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

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ (15টি MCQ): [MCQ-QUIZ.txt](MCQ-QUIZ.txt)
- এই ক্লাসে আলাদা অ্যাসাইনমেন্ট নেই।

## ✅ ক্লাস শেষে Git commit

```bash
git add .
git commit -m "feat(class-11-env-localstorage): complete lesson milestone"
```
