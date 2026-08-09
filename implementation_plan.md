# RAKSHAK AI — Implementation Plan

> **"Detect the Scam. Expose the Network. Prevent the Next Victim."**

An AI-powered Digital Public Safety Intelligence platform for a hackathon. Three integrated pillars: **Scam Detection**, **Fraud Network Intelligence**, **Geospatial Threat Intelligence**.

---

## User Review Required

**Database**: The plan uses Prisma ORM. Please confirm if you have **PostgreSQL** installed locally, or if you'd prefer **SQLite** for faster hackathon setup (Prisma supports both with a one-line change in the schema).

**AI Provider**: The plan implements a dual-provider architecture (Demo mock + real LLM API). For the real provider, which LLM API do you have access to? Options: **OpenAI**, **Google Gemini**, **Anthropic**, or **none** (demo-only mode is fully functional and impressive).

**Map Tiles**: Using **OpenFreeMap / CartoCDN Dark Matter** (free, no API key, no quotas). Confirm this is acceptable.

## Open Questions

**Authentication depth**: The plan implements a simple role switcher (Citizen / Investigator / Admin) with no real auth backend — suitable for a hackathon demo. If you need NextAuth.js with actual login flow, please specify.

**Database seeding**: Plan generates 500+ synthetic incidents, 50+ clusters, 100+ entities via a prisma db seed script. This is deterministic (no LLM needed) and produces a convincing dashboard from first load.

---

## Architecture Overview

The architecture follows this flow:

```
Citizen Input / Investigator Query
        |
    API Gateway (Next.js API Routes)
        |
    AI Analysis Layer
    /       |        \
  NLP   Entity    Risk
        Extract   Engine
        |
    Incident Intelligence
        |
    Fraud Graph Engine
        |
    Threat Prediction
        |
    Database (Prisma + PostgreSQL)
        |
    /       |            \
Dashboard  Map    Intelligence Briefs
        |
    Investigator Actions
```

Key components:
- **Frontend**: Next.js App Router with 7 core pages
- **API Layer**: 8 API routes for all operations
- **AI Services**: 6 modular services with provider abstraction (Demo + Real)
- **Data Layer**: Prisma ORM with 10 core models

---

## Proposed Changes

### Phase 1 — Project Scaffold and Foundation

**Project initialization:**
```bash
npx create-next-app@latest ./ --typescript --tailwind --eslint --app --import-alias "@/*" --use-npm
npx shadcn@latest init
```

**Key dependencies:**
- prisma, @prisma/client — ORM
- zod — Schema validation  
- recharts — Dashboard charts
- cytoscape, react-cytoscapejs — Network graph
- maplibre-gl — Geospatial map
- lucide-react — Icons

**Project structure:**
```
/
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx          # Root layout with sidebar
│   │   ├── page.tsx            # Dashboard (command center)
│   │   ├── citizen/page.tsx
│   │   ├── analyzer/page.tsx
│   │   ├── networks/page.tsx
│   │   ├── map/page.tsx
│   │   ├── incidents/page.tsx
│   │   ├── incidents/[id]/page.tsx
│   │   ├── intelligence/page.tsx
│   │   └── api/                # API routes
│   ├── components/
│   │   ├── ui/                 # shadcn/ui
│   │   ├── layout/             # Sidebar, topbar, system status
│   │   ├── dashboard/          # KPIs, charts, alerts
│   │   ├── analyzer/           # Input, results, risk gauge
│   │   ├── network/            # Cytoscape graph, cluster cards
│   │   ├── map/                # MapLibre map, hotspot cards
│   │   ├── incidents/          # Table, detail view
│   │   ├── intelligence/       # Brief cards
│   │   ├── citizen/            # Simplified citizen UI
│   │   └── shared/             # Risk badge, loading steps, demo banner
│   ├── services/ai/            # AI provider abstraction
│   ├── types/                  # TypeScript type definitions
│   ├── data/                   # Demo scenarios, i18n translations
│   ├── hooks/                  # Custom React hooks
│   └── lib/                    # Utilities, constants, Prisma client
├── README.md
└── HACKATHON_PITCH.md
```

---

### Phase 2 — Database Schema and Synthetic Data

**Prisma Schema Models:**

| Model | Purpose |
|---|---|
| Incident | Individual fraud reports with risk score, type, location |
| Entity | Phones, UPI IDs, bank accounts, URLs, persons, organizations |
| EntityRelationship | Links between entities |
| FraudCluster | Groups of connected incidents |
| ClusterIncident | Many-to-many: cluster to incident |
| ClusterEntity | Many-to-many: cluster to entity |
| Location | Geographic data with coordinates |
| AIAnalysis | Stored AI analysis results (JSON) |
| AuditLog | All system actions with timestamps |
| ThreatEvent | Time-series data for trend charts |

**Seed Script generates:**
- 500+ incidents across 10 Indian cities, 8 scam types, spanning 90 days
- 50+ fraud clusters with realistic growth patterns
- 200+ entities (phones, UPIs, accounts, persons)
- 500+ entity relationships forming fraud networks
- 100+ threat events for time-series trending

---

### Phase 3 — AI Services Architecture

**AI Provider Abstraction:**
```typescript
interface AIProvider {
  analyzeScam(input: string): Promise<ScamAnalysis>;
  extractEntities(input: string): Promise<ExtractedEntity[]>;
  generateBrief(cluster: FraudClusterData): Promise<IntelligenceBrief>;
}
// Auto-selects DemoAIProvider if no API key configured
```

**DemoAIProvider** — deterministic, no API key needed:
- Keyword matching + pattern scoring for scam detection
- Regex-based entity extraction
- Template-based intelligence brief generation

