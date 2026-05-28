# CareerForge Pro — ATS Resume Generator

## Project structure

```
careerforge-pro/
├── frontend/   React + Redux  (port 3000)
└── backend/    Node + Express (port 4000)
```

## Setup

### 1. Environment variables

```bash
cp .env.example backend/.env
# Fill in MONGODB_URI, JWT_SECRET, ANTHROPIC_API_KEY, STRIPE_* keys
```

### 2. Install dependencies

```bash
cd backend && npm install
cd ../frontend && npm install
```

### 3. Run locally

```bash
# Terminal 1 — API
cd backend && npm run dev

# Terminal 2 — React app
cd frontend && npm start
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
| `ANTHROPIC_API_KEY` | For JD analysis + bullet rewrites + cover letters |
| `STRIPE_SECRET_KEY` | Stripe payments |
| `STRIPE_WEBHOOK_SECRET` | Validate incoming Stripe events |
| `STRIPE_PRO_PRICE_ID` | Your Pro subscription price ID from Stripe dashboard |
| `JWT_SECRET` | Sign user tokens — use a long random string |
| `MONGODB_URI` | MongoDB connection string |

## Stripe webhook setup (local)

```bash
stripe listen --forward-to localhost:4000/api/payment/webhook
```