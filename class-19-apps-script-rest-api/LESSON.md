# Class 19: Google Apps Script REST Action Dispatcher (`doPost`)

⬅️ আগের ক্লাস: [Class 18: Google Sheets as a Multi-Tenant Relational Database](../class-18-sheets-multitenant-db/LESSON.md)  
➡️ পরের ক্লাস: [Class 20: Authentication & Role-Based Access Control (`ProtectedRoute.jsx`)](../class-20-auth-rbac-security/LESSON.md)

**আগে জানা দরকার:** [ক্লাস 10](../class-10-fetch-api-wrapper/LESSON.md) · [ক্লাস 18](../class-18-sheets-multitenant-db/LESSON.md)

---

## 🎯 এই ক্লাসে কী শিখবেন
`doPost` দিয়ে REST-এর মতো action router, deploy, frontend সংযোগ।

## 🧰 এই প্রজেক্টের সেটআপ

### শুরুতে যা লাগবে
- ক্লাস ১৮-এর Sheet ও Apps Script
- ক্লাস ১৮-এর frontend, Node.js

### শূন্য থেকে ধাপে ধাপে
1. `src/services/api.js`-এর সাময়িক কোড মুছে আসল `fetch` কোড বসান।
2. Apps Script-এ `doPost` সহ পুরো কোড Save করা আছে কি না দেখুন।

### ⏳ কাজের মাঝখানে যে সেটআপ লাগবে (শুরুতে নয়)

| কখন | কী করবেন |
|---|---|
| backend কোড শেষ হলে | Deploy → New deployment → Web app; Execute as: Me, Who has access: Anyone; Deploy করে `/exec` URL কপি করুন। |
| URL পাওয়ার পরে | `frontend/.env` ফাইলে `VITE_GAS_WEB_APP_URL=আপনার URL` লিখুন। |
| `.env` সেভ করার পরে | dev server বন্ধ করে আবার `npm run dev`। |
| পরে backend কোড বদলালে | Deploy → Manage deployments → Edit → Version: New version → Deploy। |

### ⚠️ এগুলো না করলে প্রজেক্ট চলবে না
- `.env` না থাকলে বা restart না করলে login কাজ করবে না।
- access "Anyone" না হলে request আটকে যাবে।
- এই URL কাউকে দেবেন না; এই অ্যাপে token যাচাই নেই।

---

## 💻 কোড ও ব্যাখ্যা


#### 📄 `backend/Code.gs` (ফাইলের লাইন 4–36)

