# Class 18: Google Sheets as a Multi-Tenant Relational Database

⬅️ আগের ক্লাস: [Class 17: Global Auth, Role & Plan State with React Context](../class-17-context-global-state/LESSON.md)  
➡️ পরের ক্লাস: [Class 19: Google Apps Script REST Action Dispatcher (`doPost`)](../class-19-apps-script-rest-api/LESSON.md)

**আগে জানা দরকার:** [ক্লাস 17](../class-17-context-global-state/LESSON.md)

---

## 🎯 এই ক্লাসে কী শিখবেন
Google Sheet-কে multi-tenant database বানানো; `workspaceId`।

## 🧰 এই প্রজেক্টের সেটআপ

### শুরুতে যা লাগবে
- Google account (অনুশীলনের জন্য আলাদা হলে ভালো)
- Chrome, ক্লাস ১৭-এর প্রজেক্ট

### শূন্য থেকে ধাপে ধাপে
1. sheets.google.com-এ নতুন Sheet বানান।
2. ৪টি tab বানান ও প্রথম সারিতে header আলাদা আলাদা cell-এ লিখুন: `Users` (id, email, name, role, plan, workspaceId), `Clients` (id, workspaceId, name, email, status, notes, createdAt), `Invoices` (id, workspaceId, clientName, amount, status, createdAt), `Webhooks` (workspaceId, webhookUrl, createdAt)।
3. Sheet-এর Extensions → Apps Script খুলুন।
4. `backend/Code.gs`-এর সম্পূর্ণ কোড editor-এ বসিয়ে Save করুন।

### ⏳ কাজের মাঝখানে যে সেটআপ লাগবে (শুরুতে নয়)

| কখন | কী করবেন |
|---|---|
| কোড Save করার পরে | editor-এ `function test() { Logger.log(handleLogin({ email: "demo@example.com" })) }` লিখে Run করুন। |
| প্রথমবার Run করলে | Google permission চাইবে; নিজের account বেছে Allow করুন (নিজের script বলে "unverified" সতর্কতা আসতে পারে)। |

### ⚠️ এগুলো না করলে প্রজেক্ট চলবে না
- tab বা header-এর বানান ভিন্ন হলে কোড কাজ করবে না।
- Apps Script অবশ্যই Sheet-এর ভেতর থেকে খুলতে হবে।

---

## 💻 কোড ও ব্যাখ্যা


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
- **লাইন 162** `.map((r) => {` — প্রতিটা সারিকে object বানান।
- **লাইন 163–165** `const obj = {};` … — header → key, cell → value।
- **লাইন 169** `function jsonResponse(obj) {` — JSON response বানানোর helper।
- **লাইন 170** `return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);` — Text output-এর MIME type JSON।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

## ⚙️ কিভাবে কাজ করে
সব agency-র ডাটা এক Sheet-এ; পড়ার সময় `workspaceId` দিয়ে ছাঁকা হয়।

## ▶️ চালিয়ে দেখুন
Editor-এ ছোট `test()` function লিখে `Logger.log(handleLogin({email:"demo@x.com"}))` চালান (সেটআপ অংশে আছে); প্রথমবার permission চাইবে। Sheet-এ নতুন সারি দেখুন।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
লাইন ১৬১। আর `Users`-এর কলাম ক্রম — `updatePlan` ৫ নম্বর কলাম (`plan`) ধরে লেখে।

## 📦 এই ক্লাসের সম্পূর্ণ ফাইল

নিচের ফাইলগুলো আজ নতুন বা বদলানো। ওপরে পুরোটা দেখানো হয়নি, তাই এখান থেকে সম্পূর্ণ কোড নিন।

<details><summary><code>backend/Code.gs</code> (নতুন)</summary>

````js
const SS = SpreadsheetApp.getActiveSpreadsheet();
const GEMINI_API_KEY = PropertiesService.getScriptProperties().getProperty("GEMINI_API_KEY");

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

function generateAiFollowup(client) {
  const prompt = `Write a concise, persuasive B2B follow-up email to ${client.name} (${client.email}). Current status: ${client.status}. Notes: ${client.notes}.`;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
  const res = UrlFetchApp.fetch(url, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
  });
  const json = JSON.parse(res.getContentText());
  const reply = json.candidates[0].content.parts[0].text;
  return { success: true, reply };
}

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

function getStats(workspaceId) {
  const clients = getRowsByWorkspace("Clients", workspaceId);
  const invoices = getRowsByWorkspace("Invoices", workspaceId);
  const activeLeads = clients.filter((c) => c.status === "Lead").length;
  const revenue = invoices
    .filter((inv) => inv.status === "Paid")
    .reduce((sum, inv) => sum + Number(inv.amount || 0), 0);
  return { success: true, stats: { totalClients: clients.length, activeLeads, revenue } };
}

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
````

</details>

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ ক্লাস শেষে দেওয়া হবে।
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ কাজ শেষে Git commit

```bash
git add .
git commit -m "feat(class-18-sheets-multitenant-db): complete lesson milestone"
```
