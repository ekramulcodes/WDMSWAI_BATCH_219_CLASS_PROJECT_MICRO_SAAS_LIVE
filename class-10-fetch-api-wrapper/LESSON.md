# Class 10: Asynchronous Fetch & Centralized API Wrapper (`api.js`)

⬅️ আগের ক্লাস: [Class 09: Dynamic Financial Calculations & KPI Aggregations](../class-09-financial-calculations/LESSON.md)  
➡️ পরের ক্লাস: [Class 11: Environment Variables & LocalStorage Session Persistence](../class-11-env-localstorage/LESSON.md)

**আগে জানা দরকার:** [ক্লাস 07](../class-07-js-data-structures/LESSON.md) · [ক্লাস 09](../class-09-financial-calculations/LESSON.md)

---

## 🎯 এই ক্লাসে কী শিখবেন
`async/await`, `fetch`, POST request আর এক জায়গায় API wrapper।

## 🧰 এই প্রজেক্টের সেটআপ

### শুরুতে যা লাগবে
- ক্লাস ৯-এর প্রজেক্ট, ইন্টারনেট, Live Server
- webhook.site (account লাগে না)

### শূন্য থেকে ধাপে ধাপে
1. `public` ফোল্ডার খুলে Live Server চালান।
2. `public/assets/js/api.js`-এর কোড পড়ুন ও লিখুন।

### ⏳ কাজের মাঝখানে যে সেটআপ লাগবে (শুরুতে নয়)

| কখন | কী করবেন |
|---|---|
| `api.js` লেখা শেষ হলে | webhook.site খুলে নিজের unique URL কপি করুন; Edit থেকে response body `{"success":true}` সেট করুন ও CORS headers চালু করুন। |
| তার পরে | Console-এ `window.API_URL = "আপনার URL"` চালান, তারপর `const { apiRequest } = await import('/assets/js/api.js')` ও `await apiRequest("PING", { hello: "class" })`। |

### ⚠️ এগুলো না করলে প্রজেক্ট চলবে না
- `window.API_URL` import-এর আগে সেট করতে হবে; ভুল হলে পেজ refresh করে আবার করুন।
- webhook.site public — শুধু নকল ডাটা পাঠাবেন।

---

## 💻 কোড ও ব্যাখ্যা


#### 📄 `public/assets/js/api.js`

```js
const API_URL = import.meta.env?.VITE_GAS_WEB_APP_URL ?? globalThis.API_URL;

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

- **লাইন 1** `const API_URL = import.meta.env?.VITE_GAS_WEB_APP_URL ?? globalThis.API_URL;` — Backend URL: Vite-এ environment variable থেকে (ক্লাস ১১); plain HTML-এ `?.` error আটকায় আর `??` দিয়ে `globalThis.API_URL` নেয়।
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

## ▶️ চালিয়ে দেখুন
```js
const { apiRequest } = await import('/assets/js/api.js');
await apiRequest("PING", { hello: "class" });
```

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
লাইন ৬, ৭, ১০ — পুরো `services/api.js` এটাই।

> ℹ️ আজ প্রজেক্ট ফোল্ডারে কোনো ফাইল বদলায়নি; আগের ক্লাসের ফাইল দিয়েই অনুশীলন করবেন।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ ক্লাস শেষে দেওয়া হবে।
- এই ক্লাসে আলাদা অ্যাসাইনমেন্ট নেই।

## ✅ কাজ শেষে Git commit

```bash
git add .
git commit -m "feat(class-10-fetch-api-wrapper): complete lesson milestone"
```
