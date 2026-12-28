# Class 18: Google Sheets as a Multi-Tenant Relational Database

| | |
|---|---|
| **Module** | ClientFlow Pro Micro-SaaS Capstone |
| **Start from** | `class-17-context-global-state/project` |
| **End result** | `class-18-sheets-multitenant-db/project` |
| **Time plan** | 20 min concept · 65 min live coding · 15 min Q&A & git commit |

---

## 🎯 এই ক্লাসে কী শিখবে
Google Sheet-কে multi-tenant database বানানো; `workspaceId`।

## 🧰 ক্লাসের আগে মেন্টরের সেটআপ
1. নতুন Google Sheet বানাও (demo account-এ)।
2. ৪টা tab, **নাম ও কলাম হুবহু**, প্রতিটা header আলাদা cell-এ:

| Tab | Row 1 |
|---|---|
| `Users` | id, email, name, role, plan, workspaceId |
| `Clients` | id, workspaceId, name, email, status, notes, createdAt |
| `Invoices` | id, workspaceId, clientName, amount, status, createdAt |
| `Webhooks` | workspaceId, webhookUrl, createdAt |

3. Sheet থেকে **Extensions → Apps Script** খোলো (বাইরে থেকে খুললে `getActiveSpreadsheet()` কাজ করবে না)।

## 💻 কোড
#### 📄 `backend/Code.gs` (ফাইলের লাইন 1–2)

```js
const SS = SpreadsheetApp.getActiveSpreadsheet();
const GEMINI_API_KEY = PropertiesService.getScriptProperties().getProperty("GEMINI_API_KEY");
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `const SS = SpreadsheetApp.getActiveSpreadsheet();` — যে Sheet-এর সাথে script যুক্ত।
- **লাইন 2** `const GEMINI_API_KEY = PropertiesService.getScriptProperties().getProperty("GEMINI_API_KEY");` — Secret key server-এর Script Properties থেকে।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### 📄 `backend/Code.gs` (ফাইলের লাইন 38–86)

```js
function handleLogin({ email, role }) {
  const sheet = SS.getSheetByName("Users");
  const rows = sheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (rows[i][1] === email) {
      return {
        success: true,
        user: {
          id: rows[i][0],
          email: rows[i][1],
          name: rows[i][2],
          role: rows[i][3],
          plan: rows[i][4],
          workspaceId: rows[i][5],
          token: Utilities.base64Encode(email + ":" + Date.now())
        }
      };
    }
  }
  const newUser = ["USR-" + Date.now(), email, email.split("@")[0], role || "agency_owner", "free", "WS-" + Date.now()];
  sheet.appendRow(newUser);
  return {
    success: true,
    user: {
      id: newUser[0],
      email: newUser[1],
      name: newUser[2],
      role: newUser[3],
      plan: newUser[4],
      workspaceId: newUser[5],
      token: Utilities.base64Encode(email + ":" + Date.now())
    }
  };
}

function addClient({ workspaceId, name, email, status, notes }) {
  const sheet = SS.getSheetByName("Clients");
  const id = "CL-" + Date.now();
  sheet.appendRow([id, workspaceId, name, email, status, notes, new Date().toISOString()]);
  triggerWebhook(workspaceId, "client.created", { id, name, email, status });
  return { success: true, id };
}

