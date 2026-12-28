# Class 12: Async Error Handling, Loading Spinners & Toast Feedback

| | |
|---|---|
| **Module** | ClientFlow Pro Micro-SaaS Capstone |
| **Start from** | `class-11-env-localstorage/project` |
| **End result** | `class-12-error-loading-states/project` |
| **Time plan** | 20 min concept · 65 min live coding · 15 min Q&A & git commit |

---

## 🎯 এই ক্লাসে কী শিখবে
`try / catch / finally`, loading state, toast notification।

## 🧰 ক্লাসের আগে মেন্টরের সেটআপ
DevTools → Network → **Offline** / **Slow 4G** দিয়ে error ও loading দেখানোর প্রস্তুতি।

## 💻 কোড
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

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ (15টি MCQ): [MCQ-QUIZ.txt](MCQ-QUIZ.txt)
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ ক্লাস শেষে Git commit

```bash
git add .
git commit -m "feat(class-12-error-loading-states): complete lesson milestone"
```
