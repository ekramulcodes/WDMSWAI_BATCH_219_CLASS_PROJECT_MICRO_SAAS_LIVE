# Class 07: ES6 Data Structures & Dynamic Pricing/CRM Rendering

⬅️ আগের ক্লাস: [Class 06: Interactive SaaS Components, Modals & Micro-Animations](../class-06-components-animations/LESSON.md)  
➡️ পরের ক্লাস: [Class 08: Real-Time Search & Multi-Field Pipeline Filtering](../class-08-search-filter-pipeline/LESSON.md)

**আগে জানা দরকার:** [ক্লাস 06](../class-06-components-animations/LESSON.md)

---

## 🎯 এই ক্লাসে কী শিখবেন
Array, object, function, `filter`, `reduce`, ES module।

## 🧰 এই প্রজেক্টের সেটআপ

### শুরুতে যা লাগবে
- ক্লাস ৬-এর প্রজেক্ট, VS Code, Live Server, Chrome

### শূন্য থেকে ধাপে ধাপে
1. `public/assets/js` ফোল্ডার বানান।
2. `crm-logic.js` ও `api.js` ফাইল বানান।
3. VS Code-এ `public` ফোল্ডারটাই খুলুন (File → Open Folder), তারপর `index.html` Live Server-এ চালান।

### ⏳ কাজের মাঝখানে যে সেটআপ লাগবে (শুরুতে নয়)

| কখন | কী করবেন |
|---|---|
| `crm-logic.js` লেখা শেষ হলে | DevTools Console-এ চালান `const m = await import('/assets/js/crm-logic.js')`, তারপর নিজের sample array দিয়ে function পরীক্ষা করুন। |

### ⚠️ এগুলো না করলে প্রজেক্ট চলবে না
- ফাইলে double click করে (`file://`) খুললে module import কাজ করবে না; Live Server লাগবে।
- Live Server `public` থেকে না চালালে `/assets/...` path পাবে না।

---

## 💻 কোড ও ব্যাখ্যা


#### 📄 `public/assets/js/crm-logic.js`

```js
// ClientFlow Pro JS Logic (Classes 7–12)
export const PLANS = [
  { name: "Free", price: 0, clientLimit: 5 },
  { name: "Pro", price: 19, clientLimit: Infinity },
  { name: "Business", price: 49, clientLimit: Infinity }
];

export function filterClients(clients, query) {
  const q = query.trim().toLowerCase();
  return clients.filter(c => c.name.toLowerCase().includes(q) || c.status.toLowerCase().includes(q));
}

export function calculatePaidRevenue(invoices) {
  return invoices
    .filter(inv => inv.status === "Paid")
    .reduce((sum, inv) => sum + Number(inv.amount || 0), 0);
}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `// ClientFlow Pro JS Logic (Classes 7–12)` — Comment — কোড চলে না।
- **লাইন 2** `export const PLANS = [` — `export const` — অন্য ফাইল থেকে import করা যাবে; `PLANS` একটা array।
- **লাইন 3** `{ name: "Free", price: 0, clientLimit: 5 },` — Free: দাম ০, সীমা ৫ (প্রতিটা item একটা object)।
- **লাইন 4** `{ name: "Pro", price: 19, clientLimit: Infinity },` — Pro: `Infinity` মানে সীমাহীন।
- **লাইন 5** `{ name: "Business", price: 49, clientLimit: Infinity }` — Business প্ল্যান।
- **লাইন 8** `export function filterClients(clients, query) {` — Search function: client তালিকা ও খোঁজার শব্দ নেয়।
- **লাইন 9** `const q = query.trim().toLowerCase();` — `trim()` আগে-পিছের space কাটে, `toLowerCase()` ছোট হাতের করে।
- **লাইন 10** `return clients.filter(c => c.name.toLowerCase().includes(q) || c.status.toLowerCase().includes(q));` — `filter` শর্ত মানা item দিয়ে **নতুন** array দেয়; `includes` আংশিক মিল; `\|\|` মানে নাম অথবা status।
- **লাইন 13** `export function calculatePaidRevenue(invoices) {` — Paid আয় হিসাব।
- **লাইন 14** `return invoices` — invoice তালিকা থেকে শুরু (method chain)।
- **লাইন 15** `.filter(inv => inv.status === "Paid")` — শুধু `"Paid"` invoice রাখে।
- **লাইন 16** `.reduce((sum, inv) => sum + Number(inv.amount || 0), 0);` — `reduce` সব যোগ করে একটা সংখ্যা বানায়; `Number()` string-কে সংখ্যা করে; `\|\| 0` খালি হলে ০; শেষের `0` শুরুর মান।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

## ⚙️ কিভাবে কাজ করে
Data → function → নতুন result। মূল array বদলায় না (pure function)। এই ফোল্ডারে `api.js`-ও আছে, সেটা ক্লাস ১০-এ শিখবেন। `crm-logic.js` এখনো `index.html`-এ যুক্ত নয়, তাই Console থেকে চালাবেন।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
লাইন ৯–১০ → `ClientsCRM.jsx` search (লাইন ৫৪–৫৭)। লাইন ১৪–১৬ → `Code.gs` `getStats` (লাইন ১৫১–১৫৩)।

## 📦 এই ক্লাসের সম্পূর্ণ ফাইল

নিচের ফাইলগুলো আজ নতুন বা বদলানো। ওপরে পুরোটা দেখানো হয়নি, তাই এখান থেকে সম্পূর্ণ কোড নিন।

<details><summary><code>public/assets/js/api.js</code> (নতুন)</summary>

````js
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
````

</details>

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ ক্লাস শেষে দেওয়া হবে।
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ কাজ শেষে Git commit

```bash
git add .
git commit -m "feat(class-07-js-data-structures): complete lesson milestone"
```
