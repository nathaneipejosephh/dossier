# Dossier — Investor Intelligence

## Project Overview
Dossier is a cinematic SaaS investor research tool that fetches SEC EDGAR filings (10-K, 10-Q, 8-K), runs Claude AI analysis, and renders a premium, jargon-free financial dashboard.

**Core Flow:** User enters a ticker → app fetches real SEC EDGAR data → Claude AI analyzes financials → cinematic dashboard with interactive charts, AI summary, and PDF export.

## Tech Stack
- **Framework:** Next.js 16 (App Router, TypeScript)
- **AI:** Claude via `@anthropic-ai/sdk` (Sonnet model)
- **Auth:** NextAuth.js (Google OAuth, JWT sessions, no DB)
- **Charts:** Plotly.js (`plotly.js-basic-dist` + `react-plotly.js`)
- **Animations:** Framer Motion (scroll-triggered reveals)
- **PDF:** `html2canvas-pro` + `jspdf` (client-side)
- **Styling:** Tailwind CSS v4 (CSS-based config)
- **Deploy:** Vercel

## Architecture

### File Structure
```
app/
  page.tsx                          # Public landing page
  (auth)/sign-in/page.tsx           # Google OAuth sign-in
  (dashboard)/
    layout.tsx                      # Auth gate + floating navbar
    search/page.tsx                 # Company search with autocomplete
    report/[ticker]/page.tsx        # Main dossier report (dynamic)
  api/
    auth/[...nextauth]/route.ts     # NextAuth handler
    edgar/search/route.ts           # GET ?q= ticker autocomplete
    edgar/company/[ticker]/route.ts # GET full EDGAR financials
    analyze/route.ts                # POST Claude AI analysis

lib/
  auth.ts                           # NextAuth config
  constants.ts                      # EDGAR URLs, XBRL tags
  format.ts                         # Currency formatters
  edgar/
    client.ts                       # EDGAR fetch + rate limiter
    tickers.ts                      # Ticker→CIK lookup + search
    financials.ts                   # XBRL data extraction + dedup
    types.ts                        # EDGAR TypeScript types
  ai/
    analyze.ts                      # Claude prompt + response parser
    types.ts                        # AIAnalysis type
  charts/config.ts                  # Plotly dark theme
  pdf/generate.ts                   # Client-side PDF generation

components/
  landing/                          # Hero, features, CTA
  layout/                           # Floating navbar
  search/                           # Search bar + autocomplete
  report/                           # All report section components
  ui/                               # Scroll-reveal, glass-card, etc.
  providers/                        # AuthProvider
```

### Data Flow
1. User types ticker → debounced autocomplete via `/api/edgar/search`
2. Selection navigates to `/report/[ticker]`
3. Report page fetches `/api/edgar/company/[ticker]` → EDGAR companyfacts + submissions
4. EDGAR data extracted: revenue (4 tag fallback), net income, assets, liabilities, equity, debt, EPS
5. Deduplication: filter 10-K/FY, group by end date, keep most recently filed
6. Report renders financial data → simultaneously calls `/api/analyze` with Claude
7. Claude returns structured JSON: summary, investment type, strengths, risks, outlook

### EDGAR API Details
- **Endpoints:** `data.sec.gov/api/xbrl/companyfacts/`, `data.sec.gov/submissions/`
- **User-Agent required:** `"Dossier contact@dossier.app"`
- **Rate limit:** 10 req/s, enforced with 110ms delay
- **Revenue tag fallback order:** RevenueFromContractWithCustomerExcludingAssessedTax → ...IncludingAssessedTax → Revenues → SalesRevenueNet
- **CIK padding:** zero-pad to 10 digits

### Design System
- **Palette:** #0a0a0a (black), #141414 (charcoal), #1e1e1e (smoke), #f5f0e8 (cream), #c9a84c (gold)
- **Typography:** Instrument Serif (headlines), Inter (body)
- **Aesthetic:** Cinematic dark, massive editorial numbers, scroll-triggered reveals, glassmorphism cards

## Environment Variables
```
GOOGLE_CLIENT_ID        # Google OAuth
GOOGLE_CLIENT_SECRET    # Google OAuth
NEXTAUTH_SECRET         # JWT signing secret
NEXTAUTH_URL            # http://localhost:3000 locally
ANTHROPIC_API_KEY       # Claude API key
```

## Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — ESLint

## Key Conventions
- Tailwind v4: theme tokens defined in `app/globals.css` via `@theme inline`, NOT in tailwind.config
- Plotly charts use `dynamic(() => import("react-plotly.js"), { ssr: false })` to avoid SSR issues
- All EDGAR data processing lives in `lib/edgar/financials.ts` — the `extractAnnualMetric` function handles tag fallback and deduplication
- Claude AI prompt in `lib/ai/analyze.ts` — ONLY includes raw EDGAR numbers, explicitly prevents hallucination
- Auth protects dashboard routes server-side in `app/(dashboard)/layout.tsx`
- PDF export is client-side only (html2canvas captures `#report-content` div)
