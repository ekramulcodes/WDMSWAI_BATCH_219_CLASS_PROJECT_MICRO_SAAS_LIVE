# Class 25: Production Build, Deployment & Micro-SaaS Capstone Defense

| | |
|---|---|
| **Module** | ClientFlow Pro Micro-SaaS Capstone |
| **Start from** | `class-24-saas-pricing-monetization/project` |
| **End result** | `class-25-production-defense/project` |
| **Time plan** | 20 min concept · 65 min live coding · 15 min Q&A & git commit |

---

## 🎯 এই ক্লাসে কী শিখবে
Deploy, documentation, final defense।

## 🧰 ক্লাসের আগে মেন্টরের সেটআপ
1. GitHub, Vercel বা Netlify account।
2. 🔴 Local-এ একবার:
```bash
cd frontend
npm install -D @vitejs/plugin-react@^4
npm run build
```
এটা না করলে deploy-ও fail করবে। আপডেট হওয়া `package.json` ও `package-lock.json` commit করো।
3. Hosting dashboard-এ Environment Variable `VITE_GAS_WEB_APP_URL` দাও।
4. `.env` GitHub-এ যাবে না (`.gitignore`-এ আছে)।

## 💻 কোড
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

`docs/defense/` এ checklist, rubric ও viva প্রশ্ন আছে; `final-exam/` শুধু instructor-এর জন্য। `README.md`-এর Live Demo URL নিজের আসল URL দিয়ে বদলাও।

## ⭐ Production-এর আগে যা বাকি
Server-side auth ও plan যাচাই, আসল payment, error handling।

---

## 📝 কুইজ ও অ্যাসাইনমেন্ট

- কুইজ (15টি MCQ): [MCQ-QUIZ.txt](MCQ-QUIZ.txt)
- অ্যাসাইনমেন্ট: [ASSIGNMENT.txt](ASSIGNMENT.txt)

## ✅ ক্লাস শেষে Git commit

```bash
git add .
git commit -m "feat(class-25-production-defense): complete lesson milestone"
```