function addInvoice({ workspaceId, clientName, amount }) {
  const sheet = SS.getSheetByName("Invoices");
  const id = "INV-" + Math.floor(1000 + Math.random() * 9000);
  sheet.appendRow([id, workspaceId, clientName, Number(amount), "Unpaid", new Date().toISOString()]);
  return { success: true, id };
}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 38** `function handleLogin({ email, role }) {` — Login/registration; object destructuring।
- **লাইন 39–40** `const sheet = SS.getSheetByName("Users");` … — `Users`-এর সব সারি 2D array হিসেবে।
- **লাইন 41** `for (let i = 1; i < rows.length; i++) {` — `i = 1` — header বাদ।
- **লাইন 42** `if (rows[i][1] === email) {` — কলাম B (index 1) = email।
- **লাইন 43–55** `return {` … — পুরোনো user পেলে তার তথ্য ফেরত।
- **লাইন 57** `const newUser = ["USR-" + Date.now(), email, email.split("@")[0], role || "agency_owner", "free", "WS-" + D...` — নতুন user সারি: id, email, নাম (@-এর আগের অংশ), role, `free`, নতুন workspace।
- **লাইন 58** `sheet.appendRow(newUser);` — Sheet-এ যোগ।
- **লাইন 59–70** `return {` … — নতুন user ফেরত; `token` শুধু base64 (encryption নয়)।
- **লাইন 73** `function addClient({ workspaceId, name, email, status, notes }) {` — Client যোগ।
- **লাইন 74–75** `const sheet = SS.getSheetByName("Clients");` … — Tab ধরা ও unique id।
- **লাইন 76** `sheet.appendRow([id, workspaceId, name, email, status, notes, new Date().toISOString()]);` — সারির ক্রম header-এর সাথে মিলতে হবে; B কলামে `workspaceId`।
- **লাইন 77** `triggerWebhook(workspaceId, "client.created", { id, name, email, status });` — Webhook (ক্লাস ২২)।
- **লাইন 78** `return { success: true, id };` — id ফেরত।
- **লাইন 81** `function addInvoice({ workspaceId, clientName, amount }) {` — Invoice যোগ।
- **লাইন 82–83** `const sheet = SS.getSheetByName("Invoices");` … — Tab ও random id (ছোট প্রজেক্টে চলে, সংঘর্ষ হতে পারে)।
- **লাইন 84** `sheet.appendRow([id, workspaceId, clientName, Number(amount), "Unpaid", new Date().toISOString()]);` — `Number()` করে amount; শুরুতে `Unpaid`।
- **লাইন 85** `return { success: true, id };` — ফেরত।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### 📄 `backend/Code.gs` (ফাইলের লাইন 157–171)

```js
function getRowsByWorkspace(sheetName, workspaceId) {
  const sheet = SS.getSheetByName(sheetName);
  const [headers, ...rows] = sheet.getDataRange().getValues();
  return rows
    .filter((r) => r[1] === workspaceId)
    .map((r) => {
      const obj = {};
      headers.forEach((h, i) => (obj[h] = r[i]));
      return obj;
    });
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 157** `function getRowsByWorkspace(sheetName, workspaceId) {` — **Multi-tenant-এর হৃদয়।**
- **লাইন 158** `const sheet = SS.getSheetByName(sheetName);` — Tab ধরা।
- **লাইন 159** `const [headers, ...rows] = sheet.getDataRange().getValues();` — প্রথম সারি `headers`, বাকি `rows`।
- **লাইন 160** `return rows` — সারিগুলো থেকে
- **লাইন 161** `.filter((r) => r[1] === workspaceId)` — শুধু এই workspace-এর (B কলাম)।
- **লাইন 162** `.map((r) => {` — প্রতিটা সারিকে object বানাও।
- **লাইন 163–165** `const obj = {};` … — header → key, cell → value।
- **লাইন 169** `function jsonResponse(obj) {` — JSON response বানানোর helper।
- **লাইন 170** `return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);` — Text output-এর MIME type JSON।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

## ⚙️ কিভাবে কাজ করে
সব agency-র ডাটা এক Sheet-এ; পড়ার সময় `workspaceId` দিয়ে ছাঁকা হয়।

## ▶️ চালিয়ে দেখাও
Editor-এ ছোট `test()` function লিখে `Logger.log(handleLogin({email:"demo@x.com"}))` চালাও; প্রথমবার permission চাইবে। Sheet-এ নতুন সারি দেখাও।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
লাইন ১৬১। আর `Users`-এর কলাম ক্রম — `updatePlan` ৫ নম্বর কলাম (`plan`) ধরে লেখে।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ (15টি MCQ): [MCQ-QUIZ.txt](MCQ-QUIZ.txt)
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ ক্লাস শেষে Git commit

```bash
git add .
git commit -m "feat(class-18-sheets-multitenant-db): complete lesson milestone"
```