```js
function doPost(e) {
  try {
    const req = JSON.parse(e.postData.contents);
    const { action, payload } = req;

    switch (action) {
      case "LOGIN":
        return jsonResponse(handleLogin(payload));
      case "GET_STATS":
        return jsonResponse(getStats(payload.workspaceId));
      case "GET_CLIENTS":
        return jsonResponse({ success: true, clients: getRowsByWorkspace("Clients", payload.workspaceId) });
      case "ADD_CLIENT":
        return jsonResponse(addClient(payload));
      case "AI_FOLLOWUP":
        return jsonResponse(generateAiFollowup(payload.client));
      case "GET_INVOICES":
        return jsonResponse({ success: true, invoices: getRowsByWorkspace("Invoices", payload.workspaceId) });
      case "ADD_INVOICE":
        return jsonResponse(addInvoice(payload));
      case "MARK_INVOICE_PAID":
        return jsonResponse(markInvoicePaid(payload.id));
      case "UPDATE_PLAN":
        return jsonResponse(updatePlan(payload));
      case "SAVE_WEBHOOK":
        return jsonResponse(saveWebhook(payload));
      default:
        return jsonResponse({ success: false, message: "Unknown action" });
    }
  } catch (err) {
    return jsonResponse({ success: false, message: err.toString() });
  }
}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 4** `function doPost(e) {` — Web app-এ POST এলে Google এই function চালায়।
- **লাইন 5** `try {` — try।
- **লাইন 6** `const req = JSON.parse(e.postData.contents);` — Body-র text থেকে JSON।
- **লাইন 7** `const { action, payload } = req;` — `action` ও `payload` আলাদা (`token` আসে কিন্তু ব্যবহার হয় না)।
- **লাইন 9** `switch (action) {` — Action অনুযায়ী শাখা।
- **লাইন 10–11** `case "LOGIN":` … — Login।
- **লাইন 12–13** `case "GET_STATS":` … — Dashboard stats।
- **লাইন 14–15** `case "GET_CLIENTS":` … — Client তালিকা।
- **লাইন 16–17** `case "ADD_CLIENT":` … — Client যোগ।
- **লাইন 18–19** `case "AI_FOLLOWUP":` … — AI (ক্লাস ২১)।
- **লাইন 20–21** `case "GET_INVOICES":` … — Invoice তালিকা।
- **লাইন 22–23** `case "ADD_INVOICE":` … — Invoice যোগ।
- **লাইন 24–25** `case "MARK_INVOICE_PAID":` … — Paid করা।
- **লাইন 26–27** `case "UPDATE_PLAN":` … — প্ল্যান বদল (ক্লাস ২৪)।
- **লাইন 28–29** `case "SAVE_WEBHOOK":` … — Webhook save (ক্লাস ২২)।
- **লাইন 30–31** `default:` … — অচেনা action।
- **লাইন 33–34** `} catch (err) {` … — যেকোনো error JSON হিসেবে ফেরত।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### 📄 `backend/Code.gs` (ফাইলের লাইন 88–99)

```js
function markInvoicePaid(id) {
  const sheet = SS.getSheetByName("Invoices");
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === id) {
      sheet.getRange(i + 1, 5).setValue("Paid");
      triggerWebhook(data[i][1], "invoice.paid", { id, clientName: data[i][2], amount: data[i][3] });
      return { success: true };
    }
  }
  return { success: false, message: "Invoice not found" };
}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 88** `function markInvoicePaid(id) {` — Invoice Paid করা।
- **লাইন 89–90** `const sheet = SS.getSheetByName("Invoices");` … — সব সারি।
- **লাইন 91** `for (let i = 1; i < data.length; i++) {` — header বাদ দিয়ে loop।
- **লাইন 92** `if (data[i][0] === id) {` — id মিলছে?
- **লাইন 93** `sheet.getRange(i + 1, 5).setValue("Paid");` — Sheet-এর সারি ১ থেকে গোনা, তাই `i + 1`; কলাম ৫ = status।
- **লাইন 94** `triggerWebhook(data[i][1], "invoice.paid", { id, clientName: data[i][2], amount: data[i][3] });` — Webhook।
- **লাইন 95** `return { success: true };` — সফল।
- **লাইন 98** `return { success: false, message: "Invoice not found" };` — না পেলে।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

## ⚙️ কিভাবে কাজ করে
React → `fetch POST` → `doPost` → `switch` → Sheet → JSON → React।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
Action-এর নাম frontend ও backend-এ অক্ষরে অক্ষরে মিলতে হবে।

## 📦 এই ক্লাসের সম্পূর্ণ ফাইল

নিচের ফাইলগুলো আজ নতুন বা বদলানো। ওপরে পুরোটা দেখানো হয়নি, তাই এখান থেকে সম্পূর্ণ কোড নিন।

<details><summary><code>frontend/src/services/api.js</code> (বদলেছে)</summary>

````js
const API_URL = import.meta.env.VITE_GAS_WEB_APP_URL;

export async function apiRequest(action, payload = {}, token = "") {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action, token, payload }),
  });
  const data = await response.json();
  if (!data.success) throw new Error(data.message || "API Request Failed");
  return data;
}
````

</details>

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ ক্লাস শেষে দেওয়া হবে।
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ কাজ শেষে Git commit

```bash
git add .
git commit -m "feat(class-19-apps-script-rest-api): complete lesson milestone"
```
