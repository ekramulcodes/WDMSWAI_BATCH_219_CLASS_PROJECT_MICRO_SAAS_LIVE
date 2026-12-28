# Class 22: Outbound Webhooks & Zapier / Make / Slack Integrations

⬅️ আগের ক্লাস: [Class 21: AI-Powered B2B Lead Follow-Up Generator (Gemini 2.5 Flash)](../class-21-gemini-ai-automation/LESSON.md)  
➡️ পরের ক্লাস: [Class 23: Multi-User SaaS Quotas & Subscription Feature Gating](../class-23-subscription-feature-gating/LESSON.md)

**আগে জানা দরকার:** [ক্লাস 18](../class-18-sheets-multitenant-db/LESSON.md) · [ক্লাস 21](../class-21-gemini-ai-automation/LESSON.md)

---

## 🎯 এই ক্লাসে কী শিখবেন
Outbound webhook: ঘটনা ঘটলে অন্য সার্ভিসকে জানানো।

## 🧰 এই প্রজেক্টের সেটআপ

### শুরুতে যা লাগবে
- ক্লাস ২১-এর প্রজেক্ট ও backend
- webhook.site URL

### শূন্য থেকে ধাপে ধাপে
1. `Code.gs`-এর `saveWebhook` ও `triggerWebhook` অংশ পড়ুন।

### ⏳ কাজের মাঝখানে যে সেটআপ লাগবে (শুরুতে নয়)

| কখন | কী করবেন |
|---|---|
| URL পাওয়ার পরে | Sheet-এর `Webhooks` tab-এ একটি সারি লিখুন: নিজের `workspaceId` (`Users` tab থেকে), URL, তারিখ। |
| সারি লেখার পরে | অ্যাপে client যোগ করুন ও invoice Paid করুন, webhook.site-এ JSON দেখুন। |

### ⚠️ এগুলো না করলে প্রজেক্ট চলবে না
- `workspaceId` না মিললে কোনো event যাবে না।
- শুধু নকল ডাটা ব্যবহার করবেন।

---

## 💻 কোড ও ব্যাখ্যা


#### 📄 `backend/Code.gs` (ফাইলের লাইন 114–133)

```js
function saveWebhook({ workspaceId, webhookUrl }) {
  const sheet = SS.getSheetByName("Webhooks");
  sheet.appendRow([workspaceId, webhookUrl, new Date().toISOString()]);
  return { success: true };
}

function triggerWebhook(workspaceId, event, data) {
  const sheet = SS.getSheetByName("Webhooks");
  const rows = sheet.getDataRange().getValues();
  rows.forEach((row, idx) => {
    if (idx > 0 && row[0] === workspaceId && row[1]) {
      UrlFetchApp.fetch(row[1], {
        method: "post",
        contentType: "application/json",
        muteHttpExceptions: true,
        payload: JSON.stringify({ event, timestamp: new Date().toISOString(), data })
      });
    }
  });
}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 114** `function saveWebhook({ workspaceId, webhookUrl }) {` — URL save করা।
- **লাইন 115–117** `const sheet = SS.getSheetByName("Webhooks");` … — সারি যোগ করে সফলতা ফেরত।
- **লাইন 120** `function triggerWebhook(workspaceId, event, data) {` — কোন workspace, কী ঘটনা, কী ডাটা।
- **লাইন 121–122** `const sheet = SS.getSheetByName("Webhooks");` … — সব webhook সারি।
- **লাইন 123** `rows.forEach((row, idx) => {` — প্রতিটা সারি ঘুরে
- **লাইন 124** `if (idx > 0 && row[0] === workspaceId && row[1]) {` — header বাদ, workspace মিল, URL আছে।
- **লাইন 125** `UrlFetchApp.fetch(row[1], {` — সেই URL-এ request।
- **লাইন 126–127** `method: "post",` … — POST JSON।
- **লাইন 128** `muteHttpExceptions: true,` — 4xx/5xx উত্তরে error ছুড়বে না।
- **লাইন 129** `payload: JSON.stringify({ event, timestamp: new Date().toISOString(), data })` — Payload: `event`, `timestamp`, `data`।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

Trigger হয় দুই জায়গা থেকে: `addClient` (লাইন ৭৭) → `client.created`; `markInvoicePaid` (লাইন ৯৪) → `invoice.paid`।

## ⚙️ কিভাবে কাজ করে
API = আমি জিজ্ঞেস করি। Webhook = ঘটনা ঘটলে সে আমাকে জানায়।

## ▶️ চালিয়ে দেখুন
Client যোগ করুন → webhook.site-এ JSON। Invoice Paid করুন → দ্বিতীয় JSON।

> ⚠️ URL-এর domain ভুল হলে `muteHttpExceptions` সত্ত্বেও error আসবে, যদিও সারি আগেই Sheet-এ যোগ হয়ে গেছে।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
লাইন ১২৪ (tenant filter) ও ১২৯ (payload আকার)।

> ℹ️ আজ প্রজেক্ট ফোল্ডারে কোনো ফাইল বদলায়নি; আগের ক্লাসের ফাইল দিয়েই অনুশীলন করবেন।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ ক্লাস শেষে দেওয়া হবে।
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ কাজ শেষে Git commit

```bash
git add .
git commit -m "feat(class-22-outbound-webhooks): complete lesson milestone"
```
