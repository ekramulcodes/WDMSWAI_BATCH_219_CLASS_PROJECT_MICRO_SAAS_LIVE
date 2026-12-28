# Class 04: Flexbox Navigation & Responsive Grid Layouts

⬅️ আগের ক্লাস: [Class 03: Tailwind CSS Setup, Design Tokens & Typography](../class-03-tailwind-intro/LESSON.md)  
➡️ পরের ক্লাস: [Class 05: AI-Assisted UI Generation & Refactoring to Clean Tailwind](../class-05-ai-ui-to-tailwind/LESSON.md)

**আগে জানা দরকার:** [ক্লাস 03](../class-03-tailwind-intro/LESSON.md)

---

## 🎯 এই ক্লাসে কী শিখবেন
Flexbox (এক দিকে সাজানো) বনাম Grid (সারি + কলাম)।

## 🧰 এই প্রজেক্টের সেটআপ

### শুরুতে যা লাগবে
- ক্লাস ৩-এর প্রজেক্ট, ইন্টারনেট, Chrome DevTools
- নতুন কিছু ইনস্টল করতে হবে না

### শূন্য থেকে ধাপে ধাপে
1. আগের প্রজেক্ট খুলে `public/index.html` Live Server-এ চালান।
2. নিচের কোড দেখে flex ও grid অংশগুলো লিখুন ও পরীক্ষা করুন।

### ⏳ কাজের মাঝখানে যে সেটআপ লাগবে (শুরুতে নয়)

| কখন | কী করবেন |
|---|---|
| কোড লেখার পরে | DevTools-এ Ctrl+Shift+M চেপে 375px, 768px, 1280px প্রস্থে পরীক্ষা করুন। |

### ⚠️ এগুলো না করলে প্রজেক্ট চলবে না
- `md:` class কাজ না করলে viewport meta আছে কি না দেখুন।

---

## 💻 কোড ও ব্যাখ্যা


প্রথমে ক্লাস ৩-এর কোডের flex/grid অংশগুলো ভেঙে দেখুন:

#### 📄 `public/index.html` (ফাইলের লাইন 11–19)

```html
  <header class="bg-white border-b border-slate-200 sticky top-0 z-50">
    <nav class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
      <a href="index.html" class="text-xl font-bold text-blue-600">ClientFlow Pro</a>
      <div class="flex items-center gap-6">
        <a href="#features" class="text-sm font-medium hover:text-blue-600">Features</a>
        <a href="#pricing" class="text-sm font-medium hover:text-blue-600">Pricing</a>
        <a href="login.html" class="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition">Sign In</a>
      </div>
    </nav>
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 11** `<header class="bg-white border-b border-slate-200 sticky top-0 z-50">` — Sticky header।
- **লাইন 12** `<nav class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">` — `flex items-center justify-between` — `items-center` উল্লম্বে মাঝে, `justify-between` দুই প্রান্তে।
- **লাইন 13** `<a href="index.html" class="text-xl font-bold text-blue-600">ClientFlow Pro</a>` — বাম প্রান্তের item।
- **লাইন 14** `<div class="flex items-center gap-6">` — ভেতরে আরেকটা flex container; `gap-6` ফাঁক।
- **লাইন 15–17** `<a href="#features" class="text-sm font-medium hover:text-blue-600">Features</a>` … — মেনু item তিনটা এক সারিতে।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

তারপর **Features grid** নিজে নতুন করে লিখুন (ফোল্ডারের `index.html`-এ তৈরি অবস্থায় আছে, hero আর pricing-এর মাঝে):

#### ✍️ index.html — Features grid

```html
<section id="features" class="grid gap-6 md:grid-cols-3 mb-20">
  <article class="bg-white p-6 rounded-2xl border border-slate-200">
    <h3 class="font-bold mb-2">Client CRM</h3>
    <p class="text-sm text-slate-600">Track leads in isolated workspaces.</p>
  </article>
  <article class="bg-white p-6 rounded-2xl border border-slate-200">
    <h3 class="font-bold mb-2">AI Follow-Up</h3>
    <p class="text-sm text-slate-600">Draft emails in one click.</p>
  </article>
  <article class="bg-white p-6 rounded-2xl border border-slate-200">
    <h3 class="font-bold mb-2">Invoices & Webhooks</h3>
    <p class="text-sm text-slate-600">Trigger Zapier or Slack automatically.</p>
  </article>
</section>
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `<section id="features" class="grid gap-6 md:grid-cols-3 mb-20">` — `id` দিয়ে nav লিংক কাজ করবে; মোবাইলে ১ কলাম, `md`-তে ৩ কলাম
- **লাইন 2** `<article class="bg-white p-6 rounded-2xl border border-slate-200">` — Feature card
- **লাইন 3** `<h3 class="font-bold mb-2">Client CRM</h3>` — শিরোনাম
- **লাইন 4** `<p class="text-sm text-slate-600">Track leads in isolated workspaces.</p>` — বর্ণনা
- **লাইন 6** `<article class="bg-white p-6 rounded-2xl border border-slate-200">` — দ্বিতীয় card
- **লাইন 7** `<h3 class="font-bold mb-2">AI Follow-Up</h3>` — শিরোনাম
- **লাইন 8** `<p class="text-sm text-slate-600">Draft emails in one click.</p>` — বর্ণনা
- **লাইন 10** `<article class="bg-white p-6 rounded-2xl border border-slate-200">` — তৃতীয় card
- **লাইন 11** `<h3 class="font-bold mb-2">Invoices & Webhooks</h3>` — শিরোনাম
- **লাইন 12** `<p class="text-sm text-slate-600">Trigger Zapier or Slack automatically.</p>` — বর্ণনা

## ⚙️ কিভাবে কাজ করে
Flex: navbar, button group। Grid: card তালিকা। `md:` মানে ৭৬৮px ও তার বেশি — Tailwind mobile-first।

## ▶️ চালিয়ে দেখুন
375px-এ card নিচে নিচে, 768px-এ পাশাপাশি।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
`ClientsCRM.jsx`-এর `grid lg:grid-cols-3` + `lg:col-span-2` আর `Dashboard.jsx`-এর `grid md:grid-cols-3` এই ধারণার ওপর।

> ℹ️ ক্লাস ৩ ও ৪-এর `index.html` একই; আজকের ফোকাস layout বোঝা ও নিজে লেখা।

> ℹ️ আজ প্রজেক্ট ফোল্ডারে কোনো ফাইল বদলায়নি; আগের ক্লাসের ফাইল দিয়েই অনুশীলন করবেন।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ ক্লাস শেষে দেওয়া হবে।
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ কাজ শেষে Git commit

```bash
git add .
git commit -m "feat(class-04-flexbox-grid): complete lesson milestone"
```
