# 🚀 ClientFlow Pro

### AI-Powered Business & Client Management Micro-SaaS — ২৫ ক্লাসের Live Coding কোর্স

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![DaisyUI](https://img.shields.io/badge/DaisyUI-5-5A0EF8?logo=daisyui&logoColor=white)
![Apps Script](https://img.shields.io/badge/Google_Apps_Script-Backend-4285F4?logo=google&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini-AI-8E75B2?logo=googlegemini&logoColor=white)

একটা সাধারণ HTML পেজ থেকে শুরু করে ধাপে ধাপে একটা সম্পূর্ণ Micro-SaaS অ্যাপ — client management, invoice, AI follow-up, webhook আর subscription প্ল্যানসহ।

---

## 📑 সূচিপত্র

1. [প্রজেক্টটা কী](#-প্রজেক্টটা-কী)
2. [কোন সমস্যার সমাধান করে](#-কোন-সমস্যার-সমাধান-করে)
3. [ফাইনাল আউটপুট](#-ফাইনাল-আউটপুট)
4. [টেক স্ট্যাক](#-টেক-স্ট্যাক)
5. [কিভাবে কাজ করে](#-কিভাবে-কাজ-করে)
6. [ক্লাস অনুযায়ী যাত্রা](#-ক্লাস-অনুযায়ী-যাত্রা)
7. [ফোল্ডার গঠন](#-ফোল্ডার-গঠন)
8. [চালু করার নিয়ম](#-চালু-করার-নিয়ম)
9. [স্টুডেন্ট কী শিখবে ও কিভাবে উপকৃত হবে](#-স্টুডেন্ট-কী-শিখবে-ও-কিভাবে-উপকৃত-হবে)
10. [মূল্যায়ন](#-মূল্যায়ন)
11. [সীমাবদ্ধতা ও পরবর্তী ধাপ](#️-সীমাবদ্ধতা-ও-পরবর্তী-ধাপ)

---

## 💡 প্রজেক্টটা কী

**ClientFlow Pro** হলো freelancer ও ছোট agency-র জন্য একটা client ও business management অ্যাপ। একই অ্যাপে অনেক প্রতিষ্ঠান কাজ করতে পারে (**multi-tenant**), প্রত্যেকের ডাটা তার `workspaceId` দিয়ে আলাদা থাকে।

এটা একই সাথে:
- একটা **কাজ করা প্রোডাক্ট** (শেখার ও demo দেওয়ার উপযোগী MVP), এবং
- একটা **শেখানোর curriculum** — প্রতিটি ক্লাসে প্রজেক্টের একটা নতুন অংশ।

## 🎯 কোন সমস্যার সমাধান করে

| সমস্যা | ClientFlow Pro-র সমাধান |
|---|---|
| Lead-এর তথ্য chat, খাতা আর spreadsheet-এ ছড়ানো | এক জায়গায় Client CRM |
| কে lead, কে proposal পেয়েছে মনে থাকে না | Pipeline status: `Lead` → `Proposal Sent` → `Active Client` |
| Follow-up email লিখতে সময় যায় | Gemini AI এক ক্লিকে draft দেয় |
| কে টাকা দিয়েছে হিসাব থাকে না | Invoice ও Paid Revenue dashboard |
| অন্য tool-এ হাতে তথ্য তুলতে হয় | Webhook দিয়ে Zapier / Make / Slack-এ পাঠানো |

### কারা ব্যবহার করতে পারে
Freelancer · Digital marketing agency · Coaching center · Clinic বা ছোট সার্ভিস ব্যবসা — niche অনুযায়ী লেখা আর field বদলে নিলেই হয়।

## 🏁 ফাইনাল আউটপুট

কোর্স শেষে যা পাওয়া যায়:

| মডিউল | কাজ | পেজ / ফাইল |
|---|---|---|
| Landing ও Pricing | প্রোডাক্ট পরিচিতি ও ৩টি প্ল্যান | `LandingPage.jsx` |
| Login ও Role | Agency Owner, Team Member, Platform Admin | `Login.jsx`, `AuthContext.jsx` |
| Dashboard | Total Clients, Open Leads, Paid Revenue | `Dashboard.jsx` |
| Client CRM | Client যোগ, তালিকা, search | `ClientsCRM.jsx` |
| AI Assistant | Follow-up email draft ও copy | `ClientsCRM.jsx`, `Code.gs` |
| Invoices | Invoice তৈরি ও Mark Paid | `Invoices.jsx` |
| Billing ও Integration | প্ল্যান বদল, webhook URL সংরক্ষণ | `SettingsBilling.jsx` |
| Backend API | ১০টি action-সহ JSON API | `backend/Code.gs` |
| Database | ৪টি tab-এর Google Sheet | `Users`, `Clients`, `Invoices`, `Webhooks` |

### প্ল্যান

| | Free | Pro | Business |
|---|---|---|---|
| দাম | $0 | $19/মাস | $49/মাস |
| Client সীমা | ৫টি | সীমাহীন | সীমাহীন |
| AI follow-up | ❌ | ✅ | ✅ |

> প্ল্যান বদল এখানে **demo** — কোনো আসল payment নেই। Pricing কার্ডের team/analytics feature-গুলো marketing লেখা, সব আলাদাভাবে কোডে বানানো হয়নি।

### Role অনুযায়ী access

| পেজ | agency_owner | admin | team_member |
|---|:---:|:---:|:---:|
| Dashboard, CRM & AI | ✅ | ✅ | ✅ |
| Invoices, Billing | ✅ | ✅ | ❌ |

## 🧱 টেক স্ট্যাক

| স্তর | প্রযুক্তি | কেন বেছে নেওয়া |
|---|---|---|
| Markup ও ভিত্তি | HTML5, JavaScript (ES6+) | Framework-এর আগে মূল ভিত্তি শেখা |
| UI | React 19 | Component ভিত্তিক, চাকরির বাজারে প্রচলিত |
| Build tool | Vite 6 | দ্রুত development server |
| Styling | Tailwind CSS (ক্লাস ৩–১২-তে CDN/v3 সেটআপ, ১৩ থেকে v4), DaisyUI 5 | দ্রুত ও সুন্দর UI |
| Routing | React Router 7 | পেজ reload ছাড়া navigation |
| Notification | React Hot Toast | সহজ feedback |
| Backend | Google Apps Script Web App | আলাদা server ভাড়া লাগে না |
| Database | Google Sheets | ফ্রি, চোখে দেখা যায়, শেখা সহজ |
| AI | Gemini API (`gemini-2.5-flash`) | Server থেকে email draft |
| Automation | Outbound Webhooks | অন্য অ্যাপের সাথে সংযোগ |
| Hosting | Vercel অথবা Netlify | GitHub থেকে সহজ deploy |

## ⚙️ কিভাবে কাজ করে

```mermaid
flowchart LR
    U[👤 User] --> R[React App<br/>Vercel / Netlify]
    R -- "POST { action, token, payload }" --> G[Apps Script<br/>doPost router]
    G --> S[(Google Sheets)]
    G --> AI[Gemini API]
    G --> W[Webhooks<br/>Zapier / Make / Slack]
    G -- "JSON { success, ... }" --> R
```

**উদাহরণ — নতুন client যোগ:**
1. User form পূরণ করে **Save Client** চাপে।
2. Free প্ল্যানে ৫টি client থাকলে অ্যাপ সেখানেই আটকায়।
3. `apiRequest("ADD_CLIENT", ...)` backend-এ যায়।
4. `doPost` → `addClient` → `Clients` tab-এ নতুন সারি।
5. Webhook সেট থাকলে `client.created` event পাঠানো হয়।
6. তালিকা আবার লোড হয়ে নতুন client দেখায়।

## 🗺️ ক্লাস অনুযায়ী যাত্রা

**প্রতিটি ক্লাসের ধরন:** ২০ মিনিট concept → ৬৫ মিনিট live coding → ১৫ মিনিট প্রশ্নোত্তর ও Git commit। এরপর ১৫টি MCQ, আর প্রয়োজন হলে অ্যাসাইনমেন্ট।

📘 = lesson · ❓ = কুইজ · 📝 = অ্যাসাইনমেন্ট

### ধাপ ১ — Website-এর ভিত্তি (ক্লাস ১–৬)

| ক্লাস | কী করানো হয় | প্রজেক্ট ফোল্ডারে কী আছে | রিসোর্স |
|---|---|---|---|
| 01 | Semantic HTML5 landing page | `index.html`, logo ও favicon | [📘](class-01-html5-semantics/LESSON.md) [❓](class-01-html5-semantics/MCQ-QUIZ.txt) [📝](class-01-html5-semantics/ASSIGNMENT.txt) |
| 02 | Login form ও validation | + `login.html` | [📘](class-02-forms-media/LESSON.md) [❓](class-02-forms-media/MCQ-QUIZ.txt) [📝](class-02-forms-media/ASSIGNMENT.txt) |
| 03 | Tailwind, brand token | Tailwind দিয়ে সাজানো `index.html`, `tailwind.config.js`, `input.css`, `package.json` | [📘](class-03-tailwind-intro/LESSON.md) [❓](class-03-tailwind-intro/MCQ-QUIZ.txt) [📝](class-03-tailwind-intro/ASSIGNMENT.txt) |
| 04 | Flexbox ও Grid | ক্লাস ৩-এর পেজ; features grid lesson থেকে লাইভ যোগ হয় | [📘](class-04-flexbox-grid/LESSON.md) [❓](class-04-flexbox-grid/MCQ-QUIZ.txt) [📝](class-04-flexbox-grid/ASSIGNMENT.txt) |
| 05 | AI-র কোড audit ও refactor | + `ai-raw-output.html` (অনুশীলনের কাঁচা কোড) | [📘](class-05-ai-ui-to-tailwind/LESSON.md) [❓](class-05-ai-ui-to-tailwind/MCQ-QUIZ.txt) [📝](class-05-ai-ui-to-tailwind/ASSIGNMENT.txt) |
| 06 | FAQ accordion ও animation | আগের পেজ; নতুন অংশ lesson থেকে লাইভ যোগ হয় | [📘](class-06-components-animations/LESSON.md) [❓](class-06-components-animations/MCQ-QUIZ.txt) |

### ধাপ ২ — JavaScript ও Data Logic (ক্লাস ৭–১২)

এই ধাপের প্রজেক্ট ফোল্ডারগুলোতে একই ভিত্তি: `index.html`, `crm-logic.js`, `api.js`। প্রতিটি ক্লাস ঐ logic-এর আলাদা দিক নিয়ে কাজ করে। Login পেজ এই ফোল্ডারগুলোতে নেই।

| ক্লাস | কী করানো হয় | মূল অনুশীলন | রিসোর্স |
|---|---|---|---|
| 07 | Array, object, function | `PLANS`, `filterClients`, `calculatePaidRevenue` | [📘](class-07-js-data-structures/LESSON.md) [❓](class-07-js-data-structures/MCQ-QUIZ.txt) [📝](class-07-js-data-structures/ASSIGNMENT.txt) |
| 08 | Search ও filter | Live search demo পেজ | [📘](class-08-search-filter-pipeline/LESSON.md) [❓](class-08-search-filter-pipeline/MCQ-QUIZ.txt) |
| 09 | KPI হিসাব | `filter` ও `reduce` | [📘](class-09-financial-calculations/LESSON.md) [❓](class-09-financial-calculations/MCQ-QUIZ.txt) [📝](class-09-financial-calculations/ASSIGNMENT.txt) |
| 10 | Fetch ও API wrapper | `apiRequest()` | [📘](class-10-fetch-api-wrapper/LESSON.md) [❓](class-10-fetch-api-wrapper/MCQ-QUIZ.txt) |
| 11 | Env ও localStorage | Session মনে রাখা | [📘](class-11-env-localstorage/LESSON.md) [❓](class-11-env-localstorage/MCQ-QUIZ.txt) |
| 12 | Error ও loading state | `try / catch / finally`, toast | [📘](class-12-error-loading-states/LESSON.md) [❓](class-12-error-loading-states/MCQ-QUIZ.txt) [📝](class-12-error-loading-states/ASSIGNMENT.txt) |

### ধাপ ৩ — React Application (ক্লাস ১৩–১৭)

ক্লাস ১৩ থেকে প্রজেক্ট `frontend/` ফোল্ডারে React অ্যাপ হয়ে যায়।

| ক্লাস | কী করানো হয় | প্রজেক্টের অংশ | রিসোর্স |
|---|---|---|---|
| 13 | React, Vite, component | `LandingPage`, `Login`, `Dashboard`, `ClientsCRM`, `Navbar`, config ফাইল | [📘](class-13-react-vite-components/LESSON.md) [❓](class-13-react-vite-components/MCQ-QUIZ.txt) [📝](class-13-react-vite-components/ASSIGNMENT.txt) |
| 14 | State ও controlled form | Login ও client form | [📘](class-14-controlled-forms-state/LESSON.md) [❓](class-14-controlled-forms-state/MCQ-QUIZ.txt) [📝](class-14-controlled-forms-state/ASSIGNMENT.txt) |
| 15 | `useEffect` | Dashboard ও CRM ডাটা লোড | [📘](class-15-useeffect-lifecycle/LESSON.md) [❓](class-15-useeffect-lifecycle/MCQ-QUIZ.txt) |
| 16 | Routing | + `App.jsx` | [📘](class-16-react-router-navigation/LESSON.md) [❓](class-16-react-router-navigation/MCQ-QUIZ.txt) [📝](class-16-react-router-navigation/ASSIGNMENT.txt) |
| 17 | Global auth state | + `AuthContext.jsx`, `services/api.js` | [📘](class-17-context-global-state/LESSON.md) [❓](class-17-context-global-state/MCQ-QUIZ.txt) |

### ধাপ ৪ — Full-Stack SaaS ও Launch (ক্লাস ১৮–২৫)

| ক্লাস | কী করানো হয় | প্রজেক্টের অংশ | রিসোর্স |
|---|---|---|---|
| 18 | Sheets multi-tenant database | + `backend/Code.gs` | [📘](class-18-sheets-multitenant-db/LESSON.md) [❓](class-18-sheets-multitenant-db/MCQ-QUIZ.txt) [📝](class-18-sheets-multitenant-db/ASSIGNMENT.txt) |
| 19 | REST-ধাঁচের API ও deploy | `doPost` router, frontend সংযোগ | [📘](class-19-apps-script-rest-api/LESSON.md) [❓](class-19-apps-script-rest-api/MCQ-QUIZ.txt) [📝](class-19-apps-script-rest-api/ASSIGNMENT.txt) |
| 20 | Role-based access | + `ProtectedRoute.jsx`, `Invoices.jsx` | [📘](class-20-auth-rbac-security/LESSON.md) [❓](class-20-auth-rbac-security/MCQ-QUIZ.txt) [📝](class-20-auth-rbac-security/ASSIGNMENT.txt) |
| 21 | Gemini AI automation | AI follow-up draft | [📘](class-21-gemini-ai-automation/LESSON.md) [❓](class-21-gemini-ai-automation/MCQ-QUIZ.txt) [📝](class-21-gemini-ai-automation/ASSIGNMENT.txt) |
| 22 | Outbound webhook | `client.created`, `invoice.paid` | [📘](class-22-outbound-webhooks/LESSON.md) [❓](class-22-outbound-webhooks/MCQ-QUIZ.txt) [📝](class-22-outbound-webhooks/ASSIGNMENT.txt) |
| 23 | Feature gating | + `SettingsBilling.jsx` | [📘](class-23-subscription-feature-gating/LESSON.md) [❓](class-23-subscription-feature-gating/MCQ-QUIZ.txt) [📝](class-23-subscription-feature-gating/ASSIGNMENT.txt) |
| 24 | Pricing ও upgrade flow | `UPDATE_PLAN` | [📘](class-24-saas-pricing-monetization/LESSON.md) [❓](class-24-saas-pricing-monetization/MCQ-QUIZ.txt) |
| 25 | Deploy ও final defense | + deploy config, user guide, viva ও rubric | [📘](class-25-production-defense/LESSON.md) [❓](class-25-production-defense/MCQ-QUIZ.txt) [📝](class-25-production-defense/ASSIGNMENT.txt) |

> **Instructor নোট:** কিছু ক্লাসের `project/` ফোল্ডারের কোড আগের ক্লাসের মতোই থাকে, আর ক্লাস ১৩–১৬-এর ফোল্ডারে পরের ক্লাসের ফাইল import করা আছে। তাই ক্লাস নেওয়ার আগে ঐ ক্লাসের `LESSON.md`-এর সেটআপ অংশ পড়ুন।

## 📂 ফোল্ডার গঠন

```
micro-saas-live/
├── README.md                     ← এই ফাইল
├── FULL-PROJECT-GUIDE.md         ← ফাইনাল আর্কিটেকচারের সারসংক্ষেপ
├── LESSON-LINE-BY-LINE.md        ← গুরুত্বপূর্ণ লাইনগুলোর দ্রুত ব্যাখ্যা
├── class-00-starter/             ← brand asset ও database schema
├── class-01-.../                 ← প্রতিটি ক্লাস ফোল্ডারে:
│   ├── LESSON.md                 ←   সেটআপ, কোড, লাইন বাই লাইন ব্যাখ্যা
│   ├── MCQ-QUIZ.txt              ←   ১৫টি প্রশ্ন (উত্তরসহ)
│   ├── ASSIGNMENT.txt            ←   যেসব ক্লাসে দরকার
│   └── project/                  ←   ক্লাসের কোড
│   ...
└── class-25-production-defense/
    ├── final-exam/               ← 🔒 শুধু instructor (answer key আছে)
    └── project/
        ├── frontend/             ← React অ্যাপ
        ├── backend/Code.gs       ← API
        ├── docs/                 ← user guide, checklist, rubric, viva
        ├── vercel.json
        └── netlify.toml
```

> ⚠️ `MCQ-QUIZ.txt`-এ উত্তর আর `final-exam/`-এ answer key আছে। স্টুডেন্টদের সাথে ফোল্ডার শেয়ার করার আগে এগুলো সরিয়ে নিন।

## 🚀 চালু করার নিয়ম

**লাগবে:** Node.js 20+, Git, Google account, Gemini API key।

### ১. Database
Google Sheet বানিয়ে ৪টি tab দিন (প্রথম সারিতে header, প্রতিটি আলাদা cell-এ):

| Tab | Header |
|---|---|
| `Users` | id, email, name, role, plan, workspaceId |
| `Clients` | id, workspaceId, name, email, status, notes, createdAt |
| `Invoices` | id, workspaceId, clientName, amount, status, createdAt |
| `Webhooks` | workspaceId, webhookUrl, createdAt |

### ২. Backend
1. Sheet থেকে **Extensions → Apps Script** খুলে `Code.gs` paste করুন।
2. **Project Settings → Script Properties**-এ `GEMINI_API_KEY` দিন।
3. **Deploy → New deployment → Web app** (Execute as: *Me*, Access: *Anyone*)।
4. `/exec` URL কপি করুন।

### ৩. Frontend
```bash
cd class-25-production-defense/project/frontend
npm install
npm install -D @vitejs/plugin-react@^4
cp .env.example .env      # .env-এ নিজের /exec URL বসান
npm run dev
```
> `@vitejs/plugin-react` আলাদাভাবে ইনস্টল করতে হয়, কারণ এটি এখনো `package.json`-এ যোগ করা নেই।

### ৪. Deploy
GitHub-এ push করে Vercel বা Netlify-তে import করুন, আর `VITE_GAS_WEB_APP_URL` environment variable দিন।

## 🎓 স্টুডেন্ট কী শিখবে ও কিভাবে উপকৃত হবে

**দক্ষতা**
- Responsive website (HTML, Tailwind)
- JavaScript দিয়ে ডাটা নিয়ে কাজ ও API call
- React: component, state, effect, routing, context
- Backend, database design ও multi-tenant ধারণা
- AI API ও webhook integration
- Git, environment variable ও deployment
- AI-এর লেখা কোড যাচাই করার অভ্যাস

**বাস্তব লাভ**
- 💼 **Portfolio:** নিজের deploy করা full-stack প্রজেক্ট
- 🧑‍💻 **Freelancing:** client-এর জন্য CRM, dashboard বা automation-এর prototype
- 💡 **নিজের প্রোডাক্ট:** niche বদলে নিজস্ব Micro-SaaS-এর শুরু
- 🗣️ **Interview:** architecture ও security ব্যাখ্যা করার অভিজ্ঞতা

## 📊 মূল্যায়ন

- **ক্লাস কুইজ:** ২৫টি, মোট ৩৭৫টি MCQ
- **অ্যাসাইনমেন্ট:** ১৮টি
- **Final exam:** ১০০ নম্বর
- **Project defense:** ১০০ নম্বর ([rubric](class-25-production-defense/project/docs/defense/rubric.md), [viva প্রশ্ন](class-25-production-defense/project/docs/defense/viva-questions.md), [checklist](class-25-production-defense/project/docs/defense/checklist.md))

## ⚠️ সীমাবদ্ধতা ও পরবর্তী ধাপ

এটি **শেখার ও demo দেওয়ার MVP**। আসল customer-এর ডাটা রাখার আগে নিচের কাজগুলো করতে হবে:

- [ ] Login-এ password যাচাই (এখন যেকোনো email দিয়ে ঢোকা যায়)
- [ ] Server-এ token যাচাই করে সেখান থেকে `workspaceId` ও `role` নেওয়া (এখন URL জানলে যে কেউ ডাটা পড়তে বা বদলাতে পারে)
- [ ] প্ল্যানের সীমা server-এও যাচাই
- [ ] আসল payment integration
- [ ] সব API call-এ error handling
- [ ] ডাটা বাড়লে Google Sheets ছেড়ে আসল database

স্টুডেন্টদের জন্য এই তালিকাই পরবর্তী শেখার roadmap।

---

**EasyLearn Institute** — Web Development & Micro-SaaS with AI
