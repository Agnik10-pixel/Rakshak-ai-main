# 🛡️ RAKSHAK AI

**AI-Powered Digital Public Safety Intelligence Platform**

> *"Detect the Scam. Expose the Network. Prevent the Next Victim."*

---

## 🎯 Problem

Digital fraud in India is scaling faster than investigation capacity. In 2025 alone, Indian citizens lost over ₹11,000 crore to digital scams. Traditional systems investigate fraud **after** victims have already lost money, treating each case as an isolated incident.

**The critical gap:** Individual incidents are rarely connected to reveal the networks behind them.

## 💡 Solution

RAKSHAK AI shifts law enforcement from **reactive case investigation** to **predictive threat intelligence** by:

1. **Detecting** scams through AI-powered analysis of suspicious communications
2. **Extracting** entities (phone numbers, UPI IDs, bank accounts) from each incident
3. **Connecting** individual incidents into fraud networks through entity correlation
4. **Visualizing** fraud clusters and geographic hotspots
5. **Predicting** emerging threats before they scale
6. **Recommending** investigative actions

## 🏗️ Architecture

```
Citizen Input / Complaint
        ↓
    API Gateway (Next.js API Routes)
        ↓
    AI Analysis Layer
    ├── Scam Detection Service
    ├── Entity Extraction Service
    └── Risk Scoring Service
        ↓
    Incident Intelligence Store
        ↓
    Fraud Graph Engine
    ├── Entity Correlation
    ├── Cluster Detection
    └── Network Analysis
        ↓
    Threat Prediction Engine
        ↓
    Intelligence Output
    ├── Command Center Dashboard
    ├── Interactive Network Graph
    ├── Geospatial Threat Map
    └── AI Investigation Briefs
```

## 🧠 AI Architecture

### Dual Provider System
- **DemoAIProvider**: Deterministic analysis using pattern matching, keyword detection, and explainable scoring. Works without any API key.
- **RealAIProvider**: LLM-powered analysis using OpenAI/Gemini/Anthropic APIs. Configurable via environment variables.

### Explainable Risk Scoring — "Why This Threat?"

Every risk score is fully transparent:

| Indicator | Max Score |
|---|---|
| Government impersonation | +20 |
| Threat of arrest | +18 |
| Urgency / time pressure | +15 |
| Financial demand | +14 |
| Isolation request | +12 |
| Video-call coercion | +10 |
| Identity verification pressure | +8 |
| Secrecy demand | +7 |
| Fake legal references | +6 |
| Known scam pattern match | +5 |

### Entity Extraction
Automatic extraction of: phone numbers, UPI IDs, bank accounts, URLs, email addresses, and monetary amounts.

## 🔗 Fraud Network Methodology

1. Each analyzed incident generates structured entity records
2. Entities are correlated across incidents (shared phone, same UPI, similar script)
3. Connected entities form fraud clusters
4. Clusters are scored based on: entity overlap, incident frequency, financial exposure, geographic spread, temporal growth
5. High-risk clusters generate AI investigation briefs

## ⚙️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15, React 19, TypeScript |
| Styling | Tailwind CSS |
| UI Components | Custom components + lucide-react icons |
| Charts | Recharts |
| Network Graph | Cytoscape.js |
| Maps | MapLibre GL JS + CartoCDN (free, no API key) |
| Backend | Next.js API Routes |
| Database | SQLite (dev) / PostgreSQL (production) |
| ORM | Prisma |
| AI | Provider abstraction (Demo / LLM API) |

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Generate Prisma client
npx prisma generate

# 3. Create database and push schema
npx prisma db push

# 4. Seed synthetic data (500+ incidents, 50+ clusters)
npm run db:seed

# 5. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📊 Demo Scenarios

The platform includes 4 preloaded scenarios:

1. **Digital Arrest Scam** — CBI impersonation with video-call coercion
2. **UPI Fraud Network** — Multi-UPI payment fraud across 3 districts
3. **Investment Scam** — Fake crypto investment with guaranteed returns
4. **Courier Scam** — Customs impersonation with narcotics threat

## 🔐 Privacy & Safety

- **All data is synthetic** — no real personal information or crime records
- AI outputs clearly labeled as "AI-generated, requires human verification"
- Terminology uses "suspected," "potentially linked," "AI-generated lead"
- No claims about real-world crime detection
- Input validation and sanitization on all API endpoints

## ⚠️ Limitations

- Prototype demonstration — not production-ready
- Demo AI provider uses pattern matching, not trained ML models
- Synthetic data does not represent actual crime patterns
- Network correlations are simulated
- Threat predictions are rule-based, not statistical models

## 🗺️ Scalability Design

The architecture supports future scaling to:
- Streaming incident ingestion (message queues)
- Large-scale graph databases (Neo4j)
- Vector search for scam script similarity
- Real-time alerting pipelines
- Multi-agency role-based access
- Model monitoring and feedback loops

## 📄 License

Built for hackathon demonstration purposes.

---

**RAKSHAK AI** — *Don't just investigate the scam. Understand the network behind it.*
