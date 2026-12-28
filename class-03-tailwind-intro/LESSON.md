# Class 03: Tailwind CSS Setup, Design Tokens & Typography

| | |
|---|---|
| **Module** | ClientFlow Pro Micro-SaaS Capstone |
| **Start from** | `class-02-forms-media/project` |
| **End result** | `class-03-tailwind-intro/project` |
| **Time plan** | 20 min concept · 65 min live coding · 15 min Q&A & git commit |

---

## 🎯 এই ক্লাসে কী শিখবে
Tailwind CSS utility class, design token (brand color, font), `@apply`।

## 🧰 ক্লাসের আগে মেন্টরের সেটআপ
1. Node.js LTS ইনস্টল করো: `node -v`, `npm -v`।
2. VS Code extension: **Tailwind CSS IntelliSense**।
3. ইন্টারনেট রাখো (CDN লাগবে)।
4. প্রজেক্ট ফোল্ডারে `npm install` (Tailwind **v3**; ক্লাস ১৩-র React অংশে v4 ব্যবহার হবে, দুটো আলাদা)।

## 💻 কোড
#### 📄 `public/index.html` (ফাইলের লাইন 1–28)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ClientFlow Pro — AI-Powered Business & Client Management SaaS</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="icon" href="assets/images/favicon.svg" type="image/svg+xml">
</head>
<body class="bg-slate-50 text-slate-800 antialiased">
  <header class="bg-white border-b border-slate-200 sticky top-0 z-50">
    <nav class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
      <a href="index.html" class="text-xl font-bold text-blue-600">ClientFlow Pro</a>
      <div class="flex items-center gap-6">
        <a href="#features" class="text-sm font-medium hover:text-blue-600">Features</a>
        <a href="#pricing" class="text-sm font-medium hover:text-blue-600">Pricing</a>
        <a href="login.html" class="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition">Sign In</a>
      </div>
    </nav>
  </header>

  <main class="max-w-6xl mx-auto px-6 py-16">
    <section class="text-center max-w-3xl mx-auto mb-20">
      <span class="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold mb-4">AI-Powered Agency & Freelancer OS</span>
      <h1 class="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Close Leads Faster & Automate Client Operations</h1>
      <p class="text-lg text-slate-600 mb-8">Manage leads, projects, invoices, webhooks, and AI follow-ups from one unified workspace.</p>
      <a href="login.html" class="inline-block px-8 py-4 rounded-xl bg-blue-600 text-white font-semibold shadow-lg hover:bg-blue-700 transition">Launch Workspace</a>
    </section>
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1–5** `<!DOCTYPE html>` … — আগের মতো document, encoding, viewport।
- **লাইন 6** `<title>ClientFlow Pro — AI-Powered Business & Client Management SaaS</title>` — Title আপডেট হলো।
- **লাইন 7** `<script src="https://cdn.tailwindcss.com"></script>` — **Tailwind CDN** — build ছাড়াই ব্রাউজারে class কাজ করে (শুধু শেখার জন্য, production-এ নয়)।
- **লাইন 8** `<link rel="icon" href="assets/images/favicon.svg" type="image/svg+xml">` — Favicon।
- **লাইন 10** `<body class="bg-slate-50 text-slate-800 antialiased">` — `bg-slate-50` হালকা ব্যাকগ্রাউন্ড, `text-slate-800` লেখার রং, `antialiased` মসৃণ ফন্ট।
- **লাইন 11** `<header class="bg-white border-b border-slate-200 sticky top-0 z-50">` — `sticky top-0 z-50` — স্ক্রল করলেও header ওপরে থাকে।
- **লাইন 12** `<nav class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">` — `max-w-6xl mx-auto` মাঝখানে সীমিত প্রস্থ; `flex justify-between` দুই প্রান্তে।
- **লাইন 13** `<a href="index.html" class="text-xl font-bold text-blue-600">ClientFlow Pro</a>` — Brand লিংক, `text-blue-600`।
- **লাইন 14** `<div class="flex items-center gap-6">` — মেনুগুলো `flex gap-6` দিয়ে পাশাপাশি।
- **লাইন 15–16** `<a href="#features" class="text-sm font-medium hover:text-blue-600">Features</a>` … — `hover:text-blue-600` — মাউস নিলে রং বদলায়।
- **লাইন 17** `<a href="login.html" class="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue...` — লিংককে button-এর মতো: padding, rounded, background, `transition`।
- **লাইন 22** `<main class="max-w-6xl mx-auto px-6 py-16">` — `py-16` ওপরে-নিচে ফাঁকা।
- **লাইন 23** `<section class="text-center max-w-3xl mx-auto mb-20">` — Hero মাঝখানে (`text-center`)।
- **লাইন 24** `<span class="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold mb-4">AI-P...` — ছোট badge (`rounded-full`)।
- **লাইন 25** `<h1 class="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Close Leads Faster & Automate Client Op...` — `text-4xl md:text-5xl` — বড় স্ক্রিনে বড় ফন্ট (responsive prefix)।
- **লাইন 26** `<p class="text-lg text-slate-600 mb-8">Manage leads, projects, invoices, webhooks, and AI follow-ups from o...` — Subtitle।
- **লাইন 27** `<a href="login.html" class="inline-block px-8 py-4 rounded-xl bg-blue-600 text-white font-semibold shadow-l...` — বড় CTA button, `shadow-lg`।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### 📄 `public/index.html` (ফাইলের লাইন 30–70)

