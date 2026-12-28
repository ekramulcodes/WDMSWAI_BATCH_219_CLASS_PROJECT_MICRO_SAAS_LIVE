# Class 22: Outbound Webhooks & Zapier / Make / Slack Integrations

| | |
|---|---|
| **Module** | ClientFlow Pro Micro-SaaS Capstone |
| **Start from** | `class-21-gemini-ai-automation/project` |
| **End result** | `class-22-outbound-webhooks/project` |
| **Time plan** | 20 min concept · 65 min live coding · 15 min Q&A & git commit |

---

## 🎯 এই ক্লাসে কী শিখবে
Outbound webhook: ঘটনা ঘটলে অন্য সার্ভিসকে জানানো।

## 🧰 ক্লাসের আগে মেন্টরের সেটআপ
1. [webhook.site](https://webhook.site)-এর URL (public — শুধু নকল ডাটা)।
2. `Webhooks` tab-এ নিজের demo `workspaceId` আর URL হাতে একটা সারিতে লেখো (Settings UI ক্লাস ২৩-এ)।

## 💻 কোড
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

## ▶️ চালিয়ে দেখাও
Client যোগ করো → webhook.site-এ JSON। Invoice Paid করো → দ্বিতীয় JSON।

> ⚠️ URL-এর domain ভুল হলে `muteHttpExceptions` সত্ত্বেও error আসবে, যদিও সারি আগেই Sheet-এ যোগ হয়ে গেছে।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
লাইন ১২৪ (tenant filter) ও ১২৯ (payload আকার)।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ (15টি MCQ): [MCQ-QUIZ.txt](MCQ-QUIZ.txt)
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ ক্লাস শেষে Git commit

```bash
git add .
git commit -m "feat(class-22-outbound-webhooks): complete lesson milestone"
```
