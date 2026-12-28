# Class 24: SaaS Pricing Model & Live Plan Upgrade Flow

⬅️ আগের ক্লাস: [Class 23: Multi-User SaaS Quotas & Subscription Feature Gating](../class-23-subscription-feature-gating/LESSON.md)  
➡️ পরের ক্লাস: [Class 25: Production Build, Deployment & Micro-SaaS Capstone Defense](../class-25-production-defense/LESSON.md)

**আগে জানা দরকার:** [ক্লাস 17](../class-17-context-global-state/LESSON.md) · [ক্লাস 23](../class-23-subscription-feature-gating/LESSON.md)

---

## 🎯 এই ক্লাসে কী শিখবেন
Pricing model ও live plan upgrade flow (payment ছাড়া demo)।

## 🧰 এই প্রজেক্টের সেটআপ

### শুরুতে যা লাগবে
- ক্লাস ২৩-এর প্রজেক্ট ও backend
- নতুন কোনো install নেই

### শূন্য থেকে ধাপে ধাপে
1. `SettingsBilling.jsx`-এর `handlePlanChange` ও `Code.gs`-এর `updatePlan` মিলিয়ে পড়ুন।
2. অ্যাপ চালিয়ে প্ল্যান বদলান।

### ⏳ কাজের মাঝখানে যে সেটআপ লাগবে (শুরুতে নয়)

| কখন | কী করবেন |
|---|---|
| প্ল্যান বদলানোর পরে | Sheet-এর `plan` cell ও Navbar-এর badge মিলিয়ে দেখুন। |

### ⚠️ এগুলো না করলে প্রজেক্ট চলবে না
- এটা demo upgrade; কোনো payment নেওয়া হয় না।

---

## 💻 কোড ও ব্যাখ্যা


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

> ℹ️ আজ প্রজেক্ট ফোল্ডারে কোনো ফাইল বদলায়নি; আগের ক্লাসের ফাইল দিয়েই অনুশীলন করবেন।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ ক্লাস শেষে দেওয়া হবে।
- এই ক্লাসে আলাদা অ্যাসাইনমেন্ট নেই।

## ✅ কাজ শেষে Git commit

```bash
git add .
git commit -m "feat(class-24-saas-pricing-monetization): complete lesson milestone"
```
