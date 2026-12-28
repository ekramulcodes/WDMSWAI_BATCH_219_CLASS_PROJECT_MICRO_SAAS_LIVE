# Class 09: Dynamic Financial Calculations & KPI Aggregations

| | |
|---|---|
| **Module** | ClientFlow Pro Micro-SaaS Capstone |
| **Start from** | `class-08-search-filter-pipeline/project` |
| **End result** | `class-09-financial-calculations/project` |
| **Time plan** | 20 min concept · 65 min live coding · 15 min Q&A & git commit |

---

## 🎯 এই ক্লাসে কী শিখবে
Dashboard-এর KPI: Total Clients, Open Leads, Paid Revenue।

## 🧰 ক্লাসের আগে মেন্টরের সেটআপ
Console-এ sample `clients` ও `invoices` array তৈরি রাখো; হাতে হিসাব করে উত্তর আগে জেনে রাখো।

## 💻 কোড
ফাইনাল backend-এর হিসাব অংশ (ক্লাস ১৯-এ Apps Script-এ বসবে, আজ Console-এ একই logic চালাও):

#### 📄 `backend/Code.gs` (ফাইলের লাইন 147–155)

```js
function getStats(workspaceId) {
  const clients = getRowsByWorkspace("Clients", workspaceId);
  const invoices = getRowsByWorkspace("Invoices", workspaceId);
  const activeLeads = clients.filter((c) => c.status === "Lead").length;
  const revenue = invoices
    .filter((inv) => inv.status === "Paid")
    .reduce((sum, inv) => sum + Number(inv.amount || 0), 0);
  return { success: true, stats: { totalClients: clients.length, activeLeads, revenue } };
}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 147** `function getStats(workspaceId) {` — একটা workspace-এর stats।
- **লাইন 148** `const clients = getRowsByWorkspace("Clients", workspaceId);` — ঐ workspace-এর client-রা।
- **লাইন 149** `const invoices = getRowsByWorkspace("Invoices", workspaceId);` — ঐ workspace-এর invoice-গুলো।
- **লাইন 150** `const activeLeads = clients.filter((c) => c.status === "Lead").length;` — status `"Lead"` কতজন — `filter(...).length`।
- **লাইন 151** `const revenue = invoices` — Invoice থেকে হিসাব শুরু।
- **লাইন 152** `.filter((inv) => inv.status === "Paid")` — শুধু Paid।
- **লাইন 153** `.reduce((sum, inv) => sum + Number(inv.amount || 0), 0);` — `reduce` দিয়ে যোগ।
- **লাইন 154** `return { success: true, stats: { totalClients: clients.length, activeLeads, revenue } };` — তিনটা সংখ্যা এক object-এ ফেরত; `activeLeads,` হলো `activeLeads: activeLeads`-এর shorthand।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

**Bonus — conversion rate:**

#### ✍️ Console

```js
const active = clients.filter(c => c.status === "Active Client").length;
const rate = clients.length ? Math.round((active / clients.length) * 100) : 0;
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `const active = clients.filter(c => c.status === "Active Client").length;` — Active client সংখ্যা
- **লাইন 2** `const rate = clients.length ? Math.round((active / clients.length) * 100) : 0;` — শতাংশ; ০ দিয়ে ভাগ এড়াতে ternary

## ⚙️ কিভাবে কাজ করে
`filter` (বাছাই) → `reduce` (একটা মানে গুটানো)।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
`getStats`-এর key (`totalClients`, `activeLeads`, `revenue`) আর `Dashboard.jsx`-এর state-এর key হুবহু মিলতে হবে।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ (15টি MCQ): [MCQ-QUIZ.txt](MCQ-QUIZ.txt)
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ ক্লাস শেষে Git commit

```bash
git add .
git commit -m "feat(class-09-financial-calculations): complete lesson milestone"
```
