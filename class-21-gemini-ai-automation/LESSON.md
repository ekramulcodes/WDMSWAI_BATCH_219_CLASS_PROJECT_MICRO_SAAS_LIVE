# Class 21: AI-Powered B2B Lead Follow-Up Generator (Gemini 2.5 Flash)

| | |
|---|---|
| **Module** | ClientFlow Pro Micro-SaaS Capstone |
| **Start from** | `class-20-auth-rbac-security/project` |
| **End result** | `class-21-gemini-ai-automation/project` |
| **Time plan** | 20 min concept · 65 min live coding · 15 min Q&A & git commit |

---

## 🎯 এই ক্লাসে কী শিখবে
Server-side থেকে Gemini API দিয়ে follow-up email draft।

## 🧰 ক্লাসের আগে মেন্টরের সেটআপ
1. [Google AI Studio](https://aistudio.google.com) থেকে নিজে API key বানাও (স্ক্রিন শেয়ারে key দেখাবে না)।
2. Apps Script → **Project Settings → Script Properties** → `GEMINI_API_KEY`।
3. ⚠️ **ক্লাসের আগে model পরীক্ষা করো।** কোডে `gemini-2.5-flash`; 404 / "no longer available" এলে [deprecations পেজ](https://ai.google.dev/gemini-api/docs/deprecations) দেখে নতুন model নাম বসাও (যেমন `gemini-3.5-flash`)।
4. Editor থেকে একবার function চালিয়ে external request permission দাও, তারপর New version deploy।
5. Demo user-এর `plan` `pro` করো (Sheet-এ বদলে logout-login)।

## 💻 কোড
#### 📄 `backend/Code.gs` (ফাইলের লাইন 101–112)

```js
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
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 101** `function generateAiFollowup(client) {` — একটা client object নেয়।
- **লাইন 102** `` const prompt = `Write a concise, persuasive B2B follow-up email to ${client.name} (${client.email}). Curren... `` — **Prompt** — client-এর তথ্য template literal দিয়ে বসানো।
- **লাইন 103** `` const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=$... `` — Model ও key সহ endpoint URL।
- **লাইন 104** `const res = UrlFetchApp.fetch(url, {` — Apps Script-এর server-side HTTP call।
- **লাইন 105–106** `method: "post",` … — POST, JSON।
- **লাইন 107** `payload: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })` — Gemini-র body format: `contents → parts → text`।
- **লাইন 109** `const json = JSON.parse(res.getContentText());` — উত্তর parse।
- **লাইন 110** `const reply = json.candidates[0].content.parts[0].text;` — প্রথম candidate-এর লেখা।
- **লাইন 111** `return { success: true, reply };` — ফেরত।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### 📄 `frontend/src/pages/ClientsCRM.jsx` (ফাইলের লাইন 105–117)

```jsx
        {aiDraft && (
          <div className="alert bg-base-100 border-primary shadow">
            <div className="w-full">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-primary">AI Suggested Follow-Up</span>
                <button className="btn btn-xs" onClick={() => navigator.clipboard.writeText(aiDraft)}>
                  Copy
                </button>
              </div>
              <p className="whitespace-pre-line text-sm">{aiDraft}</p>
            </div>
          </div>
        )}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 105** `{aiDraft && (` — `aiDraft` থাকলেই box দেখাবে।
- **লাইন 106–108** `<div className="alert bg-base-100 border-primary shadow">` … — DaisyUI alert ও header।
- **লাইন 109** `<span className="font-bold text-primary">AI Suggested Follow-Up</span>` — শিরোনাম।
- **লাইন 110** `<button className="btn btn-xs" onClick={() => navigator.clipboard.writeText(aiDraft)}>` — `navigator.clipboard.writeText` — Copy।
- **লাইন 111** `Copy` — Button-এর লেখা।
- **লাইন 114** `<p className="whitespace-pre-line text-sm">{aiDraft}</p>` — `whitespace-pre-line` — email-এর লাইন ভাঙা ঠিক রাখে।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### 📄 `frontend/src/pages/ClientsCRM.jsx` (ফাইলের লাইন 139–145)

```jsx
                    <button
                      disabled={generating}
                      onClick={() => handleGenerateAI(client)}
                      className="btn btn-xs btn-secondary"
                    >
                      {generating ? "Thinking..." : "AI Draft"}
                    </button>
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 139–142** `<button` … — Loading-এ disabled; ক্লিকে ঐ সারির client পাঠায়।
- **লাইন 143** `>` — `>` দিয়ে button tag শেষ।
- **লাইন 144** `{generating ? "Thinking..." : "AI Draft"}` — লেখা বদলায়।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

(Handler `handleGenerateAI` ক্লাস ১২-তে ব্যাখ্যা করা হয়েছে।)

## ⚙️ কিভাবে কাজ করে
AI Draft → `AI_FOLLOWUP` → `generateAiFollowup` → Gemini → `reply` → `setAiDraft` → box।

## ⭐ ফাইনাল প্রজেক্টের জন্য গুরুত্বপূর্ণ
Key কখনো React-এ নয়। AI draft পাঠানোর আগে মানুষ পড়বে।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ (15টি MCQ): [MCQ-QUIZ.txt](MCQ-QUIZ.txt)
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ ক্লাস শেষে Git commit

```bash
git add .
git commit -m "feat(class-21-gemini-ai-automation): complete lesson milestone"
```