**RiskScoringService — "Why This Threat?" breakdown:**

| Indicator | Max Score |
|---|---|
| Government impersonation | 20 |
| Threat of arrest | 18 |
| Urgency / time pressure | 15 |
| Financial demand | 14 |
| Isolation request | 12 |
| Video-call coercion | 10 |
| Identity verification pressure | 8 |
| Secrecy demand | 7 |
| Fake legal references | 6 |
| Known scam pattern match | 5 |

---

### Phase 4 — Core Pages

**Dashboard (/) — Command Center:**
- KPI row: Total Incidents, Active Clusters, High-Risk, Estimated Exposure
- 30-day threat trend line chart (Recharts)
- Fraud type distribution donut chart
- Top 5 active cluster cards
- Recent AI-generated alerts
- System status indicators

**Scam Analyzer (/analyzer):**
- Left: Tab-based input (Call/WhatsApp/SMS/Email/Complaint) + demo scenario dropdown + Analyze button with multi-step loading
- Right: Risk gauge, scam type, confidence, "WHY THIS THREAT?" breakdown, entities, red flags, recommendations, "Add to Investigation" button

**Fraud Networks (/networks):**
- Interactive Cytoscape.js graph with color-coded nodes
- Cluster cards with filters (risk, location, type, date)
- Entity intelligence panel on node selection
- "Generate Intelligence Brief" button

**Threat Map (/map):**
- Full MapLibre GL JS map (dark theme) centered on India
- Circle markers + heatmap toggle
- Emerging Threat panel with growth metrics
- Date/type/risk/state filters

**Incidents (/incidents + /incidents/[id]):**
- Sortable/filterable table with pagination
- Detail page with full analysis, timeline, connected incidents

**Intelligence (/intelligence):**
- AI-generated briefs for top clusters with disclaimers

**Citizen Mode (/citizen):**
- Simplified interface, no sidebar
- "Check a Suspicious Message" + SAFE/SUSPICIOUS/HIGH RISK/CRITICAL result
- Safety tips + language selector

---

### Phase 5 — Design System

Dark intelligence command center:
```
Background:     hsl(220, 20%, 8%)     Near-black navy
Cards:          hsl(220, 18%, 12%)    Dark surfaces
Borders:        hsl(220, 15%, 20%)    Subtle
Accent Blue:    hsl(210, 100%, 60%)   Actions
Accent Cyan:    hsl(185, 80%, 55%)    Data highlights
Risk Low:       hsl(145, 65%, 45%)    Green
Risk Medium:    hsl(45, 95%, 55%)     Amber  
Risk High:      hsl(25, 95%, 55%)     Orange
Risk Critical:  hsl(0, 85%, 55%)      Red
Font:           Inter + JetBrains Mono
```

---

### Phase 6 — Demo Mode

| Scenario | Demonstrates |
|---|---|
| Digital Arrest Scam | CBI impersonation -> CRITICAL risk -> entity extraction -> cluster linkage |
| UPI Fraud Network | UPI complaint -> 8 linked IDs -> 3 districts |
| Emerging Hotspot | Kolkata zone +37% growth -> AI recommendation |
| Multi-District Cluster | Cluster RK-027 -> 43 incidents -> 5 districts |

---

### Phase 7 — i18n + Audit Log

- JSON-based i18n: English, Hindi, Bengali
- Audit log tracking all system actions

---

### Phase 8 — Documentation

- README.md: Problem, solution, architecture, setup, limitations
- HACKATHON_PITCH.md: Elevator pitch, demo script, judge Q&A

---

## Implementation Order

| Phase | Deliverable | Est. Time |
|---|---|---|
| 1 | Project scaffold, dependencies, design system | 30 min |
| 2 | Prisma schema + seed script | 45 min |
| 3 | AI services (demo provider, risk scoring) | 45 min |
| 4a | Layout (sidebar, topbar) | 30 min |
| 4b | Dashboard with KPIs, charts | 45 min |
| 4c | Scam Analyzer with "Why This Threat?" | 60 min |
| 4d | Fraud Networks (Cytoscape graph) | 60 min |
| 4e | Threat Map (MapLibre) | 45 min |
| 4f | Incidents table + detail | 30 min |
| 4g | Intelligence briefs | 20 min |
| 4h | Citizen mode | 20 min |
| 5 | Demo scenarios + flow | 20 min |
| 6 | i18n (EN/HI/BN) | 15 min |
| 7 | Audit log | 10 min |
| 8 | README + HACKATHON_PITCH.md | 20 min |
| 9 | Polish, testing, error states | 30 min |

---

## Verification Plan

**Build verification:**
```bash
npm run build          # No build errors
npx prisma db push     # Schema valid
npm run db:seed        # Seeding works
npm run dev            # All routes load
```

**Manual checks:**
- All 7 pages render without errors
- Dashboard KPIs show seeded data
- Scam analyzer produces analysis with "Why This Threat?" breakdown
- Network graph renders interactively
- Map shows markers on Indian cities
- Demo scenarios produce correct results
- Citizen mode works
- i18n switches languages
- Loading/error states present
- Synthetic data disclaimers visible
- No dead buttons or broken routes

---

## Key Design Decisions

1. **Cytoscape.js over D3** — Built-in graph algorithms + react wrapper = faster dev
2. **MapLibre + free tiles** — No API key, dark theme, no vendor lock-in
3. **Demo AI as default** — Works out-of-box, real LLM is optional
4. **Transparent scoring over black-box ML** — Stronger innovation story for judges
5. **Server Components + API Routes** — SSR for data, API routes for mutations
