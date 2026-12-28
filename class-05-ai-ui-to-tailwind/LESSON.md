# Class 05: AI-Assisted UI Generation & Refactoring to Clean Tailwind

⬅️ আগের ক্লাস: [Class 04: Flexbox Navigation & Responsive Grid Layouts](../class-04-flexbox-grid/LESSON.md)  
➡️ পরের ক্লাস: [Class 06: Interactive SaaS Components, Modals & Micro-Animations](../class-06-components-animations/LESSON.md)

**আগে জানা দরকার:** [ক্লাস 04](../class-04-flexbox-grid/LESSON.md)

---

## 🎯 এই ক্লাসে কী শিখবেন
AI-generated কোড অন্ধভাবে না নিয়ে audit ও refactor করা।

## 🧰 এই প্রজেক্টের সেটআপ

### শুরুতে যা লাগবে
- ক্লাস ৪-এর প্রজেক্ট, ইন্টারনেট
- যেকোনো একটা AI chat tool-এর account

### শূন্য থেকে ধাপে ধাপে
1. `ai-raw-output.html` নামে ফাইল বানিয়ে নিচের "আগে" কোডটা রাখুন।
2. AI tool-এ prompt দিন: "Create a responsive SaaS hero section using semantic HTML and Tailwind. No inline styles, buttons must be real links or buttons."
3. AI-এর কোড checklist দিয়ে যাচাই করে `index.html`-এর hero refactor করুন।

### ⚠️ এগুলো না করলে প্রজেক্ট চলবে না
- AI tool-এ কখনো password, API key বা আসল মানুষের তথ্য দেবেন না।

---

## 💻 কোড ও ব্যাখ্যা


**আগে (AI-এর কাঁচা output):**
```html
<div class="box1"><div class="txtBig">Welcome to SaaS</div><div onclick="go()">Click</div></div>
```
সমস্যা: অর্থহীন class, `h1` নেই, `div` দিয়ে button (keyboard-এ চলে না), `go()` function-ই নেই।

**পরে (refactored):**

#### ✍️ Refactored hero

```html
<section class="text-center max-w-3xl mx-auto py-16">
  <h1 class="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Welcome to ClientFlow Pro</h1>
  <p class="text-lg text-slate-600 mb-8">Manage leads, invoices and AI follow-ups.</p>
  <a href="login.html" class="inline-block px-8 py-4 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 focus:ring-4">Get Started</a>
</section>
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `<section class="text-center max-w-3xl mx-auto py-16">` — অর্থবহ `section`, মাঝখানে সীমিত প্রস্থ
- **লাইন 2** `<h1 class="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Welcome to ClientFlow Pro</h1>` — আসল heading, responsive সাইজ
- **লাইন 3** `<p class="text-lg text-slate-600 mb-8">Manage leads, invoices and AI follow-ups.</p>` — Value বলা subtitle
- **লাইন 4** `<a href="login.html" class="inline-block px-8 py-4 rounded-xl bg-blue-600 text-white font-semibold hover:bg...` — আসল লিংক; keyboard focus দেখা যায়

## ⚙️ Audit checklist (মনে রাখুন)
1. Semantic tag আছে? 2. Heading order ঠিক? 3. Button/link আসল? 4. মোবাইলে ঠিক? 5. অকেজো function/class আছে? 6. Secret key কোডে বসানো?

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
পরের সব ক্লাসে AI ব্যবহার করলেও এই checklist দিয়ে যাচাই করবেন।

> ℹ️ আজ প্রজেক্ট ফোল্ডারে কোনো ফাইল বদলায়নি; আগের ক্লাসের ফাইল দিয়েই অনুশীলন করবেন।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ ক্লাস শেষে দেওয়া হবে।
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ কাজ শেষে Git commit

```bash
git add .
git commit -m "feat(class-05-ai-ui-to-tailwind): complete lesson milestone"
```