```html
    <section id="pricing" class="grid md:grid-cols-3 gap-6">
      <article class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:-translate-y-1 transition">
        <h2 class="text-2xl font-bold">Free</h2>
        <p class="text-3xl font-extrabold text-blue-600 my-3">$0</p>
        <p class="text-sm text-slate-500 mb-6">Up to 5 Clients • Basic CRM</p>
        <ul class="space-y-2 text-sm mb-8">
          <li>✓ Client Directory</li>
          <li>✓ 1 Workspace</li>
          <li>✓ Manual Follow-ups</li>
        </ul>
        <a href="login.html" class="block text-center py-2.5 rounded-lg border border-blue-600 text-blue-600 font-semibold hover:bg-blue-50">Choose Free</a>
      </article>

      <article class="bg-white p-8 rounded-2xl border-2 border-blue-600 shadow-md hover:-translate-y-1 transition">
        <span class="text-xs font-bold uppercase text-blue-600">Most Popular</span>
        <h2 class="text-2xl font-bold">Pro</h2>
        <p class="text-3xl font-extrabold text-blue-600 my-3">$19/mo</p>
        <p class="text-sm text-slate-500 mb-6">Unlimited Clients • AI Replies</p>
        <ul class="space-y-2 text-sm mb-8">
          <li>✓ Gemini AI Lead Replies</li>
          <li>✓ Automated Invoices</li>
          <li>✓ Webhook Triggers</li>
        </ul>
        <a href="login.html" class="block text-center py-2.5 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700">Choose Pro</a>
      </article>

      <article class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:-translate-y-1 transition">
        <h2 class="text-2xl font-bold">Business</h2>
        <p class="text-3xl font-extrabold text-blue-600 my-3">$49/mo</p>
        <p class="text-sm text-slate-500 mb-6">Multi-User Team • Admin Controls</p>
        <ul class="space-y-2 text-sm mb-8">
          <li>✓ Unlimited Team Roles</li>
          <li>✓ Custom Webhooks</li>
          <li>✓ Priority Analytics</li>
        </ul>
        <a href="login.html" class="block text-center py-2.5 rounded-lg border border-blue-600 text-blue-600 font-semibold hover:bg-blue-50">Choose Business</a>
      </article>
    </section>
  </main>
</body>
</html>
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 30** `<section id="pricing" class="grid md:grid-cols-3 gap-6">` — `grid md:grid-cols-3 gap-6` — মোবাইলে ১ কলাম, `md` থেকে ৩ কলাম।
- **লাইন 31** `<article class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:-translate-y-1 transition">` — Pricing card: border, shadow, `hover:-translate-y-1` hover-এ একটু ওপরে ওঠে।
- **লাইন 32** `<h2 class="text-2xl font-bold">Free</h2>` — প্ল্যানের নাম।
- **লাইন 33** `<p class="text-3xl font-extrabold text-blue-600 my-3">$0</p>` — দাম, বড় ও bold।
- **লাইন 34** `<p class="text-sm text-slate-500 mb-6">Up to 5 Clients • Basic CRM</p>` — সীমা/বর্ণনা।
- **লাইন 35** `<ul class="space-y-2 text-sm mb-8">` — `space-y-2` item-গুলোর মাঝে ফাঁক।
- **লাইন 36–38** `<li>✓ Client Directory</li>` … — Free-র feature তালিকা।
- **লাইন 40** `<a href="login.html" class="block text-center py-2.5 rounded-lg border border-blue-600 text-blue-600 font-s...` — Outline button।
- **লাইন 43** `<article class="bg-white p-8 rounded-2xl border-2 border-blue-600 shadow-md hover:-translate-y-1 transition">` — Pro card — `border-2 border-blue-600` দিয়ে হাইলাইট।
- **লাইন 44** `<span class="text-xs font-bold uppercase text-blue-600">Most Popular</span>` — "Most Popular" label।
- **লাইন 45–47** `<h2 class="text-2xl font-bold">Pro</h2>` … — Pro-র নাম, দাম, বর্ণনা।
- **লাইন 48–51** `<ul class="space-y-2 text-sm mb-8">` … — Pro-র feature তালিকা।
- **লাইন 53** `<a href="login.html" class="block text-center py-2.5 rounded-lg bg-blue-600 text-white font-semibold hover:...` — Filled (প্রধান) button।
- **লাইন 56–59** `<article class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:-translate-y-1 transition">` … — Business card-এর শুরু, নাম, দাম, বর্ণনা।
- **লাইন 60–63** `<ul class="space-y-2 text-sm mb-8">` … — Business-এর feature তালিকা।
- **লাইন 65** `<a href="login.html" class="block text-center py-2.5 rounded-lg border border-blue-600 text-blue-600 font-s...` — Business button।
- **লাইন 70** `</html>` — পেজ শেষ।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### 📄 `tailwind.config.js`

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./public/**/*.html'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef6ff',
          100: '#d9eaff',
          500: '#337dff',
          600: '#1b5ef5',
          700: '#1449e1',
          900: '#19378f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `/** @type {import('tailwindcss').Config} */` — Editor-কে type hint দেয়।
