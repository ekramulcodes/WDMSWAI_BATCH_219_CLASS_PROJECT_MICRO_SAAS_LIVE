# Class 25: Production Build, Deployment & Micro-SaaS Capstone Defense

⬅️ আগের ক্লাস: [Class 24: SaaS Pricing Model & Live Plan Upgrade Flow](../class-24-saas-pricing-monetization/LESSON.md)  
🏁 এটাই শেষ ক্লাস

**আগে জানা দরকার:** [ক্লাস 19](../class-19-apps-script-rest-api/LESSON.md) · [ক্লাস 23](../class-23-subscription-feature-gating/LESSON.md) · [ক্লাস 24](../class-24-saas-pricing-monetization/LESSON.md)

---

## 🎯 এই ক্লাসে কী শিখবেন
Deploy, documentation, final defense।

## 🧰 এই প্রজেক্টের সেটআপ

### শুরুতে যা লাগবে
- সম্পূর্ণ প্রজেক্ট, deploy করা backend
- GitHub account ও Vercel অথবা Netlify account

### শূন্য থেকে ধাপে ধাপে
1. `cd frontend` করে `npm install` ও `npm run build` চালান; error না থাকলে `dist` ফোল্ডার হবে।
2. মূল ফোল্ডারে `vercel.json` বা `netlify.toml`, `README.md` ও `docs` ফাইল বানান।
3. `.gitignore`-এ `.env` আছে কি না দেখুন।
4. `git add .` ও `git commit`, তারপর GitHub-এ নতুন repository বানিয়ে push করুন।

### ⏳ কাজের মাঝখানে যে সেটআপ লাগবে (শুরুতে নয়)

| কখন | কী করবেন |
|---|---|
| push করার পরে | Vercel/Netlify-তে repository import করুন (GitHub-এর অনুমতি দিতে হবে)। |
| import করার সময়, Deploy-এর আগে | Environment Variable `VITE_GAS_WEB_APP_URL` যোগ করুন। |
| deploy হওয়ার পরে | live URL-এ সব flow পরীক্ষা করুন ও `README.md`-তে URL বসান। |

### ⚠️ এগুলো না করলে প্রজেক্ট চলবে না
- env variable না দিলে live সাইটে login কাজ করবে না; দেওয়ার পর redeploy করতে হয়।
- `.env` বা API key GitHub-এ গেলে সাথে সাথে key বাতিল করুন।

---

## 💻 কোড ও ব্যাখ্যা


#### 📄 `vercel.json`

