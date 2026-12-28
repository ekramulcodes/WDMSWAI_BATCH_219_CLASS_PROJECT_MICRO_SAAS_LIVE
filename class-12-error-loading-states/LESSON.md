# Class 12: Async Error Handling, Loading Spinners & Toast Feedback

⬅️ আগের ক্লাস: [Class 11: Environment Variables & LocalStorage Session Persistence](../class-11-env-localstorage/LESSON.md)  
➡️ পরের ক্লাস: [Class 13: React + Vite + DaisyUI Setup & Reusable Component Architecture](../class-13-react-vite-components/LESSON.md)

**আগে জানা দরকার:** [ক্লাস 10](../class-10-fetch-api-wrapper/LESSON.md) · [ক্লাস 11](../class-11-env-localstorage/LESSON.md)

---

## 🎯 এই ক্লাসে কী শিখবেন
`try / catch / finally`, loading state, toast notification।

## 🧰 এই প্রজেক্টের সেটআপ

### শুরুতে যা লাগবে
- ক্লাস ১১-এর প্রজেক্ট, Chrome DevTools

### শূন্য থেকে ধাপে ধাপে
1. নিচের `try / catch / finally` কোডটা পড়ুন (এটি React অ্যাপের অংশ, ক্লাস ১৩ থেকে চলবে)।
2. একই গঠনে Console-এ `apiRequest` call-এ error handling লিখুন।

### ⏳ কাজের মাঝখানে যে সেটআপ লাগবে (শুরুতে নয়)

| কখন | কী করবেন |
|---|---|
| কোড লেখার পরে | DevTools → Network → Offline চালু করে error দেখুন, তারপর বন্ধ করুন। |

### ⚠️ এগুলো না করলে প্রজেক্ট চলবে না
- Offline চালু রেখে ভুলে গেলে কোনো পেজ লোড হবে না।

---

## 💻 কোড ও ব্যাখ্যা


#### 📄 `frontend/src/pages/ClientsCRM.jsx` (ফাইলের লাইন 38–52)

```jsx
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
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 38** `const handleGenerateAI = async (client) => {` — একটা client-এর জন্য AI draft; `async`।
- **লাইন 39** `if (user.plan === "free") {` — Free প্ল্যান চেক।
- **লাইন 40** `return toast.error("AI Assistant requires Pro or Business plan.");` — `toast.error` দেখিয়ে `return` — নিচের কোড আর চলে না।
- **লাইন 42** `setGenerating(true);` — Loading শুরু।
- **লাইন 43** `try {` — `try` — ব্যর্থ হতে পারে এমন কোড।
- **লাইন 44** `const res = await apiRequest("AI_FOLLOWUP", { client }, user.token);` — Server call।
- **লাইন 45** `setAiDraft(res.reply);` — উত্তর state-এ রাখা।
- **লাইন 46** `toast.success("AI reply drafted!");` — সাফল্যের বার্তা।
- **লাইন 47** `} catch (err) {` — Error হলে এখানে আসে।
- **লাইন 48** `toast.error(err.message);` — Server-এর error message দেখানো।
- **লাইন 49** `} finally {` — `finally` — সফল বা ব্যর্থ, সবসময় চলে।
- **লাইন 50** `setGenerating(false);` — Loading বন্ধ; না দিলে button চিরকাল disabled থাকবে।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

## ⚙️ কিভাবে কাজ করে
`generating = true` → button disabled ও "Thinking..." → call → `finally`-তে `false`।

> ℹ️ `GET_CLIENTS`, `ADD_INVOICE`-এ কোনো `catch` নেই — এটাই অ্যাসাইনমেন্ট।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
`finally` (লাইন ৪৯–৫০) আর `toast.error(err.message)`।

> ℹ️ আজ প্রজেক্ট ফোল্ডারে কোনো ফাইল বদলায়নি; আগের ক্লাসের ফাইল দিয়েই অনুশীলন করবেন।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ ক্লাস শেষে দেওয়া হবে।
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ কাজ শেষে Git commit

```bash
git add .
git commit -m "feat(class-12-error-loading-states): complete lesson milestone"
```
