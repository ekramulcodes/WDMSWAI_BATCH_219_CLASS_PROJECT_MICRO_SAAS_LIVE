# Class 08: Real-Time Search & Multi-Field Pipeline Filtering

| | |
|---|---|
| **Module** | ClientFlow Pro Micro-SaaS Capstone |
| **Start from** | `class-07-js-data-structures/project` |
| **End result** | `class-08-search-filter-pipeline/project` |
| **Time plan** | 20 min concept · 65 min live coding · 15 min Q&A & git commit |

---

## 🎯 এই ক্লাসে কী শিখবে
Real-time, case-insensitive search ও status filter।

## 🧰 ক্লাসের আগে মেন্টরের সেটআপ
ক্লাস ৭-এর Live Server ও Console। ৫–৬টা sample client তৈরি রাখো।

## 💻 কোড
`public/search.html` নামে ছোট demo পেজ লাইভ বানাও:

#### ✍️ public/search.html

```html
<input id="q" placeholder="Search...">
<select id="status">
  <option value="">All</option>
  <option>Lead</option>
  <option>Proposal Sent</option>
  <option>Active Client</option>
</select>
<ul id="list"></ul>
<script type="module">
  import { filterClients } from "./assets/js/crm-logic.js";
  const clients = [
    { name: "Rahim Traders", status: "Lead" },
    { name: "Nova Studio", status: "Active Client" },
  ];
  const q = document.querySelector("#q");
  const status = document.querySelector("#status");
  const list = document.querySelector("#list");
  function render() {
    const result = filterClients(clients, q.value)
      .filter(c => !status.value || c.status === status.value);
    list.innerHTML = "";
    result.forEach(c => {
      const li = document.createElement("li");
      li.textContent = `${c.name} — ${c.status}`;
      list.appendChild(li);
    });
  }
  q.addEventListener("input", render);
  status.addEventListener("change", render);
  render();
</script>
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `<input id="q" placeholder="Search...">` — Search box
- **লাইন 2** `<select id="status">` — Status dropdown
- **লাইন 3** `<option value="">All</option>` — খালি মানে সব
- **লাইন 4** `<option>Lead</option>` — Lead
- **লাইন 5** `<option>Proposal Sent</option>` — Proposal পাঠানো
- **লাইন 6** `<option>Active Client</option>` — চলমান client
- **লাইন 8** `<ul id="list"></ul>` — ফলাফল এখানে বসবে
- **লাইন 9** `<script type="module">` — ES module চালু
- **লাইন 10** `import { filterClients } from "./assets/js/crm-logic.js";` — ক্লাস ৭-এর function reuse
- **লাইন 11** `const clients = [` — Sample data
- **লাইন 12** `{ name: "Rahim Traders", status: "Lead" },` — ১ম
- **লাইন 13** `{ name: "Nova Studio", status: "Active Client" },` — ২য়
- **লাইন 15** `const q = document.querySelector("#q");` — Input element ধরা
- **লাইন 16** `const status = document.querySelector("#status");` — Select ধরা
- **লাইন 17** `const list = document.querySelector("#list");` — তালিকা ধরা
- **লাইন 18** `function render() {` — বর্তমান filter অনুযায়ী পুনরায় আঁকা
- **লাইন 19** `const result = filterClients(clients, q.value)` — আগে নাম/status search
- **লাইন 20** `.filter(c => !status.value || c.status === status.value);` — তারপর dropdown filter
- **লাইন 21** `list.innerHTML = "";` — পুরোনো ফলাফল মোছা
- **লাইন 22** `result.forEach(c => {` — প্রতিটা client-এর জন্য
- **লাইন 23** `const li = document.createElement("li");` — নতুন `li`
- **লাইন 24** `` li.textContent = `${c.name} — ${c.status}`; `` — `textContent` HTML injection থেকে বাঁচায়
- **লাইন 25** `list.appendChild(li);` — তালিকায় যোগ
- **লাইন 28** `q.addEventListener("input", render);` — প্রতি অক্ষর টাইপে চলে
- **লাইন 29** `status.addEventListener("change", render);` — Dropdown বদলালে চলে
- **লাইন 30** `render();` — প্রথমবার দেখানো

ফাইনাল React কোডে একই কাজ:

#### 📄 `frontend/src/pages/ClientsCRM.jsx` (ফাইলের লাইন 54–57)

```jsx
  const filtered = clients.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.status.toLowerCase().includes(search.toLowerCase())
  );
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 54** `const filtered = clients.filter((c) =>` — `clients` থেকে নতুন `filtered` array।
- **লাইন 55** `c.name.toLowerCase().includes(search.toLowerCase()) ||` — নাম মিলছে কি (দুই পাশই lowercase)।
- **লাইন 56** `c.status.toLowerCase().includes(search.toLowerCase())` — অথবা status মিলছে কি।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

## ⚙️ কিভাবে কাজ করে
Input event → filter → পুনরায় render। React-এ এই শেষ ধাপ নিজে থেকে হয়।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
Status-এর তিনটা মান হুবহু এক রাখতে হবে: `Lead`, `Proposal Sent`, `Active Client`।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ (15টি MCQ): [MCQ-QUIZ.txt](MCQ-QUIZ.txt)
- এই ক্লাসে আলাদা অ্যাসাইনমেন্ট নেই।

## ✅ ক্লাস শেষে Git commit

```bash
git add .
git commit -m "feat(class-08-search-filter-pipeline): complete lesson milestone"
```
