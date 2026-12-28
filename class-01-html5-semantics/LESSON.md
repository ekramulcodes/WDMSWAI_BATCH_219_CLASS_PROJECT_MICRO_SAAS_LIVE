# Class 01: Semantic HTML5 & SaaS Landing Page Skeleton

| | |
|---|---|
| **Module** | ClientFlow Pro Micro-SaaS Capstone |
| **Start from** | `class-00-starter/project` |
| **End result** | `class-01-html5-semantics/project` |
| **Time plan** | 20 min concept · 65 min live coding · 15 min Q&A & git commit |

---

## 🎯 এই ক্লাসে কী শিখবে
Semantic HTML দিয়ে ClientFlow Pro-র landing page-এর কঙ্কাল (skeleton)। এখনো কোনো CSS নেই, শুধু structure।

## 🧰 ক্লাসের আগে মেন্টরের সেটআপ
1. VS Code ইনস্টল করো, সাথে **Live Server** extension।
2. Git ইনস্টল করো, `git --version` দিয়ে চেক করো।
3. `class-00-starter/project` স্টুডেন্টদের দাও (logo, favicon, database schema)।
4. Chrome-এ DevTools (F12) → Elements ট্যাব দেখানোর জন্য প্রস্তুত থাকো।

## 💻 কোড
#### 📄 `public/index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ClientFlow Pro — AI-Powered Client & Business SaaS</title>
  <meta name="description" content="Manage leads, projects, invoices, webhooks, and AI follow-ups from one unified workspace.">
  <link rel="icon" href="assets/images/favicon.svg" type="image/svg+xml">
</head>
<body>
  <header>
    <nav aria-label="Main navigation">
      <a href="index.html">ClientFlow Pro</a>
      <ul>
        <li><a href="#features">Features</a></li>
        <li><a href="#pricing">Pricing</a></li>
        <li><a href="login.html">Sign In</a></li>
      </ul>
    </nav>
  </header>
  <main>
    <section id="hero">
      <h1>Close Leads Faster & Automate Client Operations</h1>
      <p>Manage leads, projects, invoices, webhooks, and AI follow-ups from one unified workspace.</p>
      <a href="login.html">Launch Workspace</a>
    </section>
    <section id="features">
      <h2>Core SaaS Modules</h2>
      <article>
        <h3>Multi-Tenant Client CRM</h3>
        <p>Track leads, proposals, and active clients in isolated workspaces.</p>
      </article>
      <article>
        <h3>Gemini AI Follow-Up Assistant</h3>
        <p>Draft tailored B2B follow-up emails in one click.</p>
      </article>
      <article>
        <h3>Invoices & Outbound Webhooks</h3>
        <p>Generate invoices and trigger Zapier, Make, or Slack events automatically.</p>
      </article>
    </section>
    <section id="pricing">
      <h2>Simple Transparent Pricing</h2>
      <article><h3>Free — $0/mo</h3><p>Up to 5 Clients • Basic CRM</p></article>
      <article><h3>Pro — $19/mo</h3><p>Unlimited Clients • Gemini AI Replies • Webhooks</p></article>
      <article><h3>Business — $49/mo</h3><p>Multi-User Team Roles • Admin Controls</p></article>
    </section>
  </main>
  <footer>
    <p>&copy; 2026 ClientFlow Pro. Built at EasyLearn Institute.</p>
  </footer>
