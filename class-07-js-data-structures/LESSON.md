# Class 07: ES6 Data Structures & Dynamic Pricing/CRM Rendering

| | |
|---|---|
| **Module** | ClientFlow Pro Micro-SaaS Capstone |
| **Start from** | `class-06-components-animations/project` |
| **End result** | `class-07-js-data-structures/project` |
| **Time plan** | 20 min concept · 65 min live coding · 15 min Q&A & git commit |

---

## 🎯 এই ক্লাসে কী শিখবে
Array, object, function, `filter`, `reduce`, ES module।

## 🧰 ক্লাসের আগে মেন্টরের সেটআপ
1. **`public` ফোল্ডার** থেকে Live Server চালু করো।
2. DevTools Console খোলো এবং চালাও: `const m = await import('/assets/js/crm-logic.js')`
3. উদাহরণ ডাটা:
```js
const clients = [{ name: "Rahim Traders", status: "Lead" }, { name: "Nova Studio", status: "Active Client" }];
const invoices = [{ amount: 500, status: "Paid" }, { amount: "200", status: "Unpaid" }];
m.filterClients(clients, "lead");
m.calculatePaidRevenue(invoices);
```

## 💻 কোড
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
Data → function → নতুন result। মূল array বদলায় না (pure function)। এই ফোল্ডারে `api.js`-ও আছে, সেটা ক্লাস ১০-এ পড়াবে। `crm-logic.js` এখনো `index.html`-এ যুক্ত নয়, তাই Console থেকে চালাচ্ছি।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
লাইন ৯–১০ → `ClientsCRM.jsx` search (লাইন ৫৪–৫৭)। লাইন ১৪–১৬ → `Code.gs` `getStats` (লাইন ১৫১–১৫৩)।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ (15টি MCQ): [MCQ-QUIZ.txt](MCQ-QUIZ.txt)
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ ক্লাস শেষে Git commit

```bash
git add .
git commit -m "feat(class-07-js-data-structures): complete lesson milestone"
```
