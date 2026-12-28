# Class 05: AI-Assisted UI Generation & Refactoring to Clean Tailwind

| | |
|---|---|
| **Module** | ClientFlow Pro Micro-SaaS Capstone |
| **Start from** | `class-04-flexbox-grid/project` |
| **End result** | `class-05-ai-ui-to-tailwind/project` |
| **Time plan** | 20 min concept · 65 min live coding · 15 min Q&A & git commit |

---

## 🎯 এই ক্লাসে কী শিখবে
AI-generated কোড অন্ধভাবে না নিয়ে audit ও refactor করা।

## 🧰 ক্লাসের আগে মেন্টরের সেটআপ
1. `class-05-ai-ui-to-tailwind/ai-raw-output.html` খুলে রাখো।
2. যেকোনো একটা AI chat tool খোলা রাখো prompt দেখানোর জন্য।
3. উদাহরণ prompt: *"Create a responsive SaaS hero section using semantic HTML and Tailwind. No inline styles, buttons must be real `<a>` or `<button>`."*

## 💻 কোড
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

## ⚙️ Audit checklist (স্টুডেন্টকে মুখস্থ করাও)
1. Semantic tag আছে? 2. Heading order ঠিক? 3. Button/link আসল? 4. মোবাইলে ঠিক? 5. অকেজো function/class আছে? 6. Secret key কোডে বসানো?

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
পরের সব ক্লাসে AI ব্যবহার করলেও এই checklist চালাবে।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ (15টি MCQ): [MCQ-QUIZ.txt](MCQ-QUIZ.txt)
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ ক্লাস শেষে Git commit

```bash
git add .
git commit -m "feat(class-05-ai-ui-to-tailwind): complete lesson milestone"
```
