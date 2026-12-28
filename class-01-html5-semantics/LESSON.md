# Class 01: Semantic HTML5 & SaaS Landing Page Skeleton

⬅️ এটাই প্রথম ক্লাস  
➡️ পরের ক্লাস: [Class 02: Lead Capture Forms, Inputs & Native Validation](../class-02-forms-media/LESSON.md)

---

## 🎯 এই ক্লাসে কী শিখবেন
Semantic HTML দিয়ে ClientFlow Pro-র landing page-এর কঙ্কাল (skeleton)। এখনো কোনো CSS নেই, শুধু structure।

## 🧰 এই প্রজেক্টের সেটআপ

### শুরুতে যা লাগবে
- কম্পিউটার (Windows/Mac/Linux) ও ইন্টারনেট
- VS Code (code.visualstudio.com থেকে)
- VS Code extension: Live Server
- Google Chrome
- Git (git-scm.com থেকে)

### শূন্য থেকে ধাপে ধাপে
1. VS Code, Chrome ও Git ইনস্টল করুন।
2. VS Code-এর Extensions (Ctrl+Shift+X) থেকে Live Server ইনস্টল করুন।
3. Terminal-এ `git --version` লিখে দেখুন version আসে কি না।
4. প্রথমবার Git ব্যবহার করলে নিজের নাম ও email সেট করুন: `git config --global user.name "Your Name"` এবং `git config --global user.email "you@example.com"`।
5. `clientflow-pro` নামে ফোল্ডার বানান, তার ভেতরে `public` ও `public/assets/images` ফোল্ডার বানান।
6. `clientflow-pro` ফোল্ডারটা VS Code-এ খুলুন, তারপর `git init` চালান।
7. নিচের "এই ক্লাসের সম্পূর্ণ ফাইল" অংশ থেকে `favicon.svg` ও `logo.svg` বানান।
8. `public/index.html` ফাইল বানিয়ে কোড লেখা শুরু করুন।
9. ফাইলে right click → Open with Live Server।

### ⚠️ এগুলো না করলে প্রজেক্ট চলবে না
- ফাইলের নাম `index.html.txt` হয়ে গেলে পেজ খুলবে না।
- ছবি/favicon না দেখালে path মিলিয়ে দেখুন: `public/assets/images/`।

---

## 💻 কোড ও ব্যাখ্যা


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
- **লাইন 17** `<li><a href="login.html">Sign In</a></li>` — `login.html` পেজে যায় (আজ ছোট placeholder পেজ; আসল form ক্লাস ২-এ)।
- **লাইন 21** `<main>` — `main` — পেজের মূল কনটেন্ট, একটা পেজে একটাই।
- **লাইন 22** `<section id="hero">` — Hero section — প্রথম দেখায় যা বিক্রি করে।
- **লাইন 23** `<h1>Close Leads Faster & Automate Client Operations</h1>` — `h1` — পেজের প্রধান শিরোনাম, একটাই রাখবেন।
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

## ▶️ চালিয়ে দেখুন
`public/index.html`-এ right click → **Open with Live Server**।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
- Hero-র লেখা (লাইন ২৩–২৪) আর তিনটা প্ল্যান (লাইন ৪৪–৪৬) ক্লাস ১৩-তে `LandingPage.jsx`-এ যাবে।
- `$0 / $19 / $49` আর "৫ client" — পুরো কোর্সের business rule।

## ⚠️ সাধারণ ভুল
একাধিক `h1`, সব জায়গায় `div`, `href="#pricing"` দিয়ে `id="pricing"` না দেওয়া।

## 📦 এই ক্লাসের সম্পূর্ণ ফাইল

নিচের ফাইলগুলো আজ নতুন বা বদলানো। ওপরে পুরোটা দেখানো হয়নি, তাই এখান থেকে সম্পূর্ণ কোড নিন।

<details><summary><code>public/assets/images/favicon.svg</code> (নতুন)</summary>

````xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1b5ef5"/><text x="32" y="43" font-family="Arial, sans-serif" font-size="26" font-weight="700" text-anchor="middle" fill="#fff">CF</text></svg>
````

</details>

<details><summary><code>public/assets/images/logo.svg</code> (নতুন)</summary>

````xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 48"><rect width="44" height="44" x="2" y="2" rx="12" fill="#1b5ef5"/><text x="24" y="31" font-family="Inter, Arial, sans-serif" font-size="20" font-weight="700" text-anchor="middle" fill="#fff">CF</text><text x="58" y="31" font-family="Poppins, Arial, sans-serif" font-size="22" font-weight="700" fill="#0f172a">ClientFlow Pro</text></svg>
````

</details>

<details><summary><code>public/login.html</code> (নতুন)</summary>

````html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sign In — ClientFlow Pro</title>
</head>
<body>
  <main>
    <h1>Sign In</h1>
    <p>The sign-in form is built in Class 02.</p>
    <a href="index.html">Back to home</a>
  </main>
</body>
</html>
````

</details>

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ ক্লাস শেষে দেওয়া হবে।
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ কাজ শেষে Git commit

```bash
git add .
git commit -m "feat(class-01-html5-semantics): complete lesson milestone"
```
