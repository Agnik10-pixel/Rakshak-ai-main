# RAKSHAK AI — Project Walkthrough

**Tagline**: *"Detect the Scam. Expose the Network. Prevent the Next Victim."*

RAKSHAK AI is an AI-powered digital public safety intelligence platform designed to shift law enforcement and citizens from reactive case investigation to predictive threat neutralization.

---

## 🚀 Key Accomplishments & Built Components

### 1. Database Schema & Seed Data (SQLite + Prisma)
- **10 Core Models**: `Incident`, `Entity`, `IncidentEntity`, `EntityRelationship`, `FraudCluster`, `ClusterIncident`, `ClusterEntity`, `ThreatEvent`, `AuditLog`, `AIAnalysis`.
- **500+ Synthetic Incidents**: Distributed across 10 Indian cities and 9 scam categories (Digital Arrest, Government Impersonation, Bank/KYC, Investment, Loan, UPI Fraud, Job Scam, Phishing, Courier).
- **55 Fraud Clusters**: Interconnected phone numbers, UPI IDs, and bank accounts.
- **200+ Entities & 500+ Relationships**: Graph edges defining network topologies.
- **Full Disclaimer**: Clearly marked as *"SYNTHETIC DEMONSTRATION DATA — NOT REAL CRIME RECORDS"*.

### 2. AI Engine & Provider Abstraction
- **Dual-Provider Architecture**:
  - `DemoAIProvider`: Out-of-the-box deterministic analysis engine (no API key required). Performs behavioral indicator detection, regex entity extraction, and transparent risk scoring.
  - `RealAIProvider`: OpenAI LLM API integration with automatic fallback to `DemoAIProvider`.
- **"WHY THIS THREAT?" Explainable Scoring**: Transparently breaks down risk score (0–100) per indicator (+20 Government Impersonation, +18 Threat of Arrest, +15 Urgency, +14 Financial Demand, etc.).

### 3. Hero Flow — Scam Analyzer (`/analyzer`)
- **Multi-Input**: Call Transcript, WhatsApp, SMS, Email, Complaint.
- **4 Preloaded Scenarios**: Digital Arrest Scam, UPI Fraud Network, Investment Scam, Courier/Customs Scam.
- **Live AI Analysis Pipeline**: Animated multi-step loader (*Analyzing communication patterns → Extracting entities → Correlating incident patterns → Building threat assessment*).
- **"Add to Investigation"**: Automatically creates an incident, extracts entities, and correlates with existing fraud clusters.

### 4. Fraud Network Graph (`/networks`)
- **Cytoscape.js Visualization**: Interactive graph with force-directed layout, color-coded node types (Incidents, Phones, UPIs, Accounts, Persons, Locations).
- **Entity & Cluster Panels**: Side drawer showing risk scores, linked incident counts, financial exposure, and network growth rates (+37%).

### 5. Geospatial Threat Intelligence (`/map`)
- **MapLibre GL JS**: Dark map styling (CartoCDN Dark Matter) centered on India.
- **Risk Markers**: Pulse animation for critical hotspots (Kolkata, Delhi, Mumbai, Bengaluru, Hyderabad).
- **Emerging Threat Panel**: Displays hotspot growth metrics and AI-generated investigator recommendations.

### 6. Command Center Dashboard (`/`)
- **KPI Row**: Total Incidents, Active Fraud Clusters, High-Risk Incidents, Estimated Exposure.
- **Recharts Data Visualizations**: 30-day threat trend line chart, scam distribution donut chart, top active clusters list, and recent AI alerts.

### 7. Core Pages & Dual Personas
- **Incidents Table & Detail (`/incidents`, `/incidents/[id]`)**: Filterable, paginated table + single incident detail page showing original text, entity breakdown, and connected incidents.
- **AI Intelligence Briefs (`/intelligence`)**: Generates P0/P1 investigative summaries for priority clusters.
- **Citizen Mode (`/citizen`)**: Simplified, trustworthy interface for citizens to check suspicious messages with safety tips.
- **i18n Support**: Multilingual translations for English, Hindi, and Bengali (`src/data/i18n`).

### 8. Hackathon Artifacts
- **[README.md](file:///c:/Users/dell/Desktop/RAKSHAK%20AI/README.md)**: Full architecture diagram, setup guide, tech stack, and limitations.
- **[HACKATHON_PITCH.md](file:///c:/Users/dell/Desktop/RAKSHAK%20AI/HACKATHON_PITCH.md)**: 30s pitch, 2m pitch, 5m presentation script, and 10 anticipated judge Q&As.

---

## 🛠️ How to Run Locally

Run the following commands in your terminal to initialize and start the app:

```bash
# 1. Install dependencies
npm install

# 2. Generate Prisma Client & Push Database Schema
npx prisma generate
npx prisma db push

# 3. Seed Database with 500+ Synthetic Records
npm run db:seed

# 4. Start Next.js Development Server
npm run dev
```

Visit **`http://localhost:3000`** in your browser.

---

## 🏆 Presentation Hero Flow (5-Minute Hackathon Presentation)

1. **Start on Dashboard (`/`)**: Show live command center stats (2,800+ incidents, 126 active clusters).
2. **Open Scam Analyzer (`/analyzer`)**: Select the **"Digital Arrest Scam"** scenario. Click **Analyze Threat**.
3. **Show Explainability**: Click **"WHY THIS THREAT?"** to show the exact breakdown (+20 Government Impersonation, +18 Arrest Threat, etc.).
4. **Click "Add to Investigation"**: Explain how entities are extracted and correlated into network intelligence.
5. **Open Fraud Networks (`/networks`)**: Select **Cluster RK-027** to reveal 43 linked incidents, 17 phones, and 8 UPI IDs.
6. **Open Threat Map (`/map`)**: Highlight Kolkata zone (+37% growth) and AI recommendations.
7. **Switch to Citizen Mode (`/citizen`)**: Demonstrate the citizen-facing scam checker.
