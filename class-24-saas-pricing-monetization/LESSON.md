# Class 24: SaaS Pricing Model & Live Plan Upgrade Flow

| | |
|---|---|
| **Module** | ClientFlow Pro Micro-SaaS Capstone |
| **Start from** | `class-23-subscription-feature-gating/project` |
| **End result** | `class-24-saas-pricing-monetization/project` |
| **Time plan** | 20 min concept · 65 min live coding · 15 min Q&A & git commit |

---

## 🎯 এই ক্লাসে কী শিখবে
Pricing model ও live plan upgrade flow (payment ছাড়া demo)।

## 🧰 ক্লাসের আগে মেন্টরের সেটআপ
`Users` tab পাশে খোলা রাখো, `plan` cell বদলানো দেখাবে।

## 💻 কোড
#### 📄 `frontend/src/pages/SettingsBilling.jsx` (ফাইলের লাইন 10–14)

```jsx
  const handlePlanChange = async (plan) => {
    await apiRequest("UPDATE_PLAN", { email: user.email, plan }, user.token);
    upgradePlan(plan);
    toast.success(`Switched to ${plan.toUpperCase()} plan`);
  };
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 10** `const handlePlanChange = async (plan) => {` — বেছে নেওয়া প্ল্যান পায়।
- **লাইন 11** `await apiRequest("UPDATE_PLAN", { email: user.email, plan }, user.token);` — আগে server-এ আপডেট।
- **লাইন 12** `upgradePlan(plan);` — তারপর local state ও storage।
- **লাইন 13** `` toast.success(`Switched to ${plan.toUpperCase()} plan`); `` — বার্তা।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### 📄 `backend/Code.gs` (ফাইলের লাইন 135–145)

```js
function updatePlan({ email, plan }) {
  const sheet = SS.getSheetByName("Users");
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][1] === email) {
      sheet.getRange(i + 1, 5).setValue(plan);
      return { success: true };
    }
  }
  return { success: false, message: "User not found" };
}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 135** `function updatePlan({ email, plan }) {` — email ও নতুন প্ল্যান।
- **লাইন 136–137** `const sheet = SS.getSheetByName("Users");` … — `Users`-এর ডাটা।
- **লাইন 138–139** `for (let i = 1; i < data.length; i++) {` … — email মেলানো।
- **লাইন 140** `sheet.getRange(i + 1, 5).setValue(plan);` — কলাম ৫ = `plan`।
- **লাইন 141** `return { success: true };` — সফল।
- **লাইন 144** `return { success: false, message: "User not found" };` — না পেলে।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

Frontend-এর `upgradePlan` ক্লাস ১৭-এ, pricing card ক্লাস ১৩-এ ব্যাখ্যা করা হয়েছে।

## ⚙️ কিভাবে কাজ করে
ক্লিক → `UPDATE_PLAN` → Sheet → `upgradePlan` → Navbar badge বদলায় → gate খোলে।

## 💰 Business আলোচনা
- Free: acquisition; Pro $19: AI ও webhook; Business $49: team।
- উদাহরণ: ১০০ জন Pro = $1,900 MRR (মাসিক আয়)।
- 🔒 এখানে **কোনো payment নেই**, আর যে কেউ নিজেকে upgrade করতে পারে। আসল প্রোডাক্টে payment provider-এর webhook যাচাই করে server প্ল্যান বদলায়।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
Server ও client state দুটোই আপডেট।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ (15টি MCQ): [MCQ-QUIZ.txt](MCQ-QUIZ.txt)
- এই ক্লাসে আলাদা অ্যাসাইনমেন্ট নেই।

## ✅ ক্লাস শেষে Git commit

```bash
git add .
git commit -m "feat(class-24-saas-pricing-monetization): complete lesson milestone"
```