- **লাইন 2** `module.exports = {` — Config export।
- **লাইন 3** `content: ['./public/**/*.html'],` — কোন ফাইলের class scan করে CSS বানাবে।
- **লাইন 4–5** `theme: {` … — `extend` — default theme রেখে নতুন কিছু যোগ।
- **লাইন 6–7** `colors: {` … — `brand` নামে নিজের রঙের সেট।
- **লাইন 8–13** `50: '#eef6ff',` … — হালকা (50) থেকে গাঢ় (900) shade।
- **লাইন 16** `fontFamily: {` — Font family অংশ।
- **লাইন 17** `sans: ['Inter', 'sans-serif'],` — `font-sans` → Inter।
- **লাইন 18** `display: ['Poppins', 'sans-serif'],` — `font-display` → Poppins।
- **লাইন 22** `plugins: [],` — কোনো plugin নেই।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### 📄 `src/input.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply font-sans text-slate-700 bg-slate-50;
  }
  h1, h2, h3 {
    @apply font-display font-semibold text-slate-900;
  }
}

@layer components {
  .btn-primary {
    @apply inline-block px-5 py-3 rounded-xl font-semibold bg-brand-600 text-white hover:bg-brand-700 transition;
  }
}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `@tailwind base;` — Tailwind-এর reset ও base style।
- **লাইন 2** `@tailwind components;` — Component layer।
- **লাইন 3** `@tailwind utilities;` — Utility class।
- **লাইন 5** `@layer base {` — Base layer-এ নিজের default style।
- **লাইন 6–7** `body {` … — সব পেজের body-র ফন্ট ও রং; `@apply` দিয়ে utility ব্যবহার।
- **লাইন 9–10** `h1, h2, h3 {` … — সব heading-এ Poppins।
- **লাইন 14–16** `@layer components {` … — `.btn-primary` নামে reusable button class।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### 📄 `package.json`

```json
{
  "name": "clientflow-pro-ui",
  "version": "1.0.0",
  "private": true,
  "devDependencies": {
    "tailwindcss": "^3.4.17"
  }
}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `{` — JSON শুরু।
- **লাইন 2–3** `"name": "clientflow-pro-ui",` … — প্রজেক্টের নাম ও version।
- **লাইন 4** `"private": true,` — `private` — ভুলে npm-এ publish হবে না।
- **লাইন 5–6** `"devDependencies": {` … — শুধু development-এ লাগে: Tailwind v3।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

## ⚙️ কিভাবে কাজ করে
এই পেজ **CDN** দিয়ে style হচ্ছে, তাই `tailwind.config.js` আর `input.css` পেজে প্রয়োগ হচ্ছে না। আসল build দেখাতে:

```bash
npx tailwindcss -i ./src/input.css -o ./public/assets/css/output.css --watch
```
তারপর CDN `<script>` সরিয়ে `<link rel="stylesheet" href="assets/css/output.css">` দাও।

> ⚠️ Nav-এ `#features` লিংক আছে কিন্তু এই ভার্সনে features section নেই। ক্লাস ৪-এ grid দিয়ে সেটা যোগ করাবো। `login.html` এখনো unstyled।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
লাইন ১২ (`max-w-6xl mx-auto`), লাইন ৩০ (responsive grid), pricing card pattern — React ভার্সনেও একই।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ (15টি MCQ): [MCQ-QUIZ.txt](MCQ-QUIZ.txt)
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ ক্লাস শেষে Git commit

```bash
git add .
git commit -m "feat(class-03-tailwind-intro): complete lesson milestone"
```