</body>
</html>
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `<!DOCTYPE html>` — ব্রাউজারকে জানায় এটা HTML5 ডকুমেন্ট।
- **লাইন 2** `<html lang="en">` — পুরো পেজের root; `lang="en"` screen reader ও search engine-কে ভাষা জানায়।
- **লাইন 3** `<head>` — `head` — পেজের তথ্য থাকে, স্ক্রিনে দেখা যায় না।
- **লাইন 4** `<meta charset="UTF-8">` — UTF-8 encoding, না দিলে `—`, `•`, বাংলা ভেঙে যেতে পারে।
- **লাইন 5** `<meta name="viewport" content="width=device-width, initial-scale=1.0">` — মোবাইলে পেজ ডিভাইসের প্রস্থ অনুযায়ী দেখায় (responsive-এর প্রথম শর্ত)।
- **লাইন 6** `<title>ClientFlow Pro — AI-Powered Client & Business SaaS</title>` — ব্রাউজার ট্যাব ও Google রেজাল্টের শিরোনাম।
- **লাইন 7** `<meta name="description" content="Manage leads, projects, invoices, webhooks, and AI follow-ups from one un...` — SEO description — সার্চ রেজাল্টে শিরোনামের নিচের লেখা।
- **লাইন 8** `<link rel="icon" href="assets/images/favicon.svg" type="image/svg+xml">` — ট্যাবের ছোট আইকন (favicon)।
- **লাইন 10** `<body>` — `body` — যা স্ক্রিনে দেখা যায় সব এর ভেতরে।
- **লাইন 11** `<header>` — `header` — পেজের ওপরের অংশ (semantic landmark)।
- **লাইন 12** `<nav aria-label="Main navigation">` — `nav` — navigation; `aria-label` screen reader-কে নাম বলে।
- **লাইন 13** `<a href="index.html">ClientFlow Pro</a>` — Brand নাম, ক্লিক করলে হোমে যায়।
- **লাইন 14** `<ul>` — `ul` — মেনুর তালিকা।
- **লাইন 15** `<li><a href="#features">Features</a></li>` — `#features` anchor — একই পেজের `id="features"` সেকশনে স্ক্রল করে।
- **লাইন 16** `<li><a href="#pricing">Pricing</a></li>` — `#pricing` সেকশনে যায়।
- **লাইন 17** `<li><a href="login.html">Sign In</a></li>` — `login.html` পেজে যায় (ক্লাস ২-এ বানাবো; আজ ক্লিক করলে 404 আসবে)।
- **লাইন 21** `<main>` — `main` — পেজের মূল কনটেন্ট, একটা পেজে একটাই।
- **লাইন 22** `<section id="hero">` — Hero section — প্রথম দেখায় যা বিক্রি করে।
- **লাইন 23** `<h1>Close Leads Faster & Automate Client Operations</h1>` — `h1` — পেজের প্রধান শিরোনাম, একটাই রাখবে।
- **লাইন 24** `<p>Manage leads, projects, invoices, webhooks, and AI follow-ups from one unified workspace.</p>` — প্রোডাক্ট কী করে তা এক লাইনে।
- **লাইন 25** `<a href="login.html">Launch Workspace</a>` — CTA (Call To Action) লিংক।
- **লাইন 27** `<section id="features">` — Features section; `id` দিয়ে nav লিংক একে খুঁজে পায়।
- **লাইন 28** `<h2>Core SaaS Modules</h2>` — `h2` — `h1`-এর পরের স্তর।
- **লাইন 29** `<article>` — `article` — স্বতন্ত্র কনটেন্ট ব্লক (একটা feature)।
- **লাইন 30** `<h3>Multi-Tenant Client CRM</h3>` — `h3` — feature-এর নাম।
- **লাইন 31** `<p>Track leads, proposals, and active clients in isolated workspaces.</p>` — Feature-এর বর্ণনা।
- **লাইন 33–36** `<article>` … — দ্বিতীয় feature: Gemini AI Follow-Up (ক্লাস ২১-এ সত্যিই বানাবো)।
- **লাইন 37–40** `<article>` … — তৃতীয় feature: Invoice ও Webhook (ক্লাস ২০ ও ২২)।
- **লাইন 42** `<section id="pricing">` — Pricing section।
- **লাইন 43** `<h2>Simple Transparent Pricing</h2>` — Section শিরোনাম।
- **লাইন 44** `<article><h3>Free — $0/mo</h3><p>Up to 5 Clients • Basic CRM</p></article>` — Free প্ল্যান — ৫টা client সীমা (ক্লাস ২৩-এ কোডে enforce হবে)।
- **লাইন 45** `<article><h3>Pro — $19/mo</h3><p>Unlimited Clients • Gemini AI Replies • Webhooks</p></article>` — Pro প্ল্যান $19 — AI ও webhook।
- **লাইন 46** `<article><h3>Business — $49/mo</h3><p>Multi-User Team Roles • Admin Controls</p></article>` — Business প্ল্যান $49 — team roles।
- **লাইন 49** `<footer>` — `footer` — পেজের নিচের অংশ।
- **লাইন 50** `<p>&copy; 2026 ClientFlow Pro. Built at EasyLearn Institute.</p>` — `&copy;` হলো © চিহ্নের HTML entity।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

## ⚙️ কিভাবে কাজ করে
ব্রাউজার ওপর থেকে নিচে HTML পড়ে DOM tree বানায়। Semantic tag দেখতে `div`-এর মতোই, কিন্তু অর্থ বহন করে — SEO ও accessibility ভালো হয়।

## ▶️ চালিয়ে দেখাও
`public/index.html`-এ right click → **Open with Live Server**।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
- Hero-র লেখা (লাইন ২৩–২৪) আর তিনটা প্ল্যান (লাইন ৪৪–৪৬) ক্লাস ১৩-তে `LandingPage.jsx`-এ যাবে।
- `$0 / $19 / $49` আর "৫ client" — পুরো কোর্সের business rule।

## ⚠️ সাধারণ ভুল
একাধিক `h1`, সব জায়গায় `div`, `href="#pricing"` দিয়ে `id="pricing"` না দেওয়া।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ (15টি MCQ): [MCQ-QUIZ.txt](MCQ-QUIZ.txt)
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ ক্লাস শেষে Git commit

```bash
git add .
git commit -m "feat(class-01-html5-semantics): complete lesson milestone"
```
