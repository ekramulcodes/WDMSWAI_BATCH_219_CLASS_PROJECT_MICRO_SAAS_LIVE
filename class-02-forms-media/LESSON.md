# Class 02: Lead Capture Forms, Inputs & Native Validation

⬅️ আগের ক্লাস: [Class 01: Semantic HTML5 & SaaS Landing Page Skeleton](../class-01-html5-semantics/LESSON.md)  
➡️ পরের ক্লাস: [Class 03: Tailwind CSS Setup, Design Tokens & Typography](../class-03-tailwind-intro/LESSON.md)

**আগে জানা দরকার:** [ক্লাস 01](../class-01-html5-semantics/LESSON.md)

---

## 🎯 এই ক্লাসে কী শিখবেন
Login form: `label`, `input type`, `required`, `minlength`, `select`।

## 🧰 এই প্রজেক্টের সেটআপ

### শুরুতে যা লাগবে
- ক্লাস ১-এর প্রজেক্ট, VS Code, Live Server, Chrome

### শূন্য থেকে ধাপে ধাপে
1. ক্লাস ১-এর `clientflow-pro` ফোল্ডার VS Code-এ খুলুন।
2. `public/login.html` ফাইল বানান।
3. `public/dashboard.html` placeholder ফাইল বানান (নিচের সম্পূর্ণ ফাইল অংশে আছে)।
4. Live Server চালিয়ে `login.html` খুলুন।

### ⏳ কাজের মাঝখানে যে সেটআপ লাগবে (শুরুতে নয়)

| কখন | কী করবেন |
|---|---|
| form লেখা শেষ হলে | DevTools (F12) → Network ট্যাব খুলে Submit করুন, URL-এ কী যায় দেখুন। |

### ⚠️ এগুলো না করলে প্রজেক্ট চলবে না
- input-এ `name` না দিলে URL-এ মান যাবে না।
- `label for` আর `input id` হুবহু একই হতে হবে।

---

## 💻 কোড ও ব্যাখ্যা


`index.html` ক্লাস ১-এর মতোই। নতুন ফাইল `login.html`:

#### 📄 `public/login.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sign In — ClientFlow Pro</title>
</head>
<body>
  <main>
    <h1>Workspace Sign In</h1>
    <form action="dashboard.html" method="get">
      <label for="email">Work Email</label>
      <input id="email" name="email" type="email" value="founder@agency.com" required>

      <label for="password">Password</label>
      <input id="password" name="password" type="password" minlength="6" required>

      <label for="role">Workspace Role</label>
      <select id="role" name="role">
        <option value="agency_owner">Agency Owner (Full Access)</option>
        <option value="team_member">Team Member (CRM & Tasks Only)</option>
        <option value="admin">Platform Super Admin</option>
      </select>

      <button type="submit">Access SaaS</button>
    </form>
  </main>
</body>
</html>
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1–3** `<!DOCTYPE html>` … — HTML5 ডকুমেন্টের শুরু।
- **লাইন 4–5** `<meta charset="UTF-8">` … — Encoding ও মোবাইল viewport।
- **লাইন 6** `<title>Sign In — ClientFlow Pro</title>` — এই পেজের আলাদা title।
- **লাইন 8** `<body>` — দৃশ্যমান অংশ শুরু।
- **লাইন 9** `<main>` — মূল কনটেন্ট।
- **লাইন 10** `<h1>Workspace Sign In</h1>` — পেজের শিরোনাম।
- **লাইন 11** `<form action="dashboard.html" method="get">` — `action` — submit হলে কোথায় যাবে; `method="get"` হলে ডাটা URL-এ দেখা যায়।
- **লাইন 12** `<label for="email">Work Email</label>` — `label for="email"` — ক্লিক করলে `id="email"` input ফোকাস হয়।
- **লাইন 13** `<input id="email" name="email" type="email" value="founder@agency.com" required>` — `type="email"` ফরম্যাট চেক করে; `name` ছাড়া ডাটা submit হয় না; `required` খালি রাখতে দেয় না।
- **লাইন 15** `<label for="password">Password</label>` — Password-এর label।
- **লাইন 16** `<input id="password" name="password" type="password" minlength="6" required>` — `type="password"` লেখা লুকায়; `minlength="6"` কমপক্ষে ৬ অক্ষর।
- **লাইন 18** `<label for="role">Workspace Role</label>` — Role dropdown-এর label।
- **লাইন 19** `<select id="role" name="role">` — `select` — তালিকা থেকে একটা বাছাই।
- **লাইন 20** `<option value="agency_owner">Agency Owner (Full Access)</option>` — Agency Owner; `value` যা server-এ যায়, ভেতরের লেখা যা user দেখে।
- **লাইন 21** `<option value="team_member">Team Member (CRM & Tasks Only)</option>` — Team Member — সীমিত access (ক্লাস ২০)।
- **লাইন 22** `<option value="admin">Platform Super Admin</option>` — Platform Admin।
- **লাইন 25** `<button type="submit">Access SaaS</button>` — `type="submit"` — form জমা দেয় ও validation চালায়।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

## ⚙️ কিভাবে কাজ করে
Submit ক্লিক → ব্রাউজার নিজেই validation চালায় → ঠিক থাকলে `dashboard.html?email=...&password=...&role=...` এ যায়।

> ℹ️ `dashboard.html` এখন শুধু একটা placeholder পেজ। ওখানে গিয়ে URL-এ password দেখে বুঝুন কেন আসল login-এ `GET` ব্যবহার করা যায় না।

## ▶️ চালিয়ে দেখুন
ভুল email, ৩ অক্ষরের password দিয়ে submit করুন; ব্রাউজারের বার্তা দেখুন।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
লাইন ২০–২২-এর role value (`agency_owner`, `team_member`, `admin`) হুবহু ক্লাস ২০-এর RBAC-এ লাগবে।

## 📦 এই ক্লাসের সম্পূর্ণ ফাইল

নিচের ফাইলগুলো আজ নতুন বা বদলানো। ওপরে পুরোটা দেখানো হয়নি, তাই এখান থেকে সম্পূর্ণ কোড নিন।

<details><summary><code>public/dashboard.html</code> (নতুন)</summary>

````html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Dashboard — ClientFlow Pro</title>
</head>
<body>
  <main>
    <h1>Dashboard</h1>
    <p>The real dashboard is built in the React classes.</p>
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
git commit -m "feat(class-02-forms-media): complete lesson milestone"
```
