# CareerForge Pro — ATS Resume Generator

## Project structure

```
careerforge-pro/
├── Frontend/   React + Redux  (port 3000)
└── backend/    Node + Express (port 4000)
```

## Setup

### 1. Environment variables

```bash
cp backend/.env.example backend/.env
# Fill in MONGODB_URI, JWT_SECRET, GEMINI_API_KEY, STRIPE_* keys
# backend/.env is git-ignored: never commit it.
```

### 2. Install dependencies

```bash
cd backend && npm install
cd ../Frontend && npm install
```

### 3. Run locally

```bash
# Terminal 1 — API
cd backend && npm run dev

# Terminal 2 — React app
cd Frontend && npm start
```

## Week-wise build plan

| Week | Goal | Key deliverables |
|------|------|-----------------|
| 1 | Builder core | SplitLayout, ResumeForm, LivePreview, Redux schema |
| 2 | AI & ATS | MagicButton, JD analysis, bullet rewrite, ATS scoring |
| 3 | PDF & payment | Puppeteer PDF, Stripe checkout + webhook |
| 4 | Polish | Dashboard, saved resumes, cover letter generator |

## Key environment variables

| Key | Description |
|-----|-------------|
| `GEMINI_API_KEY` | Google Gemini API key for JD analysis + bullet rewrites + cover letters |
| `STRIPE_SECRET_KEY` | Stripe payments |
| `STRIPE_WEBHOOK_SECRET` | Validate incoming Stripe events |
| `STRIPE_PRO_PRICE_ID` | Your Pro subscription price ID from Stripe dashboard |
| `JWT_SECRET` | Sign user tokens — use a long random string |
| `MONGODB_URI` | MongoDB connection string |
| `CLIENT_URL` | URL of the React app, used for CORS and Stripe redirect URLs |

## Deploying the frontend

The React app reads `REACT_APP_API_URL` at build time. Set it in your hosting provider (for example Vercel) to the deployed backend's `/api` URL. Otherwise the built site calls `http://localhost:4000/api`, and sign-in, AI analysis, PDF export and payments fail for visitors.

## Stripe webhook setup (local)

```bash
stripe listen --forward-to localhost:4000/api/payment/webhook
```