```json
{
  "buildCommand": "cd frontend && npm install && npm run build",
  "outputDirectory": "frontend/dist",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `{` — শুরু।
- **লাইন 2** `"buildCommand": "cd frontend && npm install && npm run build",` — `frontend`-এ গিয়ে install ও build।
- **লাইন 3** `"outputDirectory": "frontend/dist",` — Build output ফোল্ডার।
- **লাইন 4** `"rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]` — সব path `index.html`-এ — না হলে `/dashboard` refresh করলে 404।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

#### 📄 `netlify.toml`

```toml
[build]
  base = "frontend"
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `[build]` — Build settings।
- **লাইন 2** `base = "frontend"` — কোন ফোল্ডার থেকে।
- **লাইন 3** `command = "npm run build"` — Build command।
- **লাইন 4** `publish = "dist"` — Output ফোল্ডার।
- **লাইন 6–9** `[[redirects]]` … — SPA redirect: সব path → `index.html`, status 200।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

(Vercel **অথবা** Netlify — একটা যথেষ্ট।)

#### 📄 `.gitignore`

```
node_modules
dist
.env
.DS_Store
.vercel
```

**লাইন বাই লাইন ব্যাখ্যা:**

- **লাইন 1** `node_modules` — Dependency ফোল্ডার।
- **লাইন 2** `dist` — Build output।
- **লাইন 3** `.env` — Secret/env ফাইল।
- **লাইন 4** `.DS_Store` — macOS ফাইল।
- **লাইন 5** `.vercel` — Vercel local ফোল্ডার।

*(খালি লাইন আর শুধু closing tag / bracket লাইনগুলো আগের ব্লক বন্ধ করে।)*

## 🗺️ পুরো প্রজেক্টের মানচিত্র — কোন ফাইল কোন ক্লাসে
| ফাইল | ব্যাখ্যা |
|---|---|
| `index.html`, `package.json`, `vite.config.js`, `index.css`, `LandingPage.jsx` | ক্লাস ১৩ |
| `Login.jsx`, form state | ক্লাস ১৪ |
| `Dashboard.jsx`, `useEffect` | ক্লাস ১৫ |
| `Navbar.jsx`, routing | ক্লাস ১৬ |
| `AuthContext.jsx`, `main.jsx` | ক্লাস ১৭ |
| `services/api.js` | ক্লাস ১০ |
| `ProtectedRoute.jsx`, `App.jsx`, `Invoices.jsx` | ক্লাস ২০ |
| `ClientsCRM.jsx` | ক্লাস ৮, ১২, ১৪, ১৫, ২১, ২৩ |
| `SettingsBilling.jsx` | ক্লাস ২৩–২৪ |
| `Code.gs` | ক্লাস ৯, ১৮, ১৯, ২১, ২২, ২৪ |

## ⚙️ পুরো অ্যাপ কিভাবে কাজ করে
`main.jsx` → `AuthProvider` → `App` routes → পেজ → `apiRequest` → `doPost` → Sheet / Gemini / Webhook → JSON → state → UI।

## ▶️ Defense demo ক্রম
Login → Dashboard → client যোগ → ৬ষ্ঠ client আটকানো → upgrade → AI draft → invoice → Paid → webhook.site → `team_member` দিয়ে `/billing` আটকানো।

`docs/defense/` এ checklist, rubric ও viva প্রশ্ন আছে; `final-exam/` শুধু instructor-এর জন্য। `README.md`-এর Live Demo URL নিজের আসল URL দিয়ে বদলান।

## ⭐ Production-এর আগে যা বাকি
Server-side auth ও plan যাচাই, আসল payment, error handling।

## 📦 এই ক্লাসের সম্পূর্ণ ফাইল

নিচের ফাইলগুলো আজ নতুন বা বদলানো। ওপরে পুরোটা দেখানো হয়নি, তাই এখান থেকে সম্পূর্ণ কোড নিন।

<details><summary><code>docs/defense/checklist.md</code> (নতুন)</summary>

````markdown
# Final Handover Checklist
- [ ] Live deployed URL in README.md
- [ ] Google Sheet with `Users`, `Clients`, `Invoices`, `Webhooks` tabs
- [ ] `GEMINI_API_KEY` stored in Apps Script Properties (never hardcoded in frontend)
- [ ] Tested `agency_owner` vs `team_member` access control
- [ ] Tested Free tier 5-client cap and Pro tier AI unlock
- [ ] Tested outbound webhook delivery to webhook.site or Zapier
````

</details>

<details><summary><code>docs/defense/rubric.md</code> (নতুন)</summary>

````markdown
# Final Micro-SaaS Defense Rubric (100 Marks)
| Area | Marks | Criteria |
|---|---:|---|
| Live Deployment & Architecture | 15 | Frontend live on Vercel/Netlify + GAS backend connected |
| Multi-Tenant Database & CRUD | 20 | `workspaceId` isolation across Users, Clients, Invoices, Webhooks |
| Auth & Role-Based Access Control | 15 | Protected routes enforcing `agency_owner`, `team_member`, `admin` |
| Gemini AI Automation | 15 | Working server-side AI lead follow-up draft generation |
| Outbound Webhook Integration | 15 | Live JSON event trigger on `client.created` and `invoice.paid` |
| Subscription & Pricing Gating | 10 | Enforced Free plan quota + Pro/Business upgrade unlock |
| Code Defense & Viva | 10 | Student explains architecture, security, and business model |
````

</details>

<details><summary><code>docs/defense/viva-questions.md</code> (নতুন)</summary>

````markdown
# Viva Defense Questions
1. How does `workspaceId` prevent one agency from reading another agency's clients?
2. Why do we send `Content-Type: text/plain;charset=utf-8` when calling Google Apps Script from `fetch`?
3. Why is `GEMINI_API_KEY` stored in `PropertiesService` instead of `.env` in React?
4. How does `ProtectedRoute.jsx` restrict `team_member` users from viewing `/invoices` and `/billing`?
5. Walk through what happens step-by-step when a user clicks **Mark Paid** on an invoice.
````

</details>

<details><summary><code>docs/USER_GUIDE.md</code> (নতুন)</summary>

````markdown
# ClientFlow Pro User Guide
1. **Sign In**: Choose `Agency Owner`, `Team Member`, or `Platform Super Admin`.
2. **CRM & AI**: Add leads in `ClientsCRM`. Free tier allows up to 5 clients. Upgrade to `Pro` to unlock Gemini AI follow-up drafts.
3. **Invoices & Webhooks**: Create invoices, mark them `Paid`, and fire JSON payloads to Zapier/Make/Slack.
````

</details>

<details><summary><code>README.md</code> (নতুন)</summary>

````markdown
# ClientFlow Pro — Final Micro-SaaS Capstone
Live Demo: https://clientflow-pro.vercel.app
Backend: Google Apps Script Web App + Google Sheets + Gemini 2.5 Flash API
````

</details>

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ ক্লাস শেষে দেওয়া হবে।
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ কাজ শেষে Git commit

```bash
git add .
git commit -m "feat(class-25-production-defense): complete lesson milestone"
```
