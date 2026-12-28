# Class 23: Multi-User SaaS Quotas & Subscription Feature Gating

| | |
|---|---|
| **Module** | ClientFlow Pro Micro-SaaS Capstone |
| **Start from** | `class-22-outbound-webhooks/project` |
| **End result** | `class-23-subscription-feature-gating/project` |
| **Time plan** | 20 min concept · 65 min live coding · 15 min Q&A & git commit |

---

## 🎯 এই ক্লাসে কী শিখবে
Subscription অনুযায়ী feature gating ও Settings পেজ।

## 🧰 ক্লাসের আগে মেন্টরের সেটআপ
1. একটা `free` user, ৪টা client আগে থেকে যোগ করা।
2. `App.jsx`-এ `/billing` route ও import uncomment করো।

## 💻 কোড
#### 📄 `frontend/src/pages/ClientsCRM.jsx` (ফাইলের লাইন 23–36)

```jsx
  const handleAddClient = async (e) => {
    e.preventDefault();
    if (user.plan === "free" && clients.length >= 5) {
      return toast.error("Free plan limit reached (5 clients). Upgrade to Pro!");
    }
    try {
      await apiRequest("ADD_CLIENT", { ...form, workspaceId: user.workspaceId }, user.token);
      toast.success("Client added & webhook triggered!");
      setForm({ name: "", email: "", status: "Lead", notes: "" });
      loadClients();
    } catch (err) {
      toast.error(err.message);
    }
  };
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 23** `const handleAddClient = async (e) => {` — Form submit handler।
- **লাইন 24** `e.preventDefault();` — Reload বন্ধ।
- **লাইন 25** `if (user.plan === "free" && clients.length >= 5) {` — **Gate ১:** free ও ইতিমধ্যে ৫ client।
- **লাইন 26** `return toast.error("Free plan limit reached (5 clients). Upgrade to Pro!");` — আটকাও ও upgrade বলো।
- **লাইন 28–29** `try {` … — `{ ...form, workspaceId }` পাঠানো।
- **লাইন 30** `toast.success("Client added & webhook triggered!");` — বার্তা (webhook না থাকলেও "triggered" বলে)।
- **লাইন 31** `setForm({ name: "", email: "", status: "Lead", notes: "" });` — Form reset।
- **লাইন 32** `loadClients();` — তালিকা refresh।
- **লাইন 33–34** `} catch (err) {` … — Error বার্তা।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### 📄 `frontend/src/pages/SettingsBilling.jsx`

```jsx
import { useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";

export default function SettingsBilling() {
  const { user, upgradePlan } = useAuth();
  const [webhookUrl, setWebhookUrl] = useState("");

  const handlePlanChange = async (plan) => {
    await apiRequest("UPDATE_PLAN", { email: user.email, plan }, user.token);
    upgradePlan(plan);
    toast.success(`Switched to ${plan.toUpperCase()} plan`);
  };

  const saveWebhook = async (e) => {
    e.preventDefault();
    await apiRequest("SAVE_WEBHOOK", { workspaceId: user.workspaceId, webhookUrl }, user.token);
    toast.success("Outbound Webhook URL saved!");
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="card bg-base-100 shadow p-6">
        <h2 className="text-xl font-bold mb-4">Subscription Plan</h2>
        <div className="flex gap-4">
          {["free", "pro", "business"].map((plan) => (
            <button
              key={plan}
              onClick={() => handlePlanChange(plan)}
              className={`btn uppercase ${user.plan === plan ? "btn-primary" : "btn-outline"}`}
            >
              {plan}
            </button>
          ))}
        </div>
      </div>

      <div className="card bg-base-100 shadow p-6">
        <h2 className="text-xl font-bold mb-2">Outbound Webhook Integration (Zapier / Make / Slack)</h2>
        <p className="text-sm opacity-70 mb-4">
          Receives JSON payloads whenever a new lead is added or an invoice is marked Paid.
        </p>
        <form onSubmit={saveWebhook} className="flex gap-3">
          <input
            type="url"
            className="input input-bordered flex-1"
            placeholder="https://hooks.zapier.com/hooks/catch/..."
            value={webhookUrl}
            onChange={(e) => setWebhookUrl(e.target.value)}
            required
          />
          <button className="btn btn-secondary">Save Webhook</button>
        </form>
      </div>
    </div>
  );
}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1–4** `import { useState } from "react";` … — imports।
- **লাইন 6–8** `export default function SettingsBilling() {` … — `upgradePlan` ও webhook URL state।
- **লাইন 10–14** `const handlePlanChange = async (plan) => {` … — প্ল্যান বদল (ক্লাস ২৪-এ বিস্তারিত)।
- **লাইন 16–19** `const saveWebhook = async (e) => {` … — Webhook URL save: `SAVE_WEBHOOK`।
- **লাইন 22–26** `return (` … — Plan card।
- **লাইন 27** `{["free", "pro", "business"].map((plan) => (` — তিন প্ল্যান `map`।
- **লাইন 28–33** `<button` … — বর্তমান প্ল্যান `btn-primary`, বাকিগুলো outline।
- **লাইন 39–43** `<div className="card bg-base-100 shadow p-6">` … — Webhook card ও বর্ণনা।
- **লাইন 44** `<form onSubmit={saveWebhook} className="flex gap-3">` — Submit handler।
- **লাইন 45–52** `<input` … — `type="url"` validation সহ input।
- **লাইন 53** `<button className="btn btn-secondary">Save Webhook</button>` — Save button।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

**Gate ২** হলো AI (ক্লাস ১২-র লাইন ৩৯–৪০)।

## ⚙️ কিভাবে কাজ করে
`user.plan` → শর্ত → অনুমতি বা upgrade বার্তা।

> 🔒 Gate শুধু frontend-এ। আসল প্রোডাক্টে `addClient` ও `generateAiFollowup`-এও server-এ প্ল্যান চেক করতে হবে।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
`user.plan === "free" && clients.length >= 5` — exam-এ আসে।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ (15টি MCQ): [MCQ-QUIZ.txt](MCQ-QUIZ.txt)
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ ক্লাস শেষে Git commit

```bash
git add .
git commit -m "feat(class-23-subscription-feature-gating): complete lesson milestone"
```
