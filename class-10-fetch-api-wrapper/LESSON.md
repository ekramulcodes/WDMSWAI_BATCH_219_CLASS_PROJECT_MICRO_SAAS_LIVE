# Class 10: Asynchronous Fetch & Centralized API Wrapper (`api.js`)

| | |
|---|---|
| **Module** | ClientFlow Pro Micro-SaaS Capstone |
| **Start from** | `class-09-financial-calculations/project` |
| **End result** | `class-10-fetch-api-wrapper/project` |
| **Time plan** | 20 min concept · 65 min live coding · 15 min Q&A & git commit |

---

## 🎯 এই ক্লাসে কী শিখবে
`async/await`, `fetch`, POST request আর এক জায়গায় API wrapper।

## 🧰 ক্লাসের আগে মেন্টরের সেটআপ
1. [webhook.site](https://webhook.site) থেকে একটা test URL নাও (request দেখার জন্য)। এটা public, তাই শুধু নকল ডাটা পাঠাবে।
2. ⚠️ Plain HTML-এ `import.meta.env` নেই — আজকের demo-তে লাইন ১ সাময়িকভাবে `const API_URL = "তোমার webhook.site URL";` করো। webhook.site-এর response-এ `{"success":true}` সেট করে দিও (Edit → Response), আর "Add CORS headers" চালু করো।

## 💻 কোড
#### 📄 `public/assets/js/api.js`

```js
const API_URL = import.meta.env.VITE_GAS_WEB_APP_URL;

export async function apiRequest(action, payload = {}, token = "") {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action, token, payload }),
  });
  const data = await response.json();
  if (!data.success) throw new Error(data.message || "API Request Failed");
  return data;
}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `const API_URL = import.meta.env.VITE_GAS_WEB_APP_URL;` — Backend URL environment variable থেকে (Vite-এ কাজ করে; ক্লাস ১১)।
- **লাইন 3** `export async function apiRequest(action, payload = {}, token = "") {` — `async` function; `payload` ও `token`-এর default মান আছে।
- **লাইন 4** `const response = await fetch(API_URL, {` — `fetch` request পাঠায়; `await` উত্তর আসা পর্যন্ত অপেক্ষা।
- **লাইন 5** `method: "POST",` — ডাটা পাঠাতে `POST`।
- **লাইন 6** `headers: { "Content-Type": "text/plain;charset=utf-8" },` — **সবচেয়ে গুরুত্বপূর্ণ লাইন:** `text/plain` দিলে ব্রাউজার CORS preflight (`OPTIONS`) পাঠায় না — Apps Script সেটা handle করতে পারে না।
- **লাইন 7** `body: JSON.stringify({ action, token, payload }),` — Object-কে JSON string বানিয়ে body-তে পাঠানো; `{ action, token, payload }` আমাদের API contract।
- **লাইন 9** `const data = await response.json();` — Response-এর JSON পড়া।
- **লাইন 10** `if (!data.success) throw new Error(data.message || "API Request Failed");` — `success` false হলে error `throw` — কল করা জায়গার `catch` ধরবে।
- **লাইন 11** `return data;` — সফল হলে ডাটা ফেরত।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

## ⚙️ কিভাবে কাজ করে
UI → `apiRequest("ACTION", payload)` → server → `{ success, ... }` → UI। সব request এক function দিয়ে যায়, তাই বদল এক জায়গায়।

## ▶️ চালিয়ে দেখাও
```js
const { apiRequest } = await import('/assets/js/api.js');
await apiRequest("PING", { hello: "class" });
```

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
লাইন ৬, ৭, ১০ — পুরো `services/api.js` এটাই।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ (15টি MCQ): [MCQ-QUIZ.txt](MCQ-QUIZ.txt)
- এই ক্লাসে আলাদা অ্যাসাইনমেন্ট নেই।

## ✅ ক্লাস শেষে Git commit

```bash
git add .
git commit -m "feat(class-10-fetch-api-wrapper): complete lesson milestone"
```
