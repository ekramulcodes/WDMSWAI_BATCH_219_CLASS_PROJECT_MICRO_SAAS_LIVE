# Class 06: Interactive SaaS Components, Modals & Micro-Animations

⬅️ আগের ক্লাস: [Class 05: AI-Assisted UI Generation & Refactoring to Clean Tailwind](../class-05-ai-ui-to-tailwind/LESSON.md)  
➡️ পরের ক্লাস: [Class 07: ES6 Data Structures & Dynamic Pricing/CRM Rendering](../class-07-js-data-structures/LESSON.md)

**আগে জানা দরকার:** [ক্লাস 03](../class-03-tailwind-intro/LESSON.md) · [ক্লাস 04](../class-04-flexbox-grid/LESSON.md)

---

## 🎯 এই ক্লাসে কী শিখবেন
FAQ accordion, hover transition ও ছোট animation।

## 🧰 এই প্রজেক্টের সেটআপ

### শুরুতে যা লাগবে
- ক্লাস ৫-এর প্রজেক্ট, ইন্টারনেট
- কোনো library ইনস্টল লাগবে না

### শূন্য থেকে ধাপে ধাপে
1. `public/index.html` খুলুন।
2. নিচের FAQ অংশ pricing section-এর পরে, `</main>`-এর আগে বসান।
3. card-গুলোতে hover animation class যোগ করুন।
4. Live Server-এ প্রশ্নে ক্লিক করে পরীক্ষা করুন।

### ⚠️ এগুলো না করলে প্রজেক্ট চলবে না
- `<summary>` অবশ্যই `<details>`-এর প্রথম child হবে।

---

## 💻 কোড ও ব্যাখ্যা


#### ✍️ index.html — FAQ accordion (pricing-এর নিচে)

```html
<section id="faq" class="max-w-3xl mx-auto mt-20 space-y-3">
  <h2 class="text-2xl font-bold text-center mb-6">Frequently Asked Questions</h2>
  <details class="group bg-white border border-slate-200 rounded-xl p-4">
    <summary class="cursor-pointer font-semibold flex justify-between">
      Is there a free plan?
      <span class="transition group-open:rotate-45">+</span>
    </summary>
    <p class="mt-3 text-slate-600">Yes. Up to 5 clients.</p>
  </details>
</section>
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `<section id="faq" class="max-w-3xl mx-auto mt-20 space-y-3">` — FAQ section, item-গুলোর মাঝে ফাঁক
- **লাইন 2** `<h2 class="text-2xl font-bold text-center mb-6">Frequently Asked Questions</h2>` — শিরোনাম
- **লাইন 3** `<details class="group bg-white border border-slate-200 rounded-xl p-4">` — `details` — JavaScript ছাড়াই খোলে-বন্ধ হয়; `group` দিয়ে child style করা যায়
- **লাইন 4** `<summary class="cursor-pointer font-semibold flex justify-between">` — ক্লিকযোগ্য প্রশ্ন
- **লাইন 5** `Is there a free plan?` — প্রশ্নের লেখা
- **লাইন 6** `<span class="transition group-open:rotate-45">+</span>` — খোলা হলে `+` ঘুরে `×` হয়
- **লাইন 8** `<p class="mt-3 text-slate-600">Yes. Up to 5 clients.</p>` — উত্তর

#### ✍️ Card hover animation

```html
<article class="transition duration-300 hover:-translate-y-1 hover:shadow-lg">
  <h3>Pro</h3>
</article>
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `<article class="transition duration-300 hover:-translate-y-1 hover:shadow-lg">` — ৩০০ms-এ মসৃণভাবে ওপরে ওঠে ও ছায়া বাড়ে
- **লাইন 2** `<h3>Pro</h3>` — Card কনটেন্ট

## ⚙️ কিভাবে কাজ করে
`<details>`-এর `open` attribute ব্রাউজার নিজে toggle করে; CSS `transition` মান বদলকে সময় ধরে দেখায়।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
`hover:` + `transition` pattern, আর React-এ DaisyUI component (`btn`, `card`, `badge`, `alert`)।

> ℹ️ `class-06` ফোল্ডারের কোড ক্লাস ৩-এর মতোই; ওপরের অংশগুলো আপনি যোগ করবেন।

> ℹ️ আজ প্রজেক্ট ফোল্ডারে কোনো ফাইল বদলায়নি; আগের ক্লাসের ফাইল দিয়েই অনুশীলন করবেন।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ ক্লাস শেষে দেওয়া হবে।
- এই ক্লাসে আলাদা অ্যাসাইনমেন্ট নেই।

## ✅ কাজ শেষে Git commit

```bash
git add .
git commit -m "feat(class-06-components-animations): complete lesson milestone"
```
