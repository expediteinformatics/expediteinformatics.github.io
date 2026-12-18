/**
 * Expedite Informatics - Comprehensive Enterprise Engineering Tools Suite
 * Interactive Engines:
 * 1. Enterprise Architecture & SLA Risk Diagnostic (All 16 Services & 11 Industries)
 * 2. FinOps Autonomous Cost Savings Calculator (Dual Currency INR / USD)
 * 3. Workload Migration & Cutover Roadmap Estimator
 * 4. Web Performance & Core Web Vitals Planner
 */

(function () {
  'use strict';

  const CAT = (typeof window !== 'undefined' && window.EXPEDITE_CATALOG) ? window.EXPEDITE_CATALOG : {};
  const SITE = CAT.site || {};
  const CURRENCY_RATES = SITE.currency_rates || {
    INR: { symbol: '₹', locale: 'en-IN', usd_mult: 84.0, spend_min: 100000, spend_max: 10000000, spend_step: 50000, spend_default: 1000000 },
    USD: { symbol: '$', locale: 'en-US', usd_mult: 1.0, spend_min: 1200, spend_max: 120000, spend_step: 1000, spend_default: 12000 },
    EUR: { symbol: '€', locale: 'en-IE', usd_mult: 0.92, spend_min: 1100, spend_max: 110000, spend_step: 1000, spend_default: 11000 },
    GBP: { symbol: '£', locale: 'en-GB', usd_mult: 0.79, spend_min: 1000, spend_max: 95000, spend_step: 1000, spend_default: 9500 }
  };

  // Zero-Dependency, Zero-GPS Automatic Location Currency Detection (INR / EUR / GBP / USD)
  function detectDefaultCurrency() {
    try {
      const attr = document.documentElement.getAttribute('data-geo-currency');
      if (attr && CURRENCY_RATES[attr]) return attr;
      if (window.EXPEDITE_GEO && CURRENCY_RATES[window.EXPEDITE_GEO.currency]) {
        return window.EXPEDITE_GEO.currency;
      }
      const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').toLowerCase();
      if (tz.includes('calcutta') || tz.includes('kolkata') || tz === 'ist') {
        return 'INR';
      }
      if (tz === 'europe/london') return 'GBP';
      if (tz.startsWith('europe/')) return 'EUR';
      return 'USD';
    } catch (e) {
      return 'USD';
    }
  }

  function convertByCurrency(inrAmt, usdAmt, curr) {
    const c = curr || currentCurrency;
    if (c === 'INR') return Number(inrAmt) || 0;
    const rate = CURRENCY_RATES[c] || CURRENCY_RATES.USD;
    const usd = Number(usdAmt) || 0;
    if (c === 'USD') return usd;
    return Math.round((usd * (rate.usd_mult || 1.0)) / 10) * 10;
  }

  let currentCurrency = detectDefaultCurrency();
  const SITE_CONTACT = SITE.contact || {};
  const SITE_HQ = SITE.hq_address || {};
  const SITE_PHONE = SITE_CONTACT.phone_display || '+91 72761 22228';
  const SITE_EMAIL = SITE_CONTACT.email || 'contact@expediteinformatics.com';
  const SITE_WA_URL = SITE_CONTACT.whatsapp_url || 'https://wa.me/917276122228';
  const SITE_LEGAL_NAME = SITE.legal_name || 'Expedite Informatics Private Limited';
  const SITE_SHORT_BRAND = SITE.short_brand || 'EXPEDITE INFORMATICS';
  const SITE_HQ_SHORT = SITE_HQ.short || '301, First Floor, Shinde Arcade, NDA Road, Shivane, Pune - 411023, MH, India';

  const INDUSTRIES = {
    finance: 'BFSI & Financial Tech',
    healthcare: 'Healthcare & MedTech',
    retail: 'E-Commerce & Retail',
    manufacturing: 'Industrial Manufacturing',
    education: 'EdTech & Education',
    logistics: 'Global Freight & Logistics',
    energy: 'Energy & Smart Utilities',
    telecom: 'Telecommunications',
    government: 'Government & Public Sector',
    insurance: 'Insurance & InsurTech',
    startups: 'Venture-Backed Startups',
    saas: 'Enterprise SaaS Fabrics',
    media: 'Digital Media & Streaming'
  };
  if (Array.isArray(CAT.industries)) {
    CAT.industries.forEach(ind => {
      if (ind.slug && ind.label) INDUSTRIES[ind.slug] = ind.label;
    });
  }

  const ANXIETIES = {
    'cloud-waste': {
      lacuna: 'Static Compute Over-Provisioning & Idle Compute Bleed: Workloads are allocated fixed On-Demand capacity with CPU thresholds that lag sudden surges, causing 30–45% of infrastructure spend to dissipate on idle memory.',
      rootCause: 'Root Cause: Absence of real-time event-queue bin-packing and multi-architecture Graviton4/Spot instance weighting.',
      serviceTitle: 'Cloud & Platform Engineering | Autonomous FinOps Mesh',
      serviceSpec: 'SPEC: ARCH-CLOUD-V5',
      serviceSlug: 'cloud',
      serviceDesc: 'Migrate from manual Auto-Scaling Groups to Kubernetes Karpenter dynamic node consolidation with Crossplane codified infrastructure.',
      baseRisk: 78,
      inactionTitle: '+35% Compounding Cloud Budget Inflation',
      inactionDesc: 'Uncontrolled idle compute and egress creep will compound into significant preventable waste over the next 12 months with high vulnerability during sudden peak surges.',
      remedyTitle: '25–45% Modeled Compute Reduction & High Availability',
      remedyDesc: 'Automated Karpenter node bin-packing provisions spot/graviton compute just-in-time, cutting compute waste with < 15-minute P1 SRE escalation coverage.',
      p1Title: 'Phase 1: Triage & Quick Wins (Days 1–30)',
      p1Desc: 'Run full inventory audit, revoke orphan storage volumes, and configure Karpenter baseline controllers.',
      p2Title: 'Phase 2: Decoupling & Transition (Days 31–60)',
      p2Desc: 'Deploy Spot/Graviton node pools, establish Transit Gateway route filters, and codify infrastructure via Crossplane.',
      p3Title: 'Phase 3: Autonomous Governance (Days 61–90+)',
      p3Desc: 'Activate self-healing GitOps pipelines, continuous FinOps cost alerts, and automated multi-region DR cutover testing.',
      costINR: { p1: 180000, p2: 450000, p3: 270000, savings: 2880000 },
      costUSD: { p1: 2200, p2: 5500, p3: 3300, savings: 36000 },
      roi: '320% Net Annual ROI',
      payback: '< 75 Days Net ROI'
    },
    'cyber-compliance': {
      lacuna: 'Long-Lived Static Secrets & Unencrypted East-West Pod Traffic: Pods and microservices communicate across shared network segments using static API keys stored in environment variables, lacking zero-trust cryptographic verification.',
      rootCause: 'Root Cause: Perimeter-only firewall model with absence of SPIFFE/SPIRE cryptographic workload attestation and lack of automated 6-hour CERT-In incident playbooks.',
      serviceTitle: 'Cybersecurity & Zero-Trust | Cryptographic Workload Identity',
      serviceSpec: 'SPEC: NIST-800-207-V2',
      serviceSlug: 'security',
      serviceDesc: 'Deploy SPIFFE/SPIRE cryptographic workload identity with HashiCorp Vault dynamic 15-minute secrets and automated SOAR threat isolation.',
      baseRisk: 88,
      inactionTitle: 'Critical Exposure to Regulatory Fines & Ransomware Blast',
      inactionDesc: 'Static credentials in environment variables expose lateral movement risk and regulatory penalties under CERT-In and DPDP mandates up to ₹50L / $100k.',
      remedyTitle: '< 5 Min Automated SOAR Isolation & Workload Attestation',
      remedyDesc: 'SPIRE short-lived SVIDs eliminate static secrets while HashiCorp Vault dynamic 15-minute leases prevent unauthorized lateral traversal.',
      p1Title: 'Phase 1: Zero-Day Audit & Secret Scrubbing (Days 1–30)',
      p1Desc: 'Inventory all hardcoded credentials, deploy HashiCorp Vault, and configure automated SOAR quarantine hooks.',
      p2Title: 'Phase 2: Cryptographic Mesh Rollout (Days 31–60)',
      p2Desc: 'Deploy SPIRE workload attestors, enforce STRICT Envoy mTLS, and codify OPA compliance guardrails.',
      p3Title: 'Phase 3: Continuous Automated Compliance (Days 61–90+)',
      p3Desc: 'Activate continuous evidence export to S3 immutable vault and execute automated red-team breach simulations.',
      costINR: { p1: 220000, p2: 550000, p3: 280000, savings: 5000000 },
      costUSD: { p1: 2800, p2: 7000, p3: 3500, savings: 65000 },
      roi: '475% Risk Mitigation ROI',
      payback: 'Immediate Regulatory Shelter'
    },
    'data-silos': {
      lacuna: 'Fragmented Lakehouse Silos & High-Latency Batch Pipeline Lag: Nightly batch ETL scripts take hours to compile, leaving analytical dashboards 6–12 hours behind production transactional reality.',
      rootCause: 'Root Cause: Legacy night-time ETL batch jobs operating over unpruned data files without real-time CDC synchronization.',
      serviceTitle: 'Strategic Data Engineering | Kappa Streaming & Iceberg Fabric',
      serviceSpec: 'SPEC: DATA-KAPPA-ICEBERG',
      serviceSlug: 'data-engineering',
      serviceDesc: 'Stream real-time transactional mutations via Debezium CDC into Apache Iceberg ACID tables with Apache Flink aggregation.',
      baseRisk: 72,
      inactionTitle: '6–12 Hour Stale Analytics & Lost Real-Time Decisioning',
      inactionDesc: 'Batch jobs fail under sudden event surges, stranding executive decision-making and degrading client SLA.',
      remedyTitle: 'Sub-Second Ingestion & < 420ms P95 Query Latency',
      remedyDesc: 'Debezium CDC streaming into Apache Iceberg ACID tables with Apache Flink real-time aggregations.',
      p1Title: 'Phase 1: Silo Audit & Schema Registry (Days 1–30)',
      p1Desc: 'Audit batch pipeline bottlenecks, establish Kafka event hubs, and deploy schema registries.',
      p2Title: 'Phase 2: Kappa Streaming Migration (Days 31–60)',
      p2Desc: 'Implement Debezium CDC connectors and stream live data into partition-pruned Apache Iceberg tables.',
      p3Title: 'Phase 3: Real-Time BI & ML Feature Mesh (Days 61–90+)',
      p3Desc: 'Integrate ClickHouse analytics layer and establish automated data quality assertion gates.',
      costINR: { p1: 190000, p2: 480000, p3: 250000, savings: 3200000 },
      costUSD: { p1: 2400, p2: 6000, p3: 3200, savings: 40000 },
      roi: '340% Analytics Efficiency ROI',
      payback: '< 80 Days Net ROI'
    },
    'ai-governance': {
      lacuna: 'Unchecked LLM Hallucinations, Corporate PII Leaks & Token Cost Creep: Employees and apps query public LLM endpoints directly without Prompt Firewalls, exposing sensitive corporate data while API bills explode.',
      rootCause: 'Root Cause: Ad-hoc client API calls to public LLMs without private vector embeddings, Prompt Firewall guardrails, or structured JSON schema validation.',
      serviceTitle: 'Enterprise AI & Agentic Systems | Deterministic Governance',
      serviceSpec: 'SPEC: AI-LANGGRAPH-V3',
      serviceSlug: 'ai-agents',
      serviceDesc: 'Build deterministic LangGraph ReAct agent loops bound by Prompt Firewall PII scrubbing and private Milvus hybrid vector retrieval.',
      baseRisk: 80,
      inactionTitle: 'IP Leak Liability & Compounding $10k+/mo Token Inflation',
      inactionDesc: 'Uncontrolled prompt token consumption and potential exposure of proprietary customer data via public model prompts.',
      remedyTitle: 'High Tier-1 Triage Automation with PII Redaction',
      remedyDesc: 'LangGraph ReAct agent loops bound by deterministic JSON schemas, Prompt Firewall scrubbing, and private Milvus hybrid vector retrieval (<85ms latency).',
      p1Title: 'Phase 1: PII Firewall & Security Gate (Days 1–30)',
      p1Desc: 'Deploy reverse-proxy prompt firewall with zero-retention PII redaction and rate-limiting token quotas.',
      p2Title: 'Phase 2: Private Vector & ReAct Agent Core (Days 31–60)',
      p2Desc: 'Build private Milvus vector index on corporate knowledge and construct LangGraph deterministic workflows.',
      p3Title: 'Phase 3: Continuous Evaluation & Guardrails (Days 61–90+)',
      p3Desc: 'Activate RAG evaluation harness, hallucination detection gates, and Human-In-The-Loop approval hooks.',
      costINR: { p1: 240000, p2: 580000, p3: 280000, savings: 3800000 },
      costUSD: { p1: 3000, p2: 7200, p3: 3500, savings: 48000 },
      roi: '345% Agentic Productivity ROI',
      payback: '< 60 Days Net ROI'
    },
    'qa-regressions': {
      lacuna: 'Brittle End-to-End Regression Tests & Production Deployment Bugs: Flaky automated test suites delay weekly releases, while unverified edge-cases escape into production causing customer friction.',
      rootCause: 'Root Cause: Manual testing bottlenecks and flaky monolithic UI suites delaying CI/CD builds and leaking critical defects into production.',
      serviceTitle: 'Full-Stack Quality Engineering | Shift-Left Contract Testing',
      serviceSpec: 'SPEC: QA-SHIFT-LEFT',
      serviceSlug: 'quality-engineering',
      serviceDesc: 'Implement parallelized Playwright browser grids with Pact API contract testing running inside automated PR commit hooks.',
      baseRisk: 74,
      inactionTitle: '25% Release Rollback Rate & Crippled Delivery Cadence',
      inactionDesc: 'Engineers spend 40% of sprint time firefighting staging regressions and manual test verification.',
      remedyTitle: 'Automated CI/CD Release Gates & 4x Faster Test Runs',
      remedyDesc: 'Parallelized containerized Playwright browser grids and Pact API contract testing running inside pull request pipelines.',
      p1Title: 'Phase 1: Test Flakiness Triage (Days 1–30)',
      p1Desc: 'Identify flaky test bottlenecks, isolate non-deterministic tests, and implement API contract mock frameworks.',
      p2Title: 'Phase 2: Playwright Parallelized Grid (Days 31–60)',
      p2Desc: 'Deploy containerized Playwright parallel grid across ephemeral GitHub Actions/GitLab runners.',
      p3Title: 'Phase 3: Automated Quality Release Gates (Days 61–90+)',
      p3Desc: 'Enforce strict merge criteria with automated performance regression assertions.',
      costINR: { p1: 160000, p2: 380000, p3: 200000, savings: 2600000 },
      costUSD: { p1: 2000, p2: 4800, p3: 2500, savings: 32000 },
      roi: '350% Velocity ROI',
      payback: '< 65 Days Net ROI'
    },
    'sre-outages': {
      lacuna: 'SRE Alert Fatigue, Uncorrelated Telemetry & Cascading Failures: Scattered monitoring dashboards trigger dozens of false alerts daily, obscuring true root-cause signals during major incidents.',
      rootCause: 'Root Cause: Scattered CloudWatch/Datadog dashboards with missing distributed trace context and manual on-call triage procedures.',
      serviceTitle: 'High-Scale DevOps & SRE | Autonomous GitOps Fabric',
      serviceSpec: 'SPEC: SRE-DORA-ELITE',
      serviceSlug: 'devops-sre',
      serviceDesc: 'Establish OpenTelemetry unified distributed tracing with ArgoCD canary blue/green deployments and autonomous pod healing.',
      baseRisk: 84,
      inactionTitle: '4+ Hour Outage MTTR & Violated Enterprise SLAs',
      inactionDesc: 'Repeated outage incidents risk contractual financial SLA penalty payouts and customer churn.',
      remedyTitle: 'Up to 99.99% Target Uptime & < 15-Min P1 Recovery',
      remedyDesc: 'Unified OpenTelemetry tracing, ArgoCD automated canary rollouts, and self-healing pod operators.',
      p1Title: 'Phase 1: Alert De-duplication & Golden Signals (Days 1–30)',
      p1Desc: 'Prune 80% of noise alerts, establish Google SRE 4 Golden Signals, and configure pager escalation.',
      p2Title: 'Phase 2: OpenTelemetry Tracing & GitOps (Days 31–60)',
      p2Desc: 'Instrument microservices with OTel distributed traces and establish ArgoCD blue/green deployments.',
      p3Title: 'Phase 3: Chaos Engineering Drills (Days 61–90+)',
      p3Desc: 'Execute automated chaos experiments (pod kills, latency injection) to prove autonomous recovery.',
      costINR: { p1: 200000, p2: 500000, p3: 250000, savings: 4200000 },
      costUSD: { p1: 2500, p2: 6200, p3: 3100, savings: 52000 },
      roi: '440% SLA Preservation ROI',
      payback: '< 45 Days Net ROI'
    },
    'monolith-lockin': {
      lacuna: 'Tightly-Coupled Monolithic Codebase & Stagnant Feature Releases: Legacy monolithic codebases require massive all-or-nothing releases where single line changes risk breaking payment or auth services.',
      rootCause: 'Root Cause: Shared relational database schemas and complex circular dependencies preventing independent domain releases.',
      serviceTitle: 'Modern App Architecture | Strangler Fig Decoupling',
      serviceSpec: 'SPEC: APP-STRANGLER',
      serviceSlug: 'legacy-modernization',
      serviceDesc: 'Incrementally extract business domains into modern Go/Java 21 microservices via Envoy API Gateway shadow routing.',
      baseRisk: 82,
      inactionTitle: 'Monthly Releases Bogged Down by Fear of Regressions',
      inactionDesc: 'High engineering attrition and ballooning technical debt as feature release lead times stretch past 6 weeks.',
      remedyTitle: 'Daily Deployment Velocity & Independent Microservice Scaling',
      remedyDesc: 'Incremental domain extraction using Envoy Gateway shadow traffic interception and decoupled Go/Java 21 services.',
      p1Title: 'Phase 1: Domain Boundary Mapping (Days 1–30)',
      p1Desc: 'Map DDD bounded contexts, isolate shared database tables, and deploy Envoy edge interceptor.',
      p2Title: 'Phase 2: High-Value Service Extraction (Days 31–60)',
      p2Desc: 'Decouple primary business domain into containerized microservice with shadow traffic verification.',
      p3Title: 'Phase 3: Legacy Monolith Retirement (Days 61–90+)',
      p3Desc: 'Shift live production traffic to modern microservice mesh via canary cutover and decommission legacy app tiers.',
      costINR: { p1: 250000, p2: 650000, p3: 300000, savings: 4800000 },
      costUSD: { p1: 3200, p2: 8200, p3: 3800, savings: 60000 },
      roi: '400% Engineering Velocity ROI',
      payback: '< 70 Days Net ROI'
    },
    'edge-disconnect': {
      lacuna: 'Field Device Disconnects & Exploding Cellular Bandwidth Bills: Remote edge sensors transmit raw uncompressed telemetry over 4G/5G, resulting in frequent connection drops and astronomical data bills.',
      rootCause: 'Root Cause: Transmitting raw, uncompressed sensor streams to central cloud over expensive 4G/5G cellular links without local edge intelligence.',
      serviceTitle: 'IoT & Edge Computing | Lightweight K3s & Sparkplug B',
      serviceSpec: 'SPEC: IOT-SPARKPLUG-B',
      serviceSlug: 'edge-iot',
      serviceDesc: 'Deploy lightweight K3s edge gateways with MQTT Sparkplug B brokers to run local anomaly detection with -80% bandwidth reduction.',
      baseRisk: 76,
      inactionTitle: 'Loss of Field Telemetry & Unchecked Telemetry Egress',
      inactionDesc: 'Intermittent remote network dropouts cause critical telemetry gaps and machine breakdown blindness.',
      remedyTitle: '-80% WAN Bandwidth Consumption & Sub-10ms Local Decisioning',
      remedyDesc: 'K3s micro-clusters with MQTT Sparkplug B edge brokers running local anomaly detection even in complete offline mode.',
      p1Title: 'Phase 1: Edge Protocol Standardization (Days 1–30)',
      p1Desc: 'Deploy Sparkplug B edge payload encoder and establish local circular SQLite/DuckDB buffer.',
      p2Title: 'Phase 2: K3s Edge Gateway Orchestration (Days 31–60)',
      p2Desc: 'Roll out containerized edge runtime with automated fleet OTA firmware update controls.',
      p3Title: 'Phase 3: Edge ML Anomaly Models (Days 61–90+)',
      p3Desc: 'Deploy lightweight ONNX vibration/temperature anomaly models running directly on edge hardware.',
      costINR: { p1: 210000, p2: 520000, p3: 260000, savings: 3600000 },
      costUSD: { p1: 2600, p2: 6500, p3: 3200, savings: 45000 },
      roi: '360% Edge Efficiency ROI',
      payback: '< 60 Days Net ROI'
    },
    'fintech-clearing': {
      lacuna: 'Payment Settlement Latency & Private Key Compromise Exposure: Batch reconciliation processes cause multi-hour clearing delays and open transaction counterparty risks.',
      rootCause: 'Root Cause: Reliance on legacy single-server cryptographic key stores and unstandardized ISO clearing gateways.',
      serviceTitle: 'Blockchain Ledger & FinTech | Institutional MPC Custody',
      serviceSpec: 'SPEC: FINTECH-DLT-2026',
      serviceSlug: 'specialized-apps',
      serviceDesc: 'Implement ISO 20022 clearing gateways with Hyperledger Besu enterprise consortium consensus and Multi-Party Computation (MPC) key custody.',
      baseRisk: 86,
      inactionTitle: 'Clearing Failures, Counterparty Penalties & Key Leak Threat',
      inactionDesc: 'High latency reconciliation across multi-currency corridors and catastrophic exposure if private keys are compromised.',
      remedyTitle: 'Sub-2s Settlement Finality & Threshold Custody via MPC',
      remedyDesc: 'Hyperledger Besu consortium finality with ISO 20022 message validation and Multi-Party Computation (MPC) signing.',
      p1Title: 'Phase 1: Cryptographic Vault & ISO 20022 Ingest (Days 1–30)',
      p1Desc: 'Deploy MPC threshold key signing scheme and integrate SWIFT/ISO 20022 message parsers.',
      p2Title: 'Phase 2: Consortium Consensus Core (Days 31–60)',
      p2Desc: 'Deploy Hyperledger Besu enterprise node mesh with automated reconciliation contracts.',
      p3Title: 'Phase 3: Continuous Audit & Hardware Attestation (Days 61–90+)',
      p3Desc: 'Integrate HSM hardware attestation and automated real-time AML transaction screening.',
      costINR: { p1: 260000, p2: 680000, p3: 320000, savings: 5200000 },
      costUSD: { p1: 3300, p2: 8500, p3: 4000, savings: 65000 },
      roi: '410% Security & Settlement ROI',
      payback: 'Immediate Financial Asset Safety'
    },
    'disaster-downtime': {
      lacuna: 'Single-Region Dependency & Untested Disaster Recovery: Workloads rely on a single primary cloud region with unverified manual recovery playbooks.',
      rootCause: 'Root Cause: Static DNS routing and manual database failover runbooks that have never undergone automated active-active chaos cutovers.',
      serviceTitle: 'Disaster Recovery & DR | Multi-Region Active-Active Mesh',
      serviceSpec: 'SPEC: DR-MULTI-REGION',
      serviceSlug: 'cloud',
      serviceDesc: 'Deploy Route 53 ARC Routing Control with multi-region database WAL replication for RPO < 5s (cross-region) and automated RTO < 45s.',
      baseRisk: 85,
      inactionTitle: 'Catastrophic 8+ Hour Regional Outage Risk',
      inactionDesc: 'A single cloud provider data center outage will bring down all customer services with potential catastrophic data loss.',
      remedyTitle: 'RTO < 45s Target, RPO < 5s Cross-Region',
      remedyDesc: 'Route 53 Application Recovery Controller (ARC) with multi-region database WAL replication and automated health checks.',
      p1Title: 'Phase 1: RPO/RTO Gap Audit & Standby Setup (Days 1–30)',
      p1Desc: 'Audit cross-region database replication latency and deploy hydrated secondary VPC.',
      p2Title: 'Phase 2: Route 53 ARC Routing Controls (Days 31–60)',
      p2Desc: 'Configure automated health-checked Anycast DNS routing and cross-region replication.',
      p3Title: 'Phase 3: Chaos Cutover Drill (Days 61–90+)',
      p3Desc: 'Execute controlled regional failover drill verifying recovery targets before go-live.',
      costINR: { p1: 220000, p2: 560000, p3: 280000, savings: 4600000 },
      costUSD: { p1: 2800, p2: 7000, p3: 3500, savings: 58000 },
      roi: '430% Resiliency ROI',
      payback: '< 60 Days Net ROI'
    },
    'digital-invisibility': {
      lacuna: 'Organic Discovery Decay & Poor Core Web Vitals (LCP > 3.5s): Traditional web pages fail Core Web Vitals while mobile speed and rendering latency lag.',
      rootCause: 'Root Cause: Client-rendered heavy single page applications without semantic Schema.org JSON-LD structured data and edge caching.',
      serviceTitle: 'Growth Engineering & Web Performance Architecture',
      serviceSpec: 'SPEC: WEB-PERF-OBSIDIAN',
      serviceSlug: 'growth-engineering',
      serviceDesc: 'Execute sub-1s Core Web Vitals optimization and inject comprehensive Schema.org JSON-LD knowledge graphs for structured search indexing.',
      baseRisk: 70,
      inactionTitle: 'Loss of 40–60% Organic B2B Influx to Mobile Speed Deficits',
      inactionDesc: 'High bounce rates and slow initial load times degrade search rankings and customer conversion.',
      remedyTitle: '+65% to +140% Organic Influx Lift & 2.8x Conversion Rate',
      remedyDesc: 'Sub-1s Core Web Vitals, Speakable and TechArticle JSON-LD entity graphs, and interactive procurement bridges.',
      p1Title: 'Phase 1: Core Web Vitals & Speed Optimization (Days 1–30)',
      p1Desc: 'Eliminate render-blocking resources, inline critical CSS, and achieve sub-1s LCP score.',
      p2Title: 'Phase 2: Semantic Schema Graph & Structured Indexing (Days 31–60)',
      p2Desc: 'Inject complete Schema.org knowledge graphs to qualify for structured search snippets.',
      p3Title: 'Phase 3: High-Converting Procurement Funnels (Days 61–90+)',
      p3Desc: 'Deploy instant mutual NDA generators, interactive SRE calculators, and WhatsApp CTAs.',
      costINR: { p1: 140000, p2: 340000, p3: 180000, savings: 3000000 },
      costUSD: { p1: 1800, p2: 4200, p3: 2200, savings: 38000 },
      roi: '450% Inbound Growth ROI',
      payback: '< 45 Days Net ROI'
    },
    'platform-friction': {
      lacuna: 'Multi-Day Developer Setup & Configuration Drift Across Teams: Software engineers spend days waiting for staging databases and cloud permissions to be manually approved.',
      rootCause: 'Root Cause: Manual ticketing for database and cluster access without self-service Internal Developer Platform (IDP) golden paths.',
      serviceTitle: 'Platform Engineering & IDP | Backstage Self-Service Fabric',
      serviceSpec: 'SPEC: IDP-BACKSTAGE',
      serviceSlug: 'platform-engineering',
      serviceDesc: 'Build a Backstage developer portal with Crossplane infrastructure controllers for <8-minute self-service ephemeral environments.',
      baseRisk: 75,
      inactionTitle: '2–3 Weeks Stalled Onboarding per Engineer',
      inactionDesc: 'Developers waste 25% of productive sprint time waiting on infrastructure provisioning and fixing env discrepancies.',
      remedyTitle: '< 8-Minute Ephemeral Environment Provisioning',
      remedyDesc: 'Spotify Backstage developer service catalog with Crossplane Kubernetes controllers and Kyverno security guardrails.',
      p1Title: 'Phase 1: Golden Path Catalog Scaffolding (Days 1–30)',
      p1Desc: 'Build standardized Backstage software templates for Go, Java, and Python microservices.',
      p2Title: 'Phase 2: Crossplane Self-Service Controller (Days 31–60)',
      p2Desc: 'Enable automated GitOps provisioning of staging databases and ephemeral test clusters.',
      p3Title: 'Phase 3: Policy-as-Code Admission Mesh (Days 61–90+)',
      p3Desc: 'Deploy Kyverno security policies to automatically enforce cost and security guardrails.',
      costINR: { p1: 190000, p2: 460000, p3: 240000, savings: 3400000 },
      costUSD: { p1: 2400, p2: 5800, p3: 3000, savings: 42000 },
      roi: '380% Developer Productivity ROI',
      payback: '< 65 Days Net ROI'
    }
  };

  // Domain Risk & Compliance Multipliers
  const INDUSTRY_FACTORS = {
    finance: { riskMod: 6, costMod: 1.25, compliance: 'RBI / SEBI / PCI-DSS Hardening' },
    healthcare: { riskMod: 8, costMod: 1.30, compliance: 'HIPAA / DPDP EHR Encryption' },
    energy: { riskMod: 5, costMod: 1.20, compliance: 'NERC-CIP & SCADA Grid Isolation' },
    telecom: { riskMod: 4, costMod: 1.15, compliance: 'Carrier-Grade Up to 99.999% HA Target' },
    manufacturing: { riskMod: 3, costMod: 1.10, compliance: 'ISA-95 OT Air-Gapped Zero-Trust' },
    logistics: { riskMod: 2, costMod: 1.05, compliance: 'Global Anycast Telemetry Mesh' },
    saas: { riskMod: 1, costMod: 1.05, compliance: 'Multi-Tenant Isolation & Continuous Delivery' },
    government: { riskMod: 7, costMod: 1.25, compliance: 'NIST SP 800-53 & Sovereign Cloud Residency' },
    insurance: { riskMod: 5, costMod: 1.20, compliance: 'DPDP / ISO 27001 / Regulatory Claims Auditability' },
    retail: { riskMod: 0, costMod: 1.00, compliance: 'PCI-DSS & Peak Flash-Sale Karpenter Scaling' },
    media: { riskMod: 0, costMod: 1.00, compliance: 'Edge Anycast CDN & Transcoding Pipelining' },
    education: { riskMod: -2, costMod: 0.90, compliance: 'High-Concurrency LMS Cost Optimization' },
    startups: { riskMod: -4, costMod: 0.85, compliance: 'Lean Agile Velocity & Cloud Runway Expansion' }
  };

  const INFRA_FACTORS = {
    onprem: { riskMod: 8, costMod: 1.25, label: 'Bare Metal / Co-Lo Virtualization' },
    monolith: { riskMod: 5, costMod: 1.10, label: 'Monolith Cloud VM Decoupling' },
    hybrid: { riskMod: 2, costMod: 1.00, label: 'Hybrid Container Orchestration' },
    multicloud: { riskMod: -2, costMod: 1.15, label: 'Distributed Multi-Cloud Mesh' }
  };

  const SCALE_FACTORS = {
    startup: { riskMod: -4, costMod: 0.65, payback: '< 45 Days Net ROI', label: 'Growth Stage' },
    midmarket: { riskMod: 0, costMod: 1.00, payback: '< 65 Days Net ROI', label: 'Mid-Market' },
    enterprise: { riskMod: 6, costMod: 1.80, payback: '< 75 Days Net ROI', label: 'Large Enterprise' },
    global: { riskMod: 10, costMod: 3.20, payback: '< 90 Days Net ROI', label: 'Global Tier-1' }
  };

  function formatCurrency(amount, curr) {
    const c = curr || currentCurrency;
    const rate = CURRENCY_RATES[c] || CURRENCY_RATES.USD;
    const sym = rate.symbol || '$';
    const loc = rate.locale || 'en-US';
    return sym + Math.round(amount).toLocaleString(loc);
  }

  // Granular Architectural Remediation Features for all 12 Business Anxieties
  const DIAG_ANXIETY_FEATURES = {
    'cloud-waste': [
      { key: 'diag-karpenter', title: 'Karpenter Dynamic Node Bin-Packing', desc: 'Consolidates underutilized EC2 nodes into right-sized Spot/Graviton4 instances (-28% spend)', inr: 85000, usd: 1100, riskReduction: 4, accent: '--accent-purple' },
      { key: 'diag-spot-arbitrage', title: 'Spot Instance Pod Interruption Toleration', desc: 'Automated graceful pre-drain and spot fleet diversification with zero downtime', inr: 75000, usd: 950, riskReduction: 3, accent: '--accent-cyan' },
      { key: 'diag-graviton-migration', title: 'Graviton4 / ARM64 Workload Re-Architecture', desc: 'Re-compiles container runtimes onto ARM64 for +25% cost-performance ratio', inr: 90000, usd: 1150, riskReduction: 3, accent: '--accent-emerald' },
      { key: 'diag-ebs-purge', title: 'Orphan EBS & Snapshot Automated Purge Lifecycle', desc: 'Identifies unattached io2/gp3 volumes and expires stale snapshot chains', inr: 45000, usd: 600, riskReduction: 2, accent: '--accent-gold' },
      { key: 'diag-nat-bypass', title: 'Cross-AZ Transit & NAT Gateway Bypass Peering', desc: 'Direct VPC Endpoint peering eliminates costly inter-AZ and NAT transfer fees', inr: 60000, usd: 750, riskReduction: 2, accent: '--accent-purple' },
      { key: 'diag-ephemeral-sleep', title: 'Non-Production Scheduled Ephemeral Cluster Sleep', desc: 'Automatically hibernates dev/staging environments during non-office hours', inr: 50000, usd: 650, riskReduction: 2, accent: '--accent-cyan' }
    ],
    'cyber-compliance': [
      { key: 'diag-spire-workload', title: 'SPIFFE/SPIRE Cryptographic Workload Attestation', desc: 'Short-lived X.509 SVID attestation eliminating static cloud API keys', inr: 110000, usd: 1400, riskReduction: 5, accent: '--accent-purple' },
      { key: 'diag-vault-leases', title: 'HashiCorp Vault Dynamic 15-Minute Database Leases', desc: 'Ephemeral credential leases automatically revoked upon pod termination', inr: 85000, usd: 1100, riskReduction: 4, accent: '--accent-cyan' },
      { key: 'diag-soar-containment', title: 'Automated SOAR Under-5-Minute IP Quarantine', desc: 'Automated threat playbooks executing rapid pod isolation & credential revocation', inr: 95000, usd: 1200, riskReduction: 4, accent: '--accent-crimson' },
      { key: 'diag-tetragon-ebpf', title: 'Tetragon eBPF Kernel Namespace & Syscall Auditing', desc: 'In-kernel syscall auditing, namespace isolation & zero-day exploit prevention', inr: 100000, usd: 1250, riskReduction: 4, accent: '--accent-gold' },
      { key: 'diag-certin-worm', title: 'CERT-In 6-Hour Automated Audit Trail to Immutable S3 WORM', desc: 'Write-once read-many compliance log archive compliant with statutory reporting', inr: 80000, usd: 1000, riskReduction: 3, accent: '--accent-emerald' },
      { key: 'diag-fido2-gateway', title: 'FIDO2 / WebAuthn Zero-Trust Gateway for Production Access', desc: 'Phishing-resistant hardware MFA protecting bastions and admin panels', inr: 75000, usd: 950, riskReduction: 3, accent: '--accent-purple' }
    ],
    'data-silos': [
      { key: 'diag-debezium-cdc', title: 'Debezium Real-Time CDC Streaming from Primary OLTP', desc: 'Continuous zero-lock transactional mutation extraction into Kafka/Redpanda', inr: 95000, usd: 1200, riskReduction: 4, accent: '--accent-purple' },
      { key: 'diag-iceberg-lakehouse', title: 'Apache Iceberg ACID Lakehouse over Object Storage', desc: 'ACID transactions, schema evolution, and partition pruning on S3/GCS parquet', inr: 120000, usd: 1500, riskReduction: 4, accent: '--accent-cyan' },
      { key: 'diag-flink-aggregation', title: 'Apache Flink Sub-Second Stateful Stream Aggregations', desc: 'Sliding-window event-driven streaming pipelines with stateful checkpoints', inr: 115000, usd: 1450, riskReduction: 3, accent: '--accent-emerald' },
      { key: 'diag-clickhouse-olap', title: 'ClickHouse Real-Time Sub-420ms Analytical Query Layer', desc: 'Columnar OLAP database serving real-time operational analytics at petabyte scale', inr: 105000, usd: 1300, riskReduction: 3, accent: '--accent-gold' },
      { key: 'diag-great-expectations', title: 'Great Expectations Data Quality Contracts in CI', desc: 'Automated schema validation asserting nullness, uniqueness, and value distributions', inr: 75000, usd: 950, riskReduction: 3, accent: '--accent-purple' },
      { key: 'diag-openlineage-mesh', title: 'OpenLineage & Marquez Column-Level Provenance Mesh', desc: 'End-to-end dataset lineage and pipeline dependency graph tracking', inr: 70000, usd: 900, riskReduction: 2, accent: '--accent-cyan' }
    ],
    'ai-governance': [
      { key: 'diag-prompt-firewall', title: 'In-Line Prompt Injection Firewall & Zero-Retention PII Redactor', desc: 'Reverse-proxy filter stripping SSN, Aadhaar, API keys, and injection attempts', inr: 95000, usd: 1200, riskReduction: 4, accent: '--accent-crimson' },
      { key: 'diag-milvus-hybrid', title: 'Private Self-Hosted Milvus Dense-Sparse Vector Retrieval', desc: 'Sub-50ms hybrid vector search with BM25 reranking over private VPC knowledge', inr: 125000, usd: 1600, riskReduction: 4, accent: '--accent-purple' },
      { key: 'diag-langgraph-react', title: 'Deterministic LangGraph ReAct Loops with JSON Schema', desc: 'Stateful multi-agent execution with strict Pydantic output validation', inr: 115000, usd: 1450, riskReduction: 4, accent: '--accent-cyan' },
      { key: 'diag-semantic-cache', title: 'Redis Vector Semantic Embedding Cache (-45% Token Cost)', desc: 'Caches identical and semantically similar queries before hitting LLM APIs', inr: 80000, usd: 1000, riskReduction: 3, accent: '--accent-emerald' },
      { key: 'diag-ragas-eval', title: 'Ragas & TruLens Continuous Groundedness Evaluation Suite', desc: 'Automated CI regression harness scoring faithfulness, answer relevance, and context recall', inr: 75000, usd: 950, riskReduction: 3, accent: '--accent-gold' },
      { key: 'diag-airgap-vllm', title: 'Air-Gapped Sovereign vLLM Inference Server Deployment', desc: 'Self-hosted open models running on private GPU nodes without external egress', inr: 130000, usd: 1650, riskReduction: 4, accent: '--accent-purple' }
    ],
    'qa-regressions': [
      { key: 'diag-playwright-grid', title: 'Containerized Playwright Parallel Grid on Ephemeral Runners', desc: 'Scales 40+ concurrent browser threads reducing 4-hour suites to < 8 minutes', inr: 85000, usd: 1100, riskReduction: 4, accent: '--accent-purple' },
      { key: 'diag-pact-contracts', title: 'Pact Consumer-Driven API Contract Assertions', desc: 'Prevents breaking changes between frontend and backend squads via automated contract verification', inr: 75000, usd: 950, riskReduction: 4, accent: '--accent-cyan' },
      { key: 'diag-visual-diff', title: 'Automated Pixel-Perfect Visual Regression & DOM Diffs', desc: 'Catches unexpected layout shifts and visual rendering bugs on PR commits', inr: 70000, usd: 900, riskReduction: 3, accent: '--accent-emerald' },
      { key: 'diag-mock-service', title: 'Dynamic Microservice WireMock Stubs with Chaos Invalidation', desc: 'Simulates third-party API outages and latency spikes during integration tests', inr: 65000, usd: 850, riskReduction: 3, accent: '--accent-gold' },
      { key: 'diag-pr-preview', title: 'Automated Ephemeral PR Preview Environments with Seed Data', desc: 'Spins up isolated preview namespaces for product manager and QA exploratory testing', inr: 80000, usd: 1000, riskReduction: 3, accent: '--accent-purple' },
      { key: 'diag-dora-gate', title: 'DORA Metric Lead-Time Regression Blocking in CI', desc: 'Blocks deployments that breach change failure rate or build duration thresholds', inr: 60000, usd: 750, riskReduction: 2, accent: '--accent-cyan' }
    ],
    'sre-outages': [
      { key: 'diag-argocd-canary', title: 'ArgoCD GitOps Canary Rollouts with Automated Rollback', desc: 'Progressive traffic shifting with automated rollback on error rate spikes', inr: 90000, usd: 1150, riskReduction: 4, accent: '--accent-purple' },
      { key: 'diag-otel-ebpf', title: 'OpenTelemetry eBPF Unified Distributed Tracing & LGTM Stack', desc: 'Zero-overhead kernel metric extraction and distributed context propagation', inr: 95000, usd: 1200, riskReduction: 4, accent: '--accent-cyan' },
      { key: 'diag-golden-signals', title: 'Google SRE 4 Golden Signals Alert Filtering (-80% Noise)', desc: 'Eliminates alert fatigue by filtering strictly on latency, traffic, errors, and saturation', inr: 75000, usd: 950, riskReduction: 3, accent: '--accent-emerald' },
      { key: 'diag-chaos-mesh', title: 'Chaos Mesh Automated AZ Latency & Pod Termination Drills', desc: 'Validates multi-AZ failover and circuit breaking under synthetic packet loss', inr: 85000, usd: 1100, riskReduction: 4, accent: '--accent-gold' },
      { key: 'diag-selfheal-operator', title: 'Autonomous Kubernetes Operator for Deadlock Remediation', desc: 'Automatically detects and drains unresponsive pods and memory leaks without human intervention', inr: 80000, usd: 1000, riskReduction: 3, accent: '--accent-purple' },
      { key: 'diag-pagerduty-sow', title: 'Escalate PagerDuty Mesh with Runbook-Triggered Auto-Fixes', desc: 'Direct SRE paging with pre-compiled diagnostic snapshots and mitigation actions', inr: 70000, usd: 900, riskReduction: 3, accent: '--accent-cyan' }
    ],
    'monolith-lockin': [
      { key: 'diag-envoy-strangler', title: 'Envoy Gateway Dynamic Canary Traffic Interception', desc: 'Progressively peels off monolithic routes and shifts traffic to microservices', inr: 110000, usd: 1400, riskReduction: 4, accent: '--accent-purple' },
      { key: 'diag-outbox-cdc', title: 'Transactional Outbox Pattern with Debezium Dual-Write', desc: 'Preserves ordered replication without table locks between legacy relational tables and event streams', inr: 105000, usd: 1350, riskReduction: 4, accent: '--accent-cyan' },
      { key: 'diag-ddd-bounded', title: 'Domain-Driven Bounded Context Database Schema Extraction', desc: 'Decouples circular foreign key dependencies into isolated service databases', inr: 120000, usd: 1500, riskReduction: 4, accent: '--accent-emerald' },
      { key: 'diag-flyway-zerolock', title: 'Flyway Zero-Lock Database Migration & Versioning Mesh', desc: 'Executes non-blocking additive schema alterations without table locks', inr: 70000, usd: 900, riskReduction: 3, accent: '--accent-gold' },
      { key: 'diag-pact-decouple', title: 'Independent Pact Contract Enforcing Microservice APIs', desc: 'Decouples release cycles so squads deploy independently without coordinated deployments', inr: 75000, usd: 950, riskReduction: 3, accent: '--accent-purple' },
      { key: 'diag-async-profiler', title: 'Continuous JVM/Go Async Profiler & Heap Hotspot Elimination', desc: 'Identifies blocking threads and memory leaks inside monolithic processes', inr: 70000, usd: 900, riskReduction: 2, accent: '--accent-cyan' }
    ],
    'edge-disconnect': [
      { key: 'diag-sparkplug-mqtt', title: 'Eclipse Sparkplug B Lightweight State-Aware MQTT Mesh', desc: 'Stateful MQTT payload specification minimizing header overhead across cellular links', inr: 95000, usd: 1200, riskReduction: 4, accent: '--accent-purple' },
      { key: 'diag-k3s-edge', title: 'Lightweight K3s Micro-Clusters with Local SQLite Buffer', desc: 'Runs local edge container workloads with automatic queue buffering during WAN drops', inr: 110000, usd: 1400, riskReduction: 4, accent: '--accent-cyan' },
      { key: 'diag-edge-onnx', title: 'Edge-Native ONNX Anomaly Inference Models (<10ms Decisioning)', desc: 'Executes vibration and thermal anomaly inference locally on edge hardware', inr: 115000, usd: 1450, riskReduction: 4, accent: '--accent-emerald' },
      { key: 'diag-cellular-compress', title: 'Payload Delta Compression (-80% Cellular WAN Bandwidth)', desc: 'Only transmits differential changes and compressed telemetry batches', inr: 75000, usd: 950, riskReduction: 3, accent: '--accent-gold' },
      { key: 'diag-ota-fota', title: 'Secure A/B Partition OTA Firmware Updates with Rollback', desc: 'Cryptographically signed over-the-air firmware updates with dual-partition fallback', inr: 90000, usd: 1150, riskReduction: 3, accent: '--accent-purple' },
      { key: 'diag-tpm-attestation', title: 'TPM 2.0 Hardware Cryptographic Device Identity Verification', desc: 'Hardware root-of-trust authenticating physical edge devices against cloud brokers', inr: 85000, usd: 1100, riskReduction: 3, accent: '--accent-cyan' }
    ],
    'fintech-clearing': [
      { key: 'diag-mpc-custody', title: 'Multi-Party Computation (MPC) Threshold Private Key Custody', desc: 'Eliminates single point of private key compromise with threshold signature schemes', inr: 135000, usd: 1700, riskReduction: 5, accent: '--accent-purple' },
      { key: 'diag-besu-consortium', title: 'Hyperledger Besu Enterprise Consortium Distributed Ledger', desc: 'Private permissioned blockchain delivering sub-2-second immutable transaction finality', inr: 140000, usd: 1750, riskReduction: 4, accent: '--accent-cyan' },
      { key: 'diag-iso20022-parser', title: 'ISO 20022 Financial Messaging Syntax Validation Engine', desc: 'Validates pacs.008, pain.001, and camt.053 message structures against SWIFT standards', inr: 95000, usd: 1200, riskReduction: 4, accent: '--accent-emerald' },
      { key: 'diag-sub2s-finality', title: 'Sub-2-Second Instant Payment Settlement & Reversal Gates', desc: 'Automated ledger reconciliation with instant liquidity assertion and dispute locking', inr: 110000, usd: 1400, riskReduction: 4, accent: '--accent-gold' },
      { key: 'diag-hsm-signing', title: 'FIPS 140-3 Level 3 Hardware Security Module (HSM) Signing', desc: 'Dedicated cryptographic hardware modules enforcing transaction signing quotas', inr: 125000, usd: 1600, riskReduction: 4, accent: '--accent-purple' },
      { key: 'diag-aml-streaming', title: 'Real-Time Kafka Streaming AML Transaction Pattern Detection', desc: 'Real-time graph processing flagging smurfing, velocity spikes, and sanctioned entities', inr: 105000, usd: 1300, riskReduction: 3, accent: '--accent-cyan' }
    ],
    'disaster-downtime': [
      { key: 'diag-arc-routing', title: 'AWS Route 53 Application Recovery Controller (ARC) Routing Controls', desc: 'Automated health-checked Anycast DNS routing switching regional traffic in seconds', inr: 110000, usd: 1400, riskReduction: 4, accent: '--accent-purple' },
      { key: 'diag-active-active-db', title: 'Dual-Region Aurora Global Database Replication (RPO < 5s, RTO < 45s)', desc: 'High-frequency physical storage replication minimizing data loss during regional failover', inr: 135000, usd: 1700, riskReduction: 5, accent: '--accent-cyan' },
      { key: 'diag-prewarmed-vpc', title: 'Pre-Warmed Secondary Region VPC with Crossplane IaC Sync', desc: 'Continuous GitOps synchronization maintaining 100% configuration parity across regions', inr: 95000, usd: 1200, riskReduction: 4, accent: '--accent-emerald' },
      { key: 'diag-dns-failover', title: 'Anycast Health-Checked Dynamic DNS Failover Latency Gates', desc: 'Continuous synthetic ping monitors routing users away from degraded cloud availability zones', inr: 75000, usd: 950, riskReduction: 3, accent: '--accent-gold' },
      { key: 'diag-chaos-unannounced', title: 'Automated Quarterly Unannounced Regional Failover Chaos Drills', desc: 'Scheduled live traffic failover drills to prove recovery without customer notification', inr: 105000, usd: 1300, riskReduction: 4, accent: '--accent-purple' },
      { key: 'diag-immutable-worm', title: 'Isolated Multi-Region Immutable S3 WORM Backup Vault', desc: 'Air-gapped backup copies protected against malicious insider deletion or ransomware', inr: 90000, usd: 1150, riskReduction: 3, accent: '--accent-cyan' }
    ],
    'digital-invisibility': [
      { key: 'diag-schema-graph', title: 'Comprehensive Schema.org JSON-LD Knowledge Graph', desc: 'Injects TechArticle, FAQPage, Service, and Organization linked entity graphs', inr: 90000, usd: 1150, riskReduction: 4, accent: '--accent-purple' },
      { key: 'diag-cwv-sub1s', title: 'Sub-1s Mobile LCP Zero-FOUC Web Performance Pipelining', desc: 'Eliminates render-blocking CSS, optimizes assets, inlines critical styles for instant TTFB', inr: 110000, usd: 1400, riskReduction: 4, accent: '--accent-cyan' },
      { key: 'diag-aeo-citations', title: 'Structured Knowledge Graph & Semantic Search Engineering', desc: 'Formats technical content into speakable, highly structured Q&A entity nodes and JSON-LD', inr: 105000, usd: 1300, riskReduction: 4, accent: '--accent-emerald' },
      { key: 'diag-cf-edge-ssr', title: 'Cloudflare Workers Anycast Edge SSR & Stale-While-Revalidate', desc: 'Sub-80ms global TTFB worldwide with edge-rendered dynamic templates', inr: 95000, usd: 1200, riskReduction: 3, accent: '--accent-gold' },
      { key: 'diag-eeat-attribution', title: 'E-E-A-T Verified Author Profiles & Case Study Schemas', desc: 'Verified engineer authorship credentials, corporate registration & case study graphs', inr: 75000, usd: 950, riskReduction: 3, accent: '--accent-purple' },
      { key: 'diag-b2b-funnels', title: 'Interactive Client-Side Calculators & Instant Mutual NDA Bridges', desc: 'Embeds client-side procurement tools capturing high-intent engineering decision-makers', inr: 85000, usd: 1100, riskReduction: 3, accent: '--accent-cyan' }
    ],
    'platform-friction': [
      { key: 'diag-backstage-idp', title: 'Backstage Internal Developer Portal with Standardized Golden Paths', desc: 'Service catalog with push-button scaffolding for microservices, APIs, and pipelines', inr: 115000, usd: 1450, riskReduction: 4, accent: '--accent-purple' },
      { key: 'diag-crossplane-env', title: 'Crossplane GitOps Self-Service Ephemeral Staging Environments', desc: 'Enables developers to provision managed databases and VPCs via Kubernetes manifests', inr: 110000, usd: 1400, riskReduction: 4, accent: '--accent-cyan' },
      { key: 'diag-kyverno-guard', title: 'Kyverno Kubernetes Policy-as-Code Admission Enforcement', desc: 'Automatically asserts CPU limits, image registries, and network security policies', inr: 80000, usd: 1000, riskReduction: 3, accent: '--accent-emerald' },
      { key: 'diag-sub8m-onboard', title: '<8-Minute Zero-Touch Local & Cloud Dev Onboarding Blueprints', desc: 'Automated devcontainer and cloud workstation configs eliminating multi-day setup lag', inr: 85000, usd: 1100, riskReduction: 3, accent: '--accent-gold' },
      { key: 'diag-telepresence', title: 'Telepresence Fast Local-to-Remote Kubernetes Interceptor', desc: 'Allows developers to debug local code directly inside remote staging clusters', inr: 75000, usd: 950, riskReduction: 3, accent: '--accent-purple' },
      { key: 'diag-vault-creds', title: 'Dynamic Self-Service Ephemeral DB & Cloud IAM Credential Leases', desc: 'Developers request short-lived 2-hour database credentials without manual tickets', inr: 80000, usd: 1000, riskReduction: 3, accent: '--accent-cyan' }
    ]
  };

  // Dynamic Renderer for Diagnostic Section 5: Granular Remediation Capabilities
  function renderDiagFeatures(anxietyKey) {
    const gridEl = document.getElementById('diag-features-grid');
    const tagEl = document.getElementById('diag-features-domain-tag');
    if (!gridEl) return;

    const key = anxietyKey || (document.getElementById('diag-anxiety') ? document.getElementById('diag-anxiety').value : 'cloud-waste') || 'cloud-waste';
    const anxietyData = ANXIETIES[key] || ANXIETIES['cloud-waste'];
    const indSelect = document.getElementById('diag-industry');
    const indLabel = indSelect ? (INDUSTRIES[indSelect.value] || 'Enterprise Domain') : 'Enterprise Domain';

    if (tagEl && anxietyData) {
      const shortTitle = anxietyData.lacuna.split(':')[0];
      tagEl.innerText = `Tailored to ${shortTitle} · ${indLabel} (6 Safeguards Available)`;
    }

    const features = DIAG_ANXIETY_FEATURES[key] || DIAG_ANXIETY_FEATURES['cloud-waste'] || [];
    gridEl.innerHTML = features.map(feat => {
      return `
        <label class="calc-lever-item">
          <input type="checkbox" id="${feat.key}" class="diag-feature-cb calc-checkbox" data-key="${feat.key}" data-inr="${feat.inr}" data-usd="${feat.usd}" data-risk="${feat.riskReduction}" checked>
          <div>
            <strong class="text-purple">${feat.title}</strong>
            <div class="calc-lever-desc">${feat.desc} &bull; -${feat.riskReduction} Risk Pts</div>
          </div>
        </label>
      `;
    }).join('');

    const cbs = gridEl.querySelectorAll('.diag-feature-cb') || [];
    cbs.forEach(cb => {
      cb.addEventListener('change', updateDiagnostic);
    });
  }

  // 1. Update Diagnostic Assessment & Lacuna Inspector
  function updateDiagnostic() {
    const indSelect = document.getElementById('diag-industry');
    const scaleSelect = document.getElementById('diag-scale');
    const anxietySelect = document.getElementById('diag-anxiety');
    const infraSelect = document.getElementById('diag-infra');

    if (!anxietySelect) return;

    const indKey = indSelect ? indSelect.value : 'finance';
    const scaleKey = scaleSelect ? scaleSelect.value : 'midmarket';
    const anxietyKey = anxietySelect.value || 'cloud-waste';
    const infraKey = infraSelect ? infraSelect.value : 'monolith';

    const data = ANXIETIES[anxietyKey] || ANXIETIES['cloud-waste'];
    const indLabel = INDUSTRIES[indKey] || 'Enterprise';
    const indMod = INDUSTRY_FACTORS[indKey] || { riskMod: 0, costMod: 1.0, compliance: 'Enterprise Hardening' };
    const scaleMod = SCALE_FACTORS[scaleKey] || { riskMod: 0, costMod: 1.0, payback: '< 65 Days Net ROI' };
    const infraMod = INFRA_FACTORS[infraKey] || { riskMod: 0, costMod: 1.0, label: 'Standard Infrastructure' };

    // Calculate granular remediation features impact
    let featCostINR = 0;
    let featCostUSD = 0;
    let totalRiskReduction = 0;
    const selectedDiagFeats = [];

    document.querySelectorAll('.diag-feature-cb:checked').forEach(cb => {
      featCostINR += parseFloat(cb.getAttribute('data-inr') || 0);
      featCostUSD += parseFloat(cb.getAttribute('data-usd') || 0);
      totalRiskReduction += parseFloat(cb.getAttribute('data-risk') || 0);
      const parentLabel = cb.closest('label');
      const strong = parentLabel ? parentLabel.querySelector('strong') : null;
      if (strong) selectedDiagFeats.push(strong.innerText.trim());
    });

    // Calculate total risk factoring in verified safeguards
    const rawRisk = data.baseRisk + scaleMod.riskMod + indMod.riskMod + infraMod.riskMod;
    const totalRisk = Math.min(98, Math.max(25, rawRisk - totalRiskReduction));

    // Update DOM Elements
    const riskBadge = document.getElementById('diag-risk-badge');
    if (riskBadge) {
      let riskLevel = 'Elevated Risk';
      let badgeClass = 'pill-badge-gold';
      if (totalRisk >= 80) {
        riskLevel = 'Critical Risk';
        badgeClass = 'pill-badge-crimson';
      } else if (totalRisk <= 55) {
        riskLevel = 'Remediated / Low Risk';
        badgeClass = 'pill-badge-emerald';
      } else if (totalRisk <= 70) {
        riskLevel = 'Moderate Risk';
        badgeClass = 'pill-badge-cyan';
      }
      riskBadge.className = 'pill-badge ' + badgeClass;
      riskBadge.innerText = `${riskLevel}: ${totalRisk}/100 Exposure`;
    }

    const indBadge = document.getElementById('diag-industry-badge');
    if (indBadge) indBadge.innerText = `Domain: ${indLabel} | ${indMod.compliance}`;

    const paybackVal = document.getElementById('diag-payback-val');
    if (paybackVal) paybackVal.innerText = scaleMod.payback;

    const lacunaText = document.getElementById('diag-lacuna-text');
    if (lacunaText) lacunaText.innerHTML = `<strong>${data.lacuna.split(':')[0]}:</strong> ${data.lacuna.split(':')[1] || data.lacuna}`;

    const rootCause = document.getElementById('diag-root-cause');
    if (rootCause) rootCause.innerText = data.rootCause;

    const serviceTitle = document.getElementById('diag-service-title');
    if (serviceTitle) serviceTitle.innerText = data.serviceTitle;

    const serviceSpec = document.getElementById('diag-service-spec');
    if (serviceSpec) serviceSpec.innerText = data.serviceSpec;

    const serviceDesc = document.getElementById('diag-service-desc');
    if (serviceDesc) serviceDesc.innerText = data.serviceDesc;

    const serviceLink = document.getElementById('diag-service-link');
    if (serviceLink) {
      const isSubDir = window.location.pathname.includes('/services/') || window.location.pathname.includes('/industries/') || window.location.pathname.includes('/reports/') || window.location.pathname.includes('/tools/');
      const linkPrefix = isSubDir ? '../services/' : './services/';
      serviceLink.href = `${linkPrefix}${data.serviceSlug}.html`;
    }

    const predInaction = document.getElementById('diag-pred-inaction');
    if (predInaction) predInaction.innerText = data.inactionTitle;

    const predInactionDesc = document.getElementById('diag-pred-inaction-desc');
    if (predInactionDesc) predInactionDesc.innerText = data.inactionDesc;

    const predRemedy = document.getElementById('diag-pred-remedy');
    if (predRemedy) predRemedy.innerText = data.remedyTitle;

    const predRemedyDesc = document.getElementById('diag-pred-remedy-desc');
    if (predRemedyDesc) predRemedyDesc.innerText = data.remedyDesc;

    const s1Title = document.getElementById('diag-step1-title');
    if (s1Title) s1Title.innerText = data.p1Title;
    const s1Desc = document.getElementById('diag-step1-desc');
    if (s1Desc) s1Desc.innerText = data.p1Desc;

    const s2Title = document.getElementById('diag-step2-title');
    if (s2Title) s2Title.innerText = data.p2Title;
    const s2Desc = document.getElementById('diag-step2-desc');
    if (s2Desc) s2Desc.innerText = data.p2Desc;

    const s3Title = document.getElementById('diag-step3-title');
    if (s3Title) s3Title.innerText = data.p3Title;
    const s3Desc = document.getElementById('diag-step3-desc');
    if (s3Desc) s3Desc.innerText = data.p3Desc;

    // Costs calculations factoring in scale, industry compliance, and infrastructure baseline
    const combinedMultiplier = scaleMod.costMod * indMod.costMod * infraMod.costMod;
    const p1Base = convertByCurrency(data.costINR.p1, data.costUSD.p1, currentCurrency);
    const p2Base = convertByCurrency(data.costINR.p2, data.costUSD.p2, currentCurrency);
    const p3Base = convertByCurrency(data.costINR.p3, data.costUSD.p3, currentCurrency);
    const savBase = convertByCurrency(data.costINR.savings, data.costUSD.savings, currentCurrency);
    const featCost = convertByCurrency(featCostINR, featCostUSD, currentCurrency);
    const c1 = Math.round(p1Base * combinedMultiplier + (featCost * 0.25));
    const c2 = Math.round(p2Base * combinedMultiplier + (featCost * 0.50));
    const c3 = Math.round(p3Base * combinedMultiplier + (featCost * 0.25));
    const totalCost = c1 + c2 + c3;
    const savingsMultiplier = scaleMod.costMod * indMod.costMod * (infraKey === 'onprem' ? 1.15 : 1.0);
    const annualSavings = Math.round(savBase * savingsMultiplier + (featCost * 2.5));
    const roiPercent = Math.max(180, Math.round((annualSavings / totalCost) * 100));

    const p1El = document.getElementById('cost-p1');
    if (p1El) p1El.innerText = formatCurrency(c1, currentCurrency);
    const p2El = document.getElementById('cost-p2');
    if (p2El) p2El.innerText = formatCurrency(c2, currentCurrency);
    const p3El = document.getElementById('cost-p3');
    if (p3El) p3El.innerText = formatCurrency(c3, currentCurrency);
    const totalEl = document.getElementById('cost-total');
    if (totalEl) totalEl.innerText = formatCurrency(totalCost, currentCurrency);

    const savingsEl = document.getElementById('cost-savings-est');
    if (savingsEl) savingsEl.innerText = formatCurrency(annualSavings, currentCurrency);

    const roiBadge = document.getElementById('diag-roi-badge');
    if (roiBadge) roiBadge.innerText = `${roiPercent}% Net Annual ROI`;

    // WhatsApp CTA Update
    const waBtn = document.getElementById('diag-whatsapp-btn');
    if (waBtn) {
      const waMsg = encodeURIComponent(
        `Hi Expedite Informatics Architecture Team,\n\n` +
        `Our diagnostic evaluation in ${indLabel} indicates an Architecture Risk Score of ${totalRisk}/100 regarding: ${data.lacuna.split(':')[0]}.\n\n` +
        `Operating Scale: ${scaleMod.label} | Infra Baseline: ${infraMod.label}\n` +
        `Identified Lacuna: ${data.rootCause}\n` +
        `Selected Safeguards: ${selectedDiagFeats.join(', ') || 'Standard Baseline'}\n` +
        `Prescribed Solution: ${data.serviceTitle}\n` +
        `Estimated Remediation Investment: ${formatCurrency(totalCost, currentCurrency)} (Projected Net Annual ROI: ${roiPercent}%)\n\n` +
        `We would like to schedule a confidential SRE architecture briefing with a Principal Architect.`
      );
      waBtn.href = `https://wa.me/917276122228?text=${waMsg}`;
    }

    // Render Dynamic SVG Architecture Radar
    renderDiagnosticRadar(totalRisk, indKey, anxietyKey, infraKey);
  }

  // Dynamic 5-Axis Architecture Risk Radar
  function renderDiagnosticRadar(totalRisk, indKey, anxietyKey, infraKey) {
    const container = document.getElementById('diag-svg-radar-container');
    if (!container) return;

    let dCost = anxietyKey === 'cloud-waste' ? 32 : 74;
    let dSec = anxietyKey === 'cyber-compliance' ? 26 : (['finance', 'healthcare', 'energy'].includes(indKey) ? 68 : 82);
    let dVel = (anxietyKey === 'qa-regressions' || anxietyKey === 'monolith-lockin' || anxietyKey === 'platform-friction') ? 30 : 78;
    let dSla = (anxietyKey === 'sre-outages' || anxietyKey === 'disaster-downtime') ? 28 : 84;
    let dData = (anxietyKey === 'data-silos' || anxietyKey === 'edge-disconnect' || anxietyKey === 'fintech-clearing') ? 32 : 80;

    if (infraKey === 'onprem') { dCost -= 8; dSla -= 6; }
    else if (infraKey === 'monolith') { dVel -= 10; }
    else if (infraKey === 'multicloud') { dSla += 8; dCost -= 4; }

    const dims = [
      { name: 'Cost Eff.', val: Math.max(20, Math.min(95, dCost)) },
      { name: 'Zero-Trust', val: Math.max(20, Math.min(95, dSec)) },
      { name: 'Velocity', val: Math.max(20, Math.min(95, dVel)) },
      { name: 'SLA Uptime', val: Math.max(20, Math.min(95, dSla)) },
      { name: 'Data Sync', val: Math.max(20, Math.min(95, dData)) }
    ];

    const cx = 210, cy = 105, r = 55;
    const totalAxes = dims.length;
    const points = [];
    const webPolygons = [0.33, 0.66, 1.0].map(scale => {
      const ringPts = [];
      for (let i = 0; i < totalAxes; i++) {
        const angle = (Math.PI * 2 / totalAxes) * i - Math.PI / 2;
        const px = cx + Math.cos(angle) * r * scale;
        const py = cy + Math.sin(angle) * r * scale;
        ringPts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
      }
      return ringPts.join(' ');
    });

    const axisLines = [];
    const labelTexts = [];
    for (let i = 0; i < totalAxes; i++) {
      const angle = (Math.PI * 2 / totalAxes) * i - Math.PI / 2;
      const xMax = cx + Math.cos(angle) * r;
      const yMax = cy + Math.sin(angle) * r;
      axisLines.push(`<line x1="${cx}" y1="${cy}" x2="${xMax.toFixed(1)}" y2="${yMax.toFixed(1)}" stroke="var(--border-grid)" stroke-width="1" stroke-dasharray="2,2" />`);

      const valFrac = dims[i].val / 100;
      const pValX = cx + Math.cos(angle) * r * valFrac;
      const pValY = cy + Math.sin(angle) * r * valFrac;
      points.push(`${pValX.toFixed(1)},${pValY.toFixed(1)}`);

      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const xLbl = cx + cosA * (r + 14);
      const yLbl = cy + sinA * (r + 10);

      let anchor = 'middle';
      if (cosA > 0.25) anchor = 'start';
      else if (cosA < -0.25) anchor = 'end';

      labelTexts.push(`<text x="${xLbl.toFixed(1)}" y="${yLbl.toFixed(1)}" text-anchor="${anchor}" font-size="9.5" fill="var(--text-muted)" font-family="var(--font-mono)">${dims[i].name} (${dims[i].val}%)</text>`);
    }

    container.innerHTML = `
      <div class="calc-diagram-header">
        <span class="text-xs uppercase font-mono text-muted font-bold">Architecture Posture Radar</span>
        <span class="text-xs font-mono text-purple">Dynamic NIST SP 800-207 Vectors</span>
      </div>
      <svg viewBox="0 0 420 210" style="width:100%; max-width:440px; height:auto; display:block; margin:0 auto; overflow:visible;">
        ${webPolygons.map(pts => `<polygon points="${pts}" fill="none" stroke="var(--border-grid)" stroke-width="0.8" />`).join('')}
        ${axisLines.join('')}
        <polygon points="${points.join(' ')}" fill="rgba(109, 40, 217, 0.2)" stroke="var(--accent-purple)" stroke-width="2" style="transition:all 0.4s ease;" />
        ${points.map(pt => `<circle cx="${pt.split(',')[0]}" cy="${pt.split(',')[1]}" r="3.5" fill="var(--accent-cyan)" stroke="var(--bg-canvas)" stroke-width="1.5" />`).join('')}
        ${labelTexts.join('')}
      </svg>
    `;
  }

  // FinOps Providers & Workloads Metadata
  const FINOPS_PROVIDERS = {
    aws: 'Amazon Web Services (AWS)',
    gcp: 'Google Cloud Platform (GCP)',
    azure: 'Microsoft Azure Cloud',
    multi: 'Multi-Cloud & Hybrid Sovereign Mesh'
  };

  const FINOPS_WORKLOADS = {
    k8s: 'Kubernetes Multi-Cluster (EKS / GKE / AKS)',
    serverless: 'Serverless & Event-Driven Microservices',
    monolith: 'Monolith VMs & Stateful Enterprise Databases',
    data: 'Big Data, Spark Pipelines & Real-time Lakehouses'
  };

  // Granular FinOps Optimization Levers Matrix (Tailored strictly by Provider & Workload)
  const FINOPS_LEVERS_MATRIX = {
    'aws-k8s': [
      { key: 'finops-karpenter', name: 'Karpenter Dynamic Node Bin-Packing', desc: 'Consolidates fragmented EC2 pods into right-sized Spot/Graviton4 instances (-14%)', rate: 0.140, defaultChecked: true, accent: '--accent-purple' },
      { key: 'finops-spot', name: 'Spot Instance Pod Arbitrage & Graceful Pre-Drain', desc: 'Diversifies stateless worker pods across Spot pools with automated 120s pre-drain (-11%)', rate: 0.110, defaultChecked: true, accent: '--accent-cyan' },
      { key: 'finops-graviton', name: 'Graviton4 ARM64 Compute Instance Re-Platforming', desc: 'Re-compiles container runtimes onto AWS Graviton4 for +25% price-perf ratio (-9%)', rate: 0.090, defaultChecked: false, accent: '--accent-emerald' },
      { key: 'finops-egress', name: 'VPC NAT Gateway Egress Private Endpoint Routing', desc: 'Direct S3, DynamoDB and SSM VPC Endpoints bypass expensive NAT data transfer fees (-4%)', rate: 0.040, defaultChecked: true, accent: '--accent-gold' },
      { key: 'finops-storage', name: 'gp2 to gp3/io2 EBS Volume Compaction', desc: 'Converts legacy gp2 volumes to gp3 with baseline 3000 IOPS and decoupled storage (-3%)', rate: 0.030, defaultChecked: true, accent: '--accent-purple' },
      { key: 'finops-ephemeral', name: 'S3 Intelligent-Tiering & Lifecycle Archival', desc: 'Automated transition of container logs and media artifacts to Glacier Instant Retrieval (-3%)', rate: 0.030, defaultChecked: false, accent: '--accent-cyan' }
    ],
    'aws-serverless': [
      { key: 'finops-lambda-power', name: 'AWS Lambda Memory Power Tuning & Arm64', desc: 'Profiles CPU/RAM execution curves to find optimal cost/latency sweet spot (-12%)', rate: 0.120, defaultChecked: true, accent: '--accent-purple' },
      { key: 'finops-dynamo-provisioned', name: 'DynamoDB On-Demand to Auto-Scaled Provisioned', desc: 'Eliminates On-Demand 5x read/write cost penalty with reserved baseline auto-scaling (-10%)', rate: 0.100, defaultChecked: true, accent: '--accent-cyan' },
      { key: 'finops-cloudwatch-prune', name: 'CloudWatch Log Ingestion Filter & Retention Pruning', desc: 'Caps log retention to 14 days and filters verbose debug logging at runtime (-6%)', rate: 0.060, defaultChecked: true, accent: '--accent-emerald' },
      { key: 'finops-apigw-http', name: 'API Gateway HTTP APIs & Response Cache Compaction', desc: 'Migrates costly REST APIs to HTTP APIs (-70% cost) with CloudFront edge caching (-5%)', rate: 0.050, defaultChecked: false, accent: '--accent-gold' },
      { key: 'finops-sfn-express', name: 'Step Functions Express Workflow Consolidation', desc: 'Converts standard workflows to Express workflows for high-volume event choreography (-4%)', rate: 0.040, defaultChecked: false, accent: '--accent-purple' },
      { key: 'finops-s3-multipart', name: 'S3 Glacier Flexible Lifecycle & Incomplete Upload Purge', desc: 'Expires orphaned multi-part uploads and moves raw webhook events to Glacier (-3%)', rate: 0.030, defaultChecked: true, accent: '--accent-cyan' }
    ],
    'aws-monolith': [
      { key: 'finops-savings-plans', name: 'Compute Savings Plans & 3-Year RI Arbitrage', desc: 'Applies flexible 1-year and 3-year commitments to steady-state EC2 instances (-16%)', rate: 0.160, defaultChecked: true, accent: '--accent-purple' },
      { key: 'finops-ec2-rightsize', name: 'Over-Provisioned EC2 Right-Sizing & AMD Migration', desc: 'Downsizes idle vCPU/RAM allocations based on 90-day CloudWatch P95 metrics (-11%)', rate: 0.110, defaultChecked: true, accent: '--accent-cyan' },
      { key: 'finops-ebs-orphan', name: 'Unattached EBS Volume & Obsolete AMI Snapshot Purge', desc: 'Identifies and deletes orphaned block storage, unattached volumes, and aged AMIs (-5%)', rate: 0.050, defaultChecked: true, accent: '--accent-emerald' },
      { key: 'finops-vpc-bypass', name: 'VPC Peering & NAT Gateway Bypass for Monolith DBs', desc: 'Direct route table peering eliminates NAT gateway data processing surcharges (-4%)', rate: 0.040, defaultChecked: false, accent: '--accent-gold' },
      { key: 'finops-aurora-serverless', name: 'RDS Aurora Serverless v2 Auto-Scaling for Staging/Dev', desc: 'Scales database ACUs down to 0.5 during off-peak hours and idle periods (-5%)', rate: 0.050, defaultChecked: true, accent: '--accent-purple' },
      { key: 'finops-vm-sleep', name: 'Ephemeral Dev/Staging Autonomous Nightly Sleep', desc: 'Automated Lambda schedulers stop non-production instances on nights and weekends (-3%)', rate: 0.030, defaultChecked: false, accent: '--accent-cyan' }
    ],
    'aws-data': [
      { key: 'finops-emr-spot', name: 'EMR on EKS / Spark Dynamic Allocation with Spot Nodes', desc: 'Runs batch Spark executors on diversified Spot instances with graceful decommissioning (-15%)', rate: 0.150, defaultChecked: true, accent: '--accent-purple' },
      { key: 'finops-iceberg-compact', name: 'Apache Iceberg / Parquet Columnar Compaction', desc: 'Optimizes small file sprawl with automated maintenance rewrites, reducing S3 GET queries (-9%)', rate: 0.090, defaultChecked: true, accent: '--accent-cyan' },
      { key: 'finops-athena-prune', name: 'Amazon Athena Partition Pruning & Query Scan Limits', desc: 'Enforces partition projection and byte-scanned query limits to prevent runaway costs (-6%)', rate: 0.060, defaultChecked: true, accent: '--accent-emerald' },
      { key: 'finops-redshift-pause', name: 'Redshift Serverless Automatic Pause & Concurrency Scaling', desc: 'Suspends idle data warehouse clusters and caps workgroup base RPU consumption (-5%)', rate: 0.050, defaultChecked: false, accent: '--accent-gold' },
      { key: 'finops-msk-tiered', name: 'Amazon MSK (Kafka) Tiered Storage Offload', desc: 'Offloads cold Kafka message topics to S3 tiered storage (-60% Kafka broker EBS disk) (-4%)', rate: 0.040, defaultChecked: false, accent: '--accent-purple' },
      { key: 'finops-opensearch-warm', name: 'OpenSearch UltraWarm & Cold Storage Tiering', desc: 'Moves aged log indices from hot NVMe nodes to cost-efficient UltraWarm S3 storage (-3%)', rate: 0.030, defaultChecked: true, accent: '--accent-cyan' }
    ],
    'gcp-k8s': [
      { key: 'finops-gke-autopilot', name: 'GKE Autopilot Dynamic Node Consolidation', desc: 'Automates pod bin-packing and eliminates payment for unallocated cluster capacity (-14%)', rate: 0.140, defaultChecked: true, accent: '--accent-purple' },
      { key: 'finops-gcp-spot', name: 'GCP Spot VMs with Preemptible Pod Tolerations', desc: 'Schedules stateless batch pods on Spot VMs with automated eviction handling (-11%)', rate: 0.110, defaultChecked: true, accent: '--accent-cyan' },
      { key: 'finops-tau-arm', name: 'Tau T2A / C3A ARM Compute Engine Instance Adoption', desc: 'Leverages Google-optimized ARM compute for high-throughput container services (-9%)', rate: 0.090, defaultChecked: false, accent: '--accent-emerald' },
      { key: 'finops-gcp-nat', name: 'Cloud NAT & Inter-Region Internal Egress Optimization', desc: 'Routes cross-zone pod traffic via internal Google Cloud backbone routing (-4%)', rate: 0.040, defaultChecked: true, accent: '--accent-gold' },
      { key: 'finops-pd-balance', name: 'Persistent Disk Extreme to Balanced SSD Migration', desc: 'Right-sizes PD storage classes based on measured IOPS thresholds (-3%)', rate: 0.030, defaultChecked: true, accent: '--accent-purple' },
      { key: 'finops-gcs-autoclass', name: 'Cloud Storage Autoclass Nearline & Coldline Tiering', desc: 'Dynamically shifts unaccessed bucket objects to colder storage tiers automatically (-3%)', rate: 0.030, defaultChecked: false, accent: '--accent-cyan' }
    ],
    'gcp-serverless': [
      { key: 'finops-cloudrun-cpu', name: 'Cloud Run CPU Allocation & Min-Instance Optimization', desc: 'Configures CPU only allocated during request processing and rightsizes min-instances (-13%)', rate: 0.130, defaultChecked: true, accent: '--accent-purple' },
      { key: 'finops-gcf-concurrency', name: 'Cloud Functions v2 Concurrency Tuning & Gen2', desc: 'Enables multi-request concurrency per container instance, cutting cold-start idle (-9%)', rate: 0.090, defaultChecked: true, accent: '--accent-cyan' },
      { key: 'finops-firestore-idx', name: 'Firestore / Datastore Read-Write Index Pruning', desc: 'Deletes redundant composite indexes to reduce document write amplification costs (-7%)', rate: 0.070, defaultChecked: true, accent: '--accent-emerald' },
      { key: 'finops-logging-exclude', name: 'Cloud Logging Exclusion Filters & Retention Caps', desc: 'Excludes high-volume INFO logs from ingestion and limits log bucket retention (-5%)', rate: 0.050, defaultChecked: false, accent: '--accent-gold' },
      { key: 'finops-api-cdn', name: 'Cloud Endpoints & API Gateway Response Compression', desc: 'Activates GZIP/Brotli compression and Cloud CDN edge caching for API responses (-4%)', rate: 0.040, defaultChecked: false, accent: '--accent-purple' },
      { key: 'finops-gcs-regional', name: 'Cloud Storage Multi-Region to Regional Tiering', desc: 'Moves localized assets to single-region buckets to eliminate multi-region premium (-4%)', rate: 0.040, defaultChecked: true, accent: '--accent-cyan' }
    ],
    'gcp-monolith': [
      { key: 'finops-gcp-cud', name: 'Google Cloud Committed Use Discounts (1-3 Year CUDs)', desc: 'Purchases resource-based CUDs across vCPU and memory pools for maximum margin relief (-16%)', rate: 0.160, defaultChecked: true, accent: '--accent-purple' },
      { key: 'finops-gcp-custom-vm', name: 'Compute Engine Custom Machine Type Downsizing', desc: 'Tailors exact vCPU-to-memory ratios without overpaying for rigid predefined VM sizes (-11%)', rate: 0.110, defaultChecked: true, accent: '--accent-cyan' },
      { key: 'finops-pd-orphan', name: 'Unattached Persistent Disk & Orphan Snapshot Reaper', desc: 'Identifies unattached disks and consolidates cascading incremental snapshots (-5%)', rate: 0.050, defaultChecked: true, accent: '--accent-emerald' },
      { key: 'finops-pga-routing', name: 'Private Google Access & Cloud NAT Route Optimization', desc: 'Directly routes traffic to Google APIs without traversing public NAT gateways (-4%)', rate: 0.040, defaultChecked: false, accent: '--accent-gold' },
      { key: 'finops-cloudsql-idle', name: 'Cloud SQL Automatic Storage Increase & Idle Suspension', desc: 'Stops dev/test database instances during off-hours and tunes memory pools (-5%)', rate: 0.050, defaultChecked: true, accent: '--accent-purple' },
      { key: 'finops-gcp-sched', name: 'Cloud Scheduler VM Automated Power-Down Routine', desc: 'Automatically shuts down non-production Compute Engine instances outside office hours (-3%)', rate: 0.030, defaultChecked: false, accent: '--accent-cyan' }
    ],
    'gcp-data': [
      { key: 'finops-bq-editions', name: 'BigQuery Slot Reservations & Editions Autoscaling', desc: 'Switches from on-demand $6.25/TB analysis to autoscaled Enterprise Edition slot commitments (-15%)', rate: 0.150, defaultChecked: true, accent: '--accent-purple' },
      { key: 'finops-bq-partition', name: 'BigQuery Table Partitioning & Cluster Pruning', desc: 'Partitions tables by ingestion date and clusters by high-cardinality search keys (-9%)', rate: 0.090, defaultChecked: true, accent: '--accent-cyan' },
      { key: 'finops-dataproc-spot', name: 'Dataproc Serverless Autoscaling with Spot VM Workers', desc: 'Deploys serverless Spark workloads with 70% Spot VM worker nodes (-7%)', rate: 0.070, defaultChecked: true, accent: '--accent-emerald' },
      { key: 'finops-gcs-coldline', name: 'Cloud Storage Coldline Archival for Lakehouse Data', desc: 'Archives cold Parquet partitions older than 90 days to Coldline/Archive buckets (-4%)', rate: 0.040, defaultChecked: false, accent: '--accent-gold' },
      { key: 'finops-pubsub-retain', name: 'Cloud Pub/Sub Message Retention & Dead-Letter Tuning', desc: 'Lowers unacknowledged message retention window and optimizes subscription pull quotas (-4%)', rate: 0.040, defaultChecked: false, accent: '--accent-purple' },
      { key: 'finops-vertex-scalezero', name: 'Vertex AI Idle Endpoint Automatic Scaling & Suspension', desc: 'Auto-scales model serving instances to zero when no inference requests are active (-3%)', rate: 0.030, defaultChecked: true, accent: '--accent-cyan' }
    ],
    'azure-k8s': [
      { key: 'finops-aks-autoscaler', name: 'AKS Cluster Autoscaler & Virtual Node Bursting', desc: 'Bin-packs pods onto Azure Spot node pools with ACI serverless bursting during spikes (-14%)', rate: 0.140, defaultChecked: true, accent: '--accent-purple' },
      { key: 'finops-azure-spot', name: 'Azure Spot VM Node Pools with Eviction Toleration', desc: 'Leverages excess Azure compute capacity at up to 80% discount for stateless microservices (-11%)', rate: 0.110, defaultChecked: true, accent: '--accent-cyan' },
      { key: 'finops-cobalt-arm', name: 'Azure Cobalt 100 ARM64 Architecture Migration', desc: 'Re-platforms container workloads onto Microsoft Cobalt 100 ARM-based virtual machines (-9%)', rate: 0.090, defaultChecked: false, accent: '--accent-emerald' },
      { key: 'finops-vnet-peering', name: 'Private Endpoints & VNet Peering Egress Tuning', desc: 'Keeps storage and database traffic within private VNets without public NAT egress (-4%)', rate: 0.040, defaultChecked: true, accent: '--accent-gold' },
      { key: 'finops-managed-disks', name: 'Azure Managed Disks Premium to Standard SSD Rightsizing', desc: 'Converts idle disk volumes to cost-effective Standard SSD tiers with bursting (-3%)', rate: 0.030, defaultChecked: true, accent: '--accent-purple' },
      { key: 'finops-blob-archive', name: 'Azure Blob Storage Cool & Archive Lifecycle Policies', desc: 'Moves cold blob containers to Cool and Archive tiers using automated rule triggers (-3%)', rate: 0.030, defaultChecked: false, accent: '--accent-cyan' }
    ],
    'azure-serverless': [
      { key: 'finops-func-flex', name: 'Azure Functions Consumption Plan Memory Rightsizing', desc: 'Tunes function memory allocations and migrates to Linux Flex Consumption plans (-12%)', rate: 0.120, defaultChecked: true, accent: '--accent-purple' },
      { key: 'finops-cosmos-autoscale', name: 'Cosmos DB Autoscale RU/s Limit & Partition Tuning', desc: 'Caps maximum provisioned Request Units (RU/s) and purges unindexed document paths (-10%)', rate: 0.100, defaultChecked: true, accent: '--accent-cyan' },
      { key: 'finops-log-analytics-cap', name: 'Azure Monitor Log Analytics Ingestion Cap & Retention Filter', desc: 'Sets daily ingestion caps on verbose diagnostics and limits retention to 30 days (-6%)', rate: 0.060, defaultChecked: true, accent: '--accent-emerald' },
      { key: 'finops-apim-cache', name: 'API Management Consumption Tier & Cache Policy', desc: 'Implements APIM Redis caching and converts low-traffic APIs to Consumption billing (-5%)', rate: 0.050, defaultChecked: false, accent: '--accent-gold' },
      { key: 'finops-eventgrid-batch', name: 'Event Grid Schema Batching & High-Volume Filter Optimization', desc: 'Batches event publications to minimize billable operation counts (-4%)', rate: 0.040, defaultChecked: false, accent: '--accent-purple' },
      { key: 'finops-blob-softdelete', name: 'Blob Storage Lifecycle Rules & Soft Delete Window Pruning', desc: 'Lowers blob soft-delete retention window from 30 days to 7 days (-4%)', rate: 0.040, defaultChecked: true, accent: '--accent-cyan' }
    ],
    'azure-monolith': [
      { key: 'finops-azure-savings', name: 'Azure Savings Plans & 3-Year Reserved VM Instances', desc: 'Applies flexible compute savings plans across VM families for up to 65% cost savings (-16%)', rate: 0.160, defaultChecked: true, accent: '--accent-purple' },
      { key: 'finops-vm-bseries', name: 'Over-Provisioned VM Burstable B-Series Downsizing', desc: 'Transitions uneven monolith workloads to burstable B-series or v5 general compute (-11%)', rate: 0.110, defaultChecked: true, accent: '--accent-cyan' },
      { key: 'finops-osdisk-purge', name: 'Orphaned OS Disks & Obsolete Snapshot Purge', desc: 'Detects and purges detached managed OS disks and orphaned snapshot hierarchies (-5%)', rate: 0.050, defaultChecked: true, accent: '--accent-emerald' },
      { key: 'finops-nat-consolidate', name: 'Azure NAT Gateway Route & Peering Optimization', desc: 'Consolidates multi-subnet egress through unified NAT gateways with local peering (-4%)', rate: 0.040, defaultChecked: false, accent: '--accent-gold' },
      { key: 'finops-sqldb-serverless', name: 'Azure SQL Database Serverless Auto-Pause', desc: 'Configures 60-minute inactivity auto-pause on development and staging SQL databases (-5%)', rate: 0.050, defaultChecked: true, accent: '--accent-purple' },
      { key: 'finops-ephemeral-os', name: 'Ephemeral OS Disks for Stateless Worker VMs', desc: 'Deploys stateless VMs with free local ephemeral OS disks, eliminating managed disk costs (-3%)', rate: 0.030, defaultChecked: false, accent: '--accent-cyan' }
    ],
    'azure-data': [
      { key: 'finops-synapse-autopause', name: 'Azure Synapse & Databricks Auto-Pause with Spot Nodes', desc: 'Configures 15-minute idle cluster auto-termination and Spot VM executor worker pools (-15%)', rate: 0.150, defaultChecked: true, accent: '--accent-purple' },
      { key: 'finops-adls-tiering', name: 'ADLS Gen2 Hierarchical Namespace Lifecycle Tiering', desc: 'Applies automated cold storage rules across analytical lakehouse directories (-8%)', rate: 0.080, defaultChecked: true, accent: '--accent-cyan' },
      { key: 'finops-eventhubs-autoinflate', name: 'Azure Event Hubs Auto-Inflate Throughput Optimization', desc: 'Right-sizes Throughput Units (TUs) and caps auto-inflate thresholds (-6%)', rate: 0.060, defaultChecked: true, accent: '--accent-emerald' },
      { key: 'finops-stream-analytics', name: 'Stream Analytics Streaming Unit (SU) Rightsizing', desc: 'Optimizes temporal window queries to reduce required Streaming Units by 40% (-5%)', rate: 0.050, defaultChecked: false, accent: '--accent-gold' },
      { key: 'finops-fabric-reservation', name: 'Microsoft Fabric Capacity Reservation Arbitrage', desc: 'Commits to annual Fabric Capacity (F-SKUs) to replace pay-as-you-go surge pricing (-5%)', rate: 0.050, defaultChecked: false, accent: '--accent-purple' },
      { key: 'finops-adf-concurrency', name: 'Azure Data Factory Pipeline Concurrency & Trigger Pruning', desc: 'Eliminates redundant tumbling window triggers and consolidates pipeline runs (-3%)', rate: 0.030, defaultChecked: true, accent: '--accent-cyan' }
    ],
    'multi-default': [
      { key: 'finops-crosscloud-egress', name: 'Cross-Cloud Egress Traffic Routing Optimization', desc: 'Routes inter-cloud replication via dedicated interconnects to avoid public internet egress (-14%)', rate: 0.140, defaultChecked: true, accent: '--accent-purple' },
      { key: 'finops-multi-spot', name: 'Unified Multi-Cloud Spot & Preemptible Arbitrage', desc: 'Dynamically shifts batch computing to the lowest-cost cloud spot pool in real time (-11%)', rate: 0.110, defaultChecked: true, accent: '--accent-cyan' },
      { key: 'finops-crossplane-reaper', name: 'Multi-Cloud FinOps Tagged Allocation & Orphan Reaper', desc: 'Automated Crossplane controller discovers and reaps untagged resources across all clouds (-8%)', rate: 0.080, defaultChecked: true, accent: '--accent-emerald' },
      { key: 'finops-commit-arbitrage', name: 'Reserved Capacity Arbitrage across Hyperscalers', desc: 'Balances commitment portfolios across AWS, GCP, and Azure to eliminate over-committing (-6%)', rate: 0.060, defaultChecked: false, accent: '--accent-gold' },
      { key: 'finops-multicloud-storage', name: 'Multi-Cloud Object Storage Hierarchical Cold Tiering', desc: 'Archives older cross-cloud backups to deep cold storage tiers automatically (-4%)', rate: 0.040, defaultChecked: false, accent: '--accent-purple' },
      { key: 'finops-global-sleep', name: 'Cloud Zero-Spend Environment Scheduler (Dev/Stage Sleep)', desc: 'Schedules unified weekend and overnight shutdowns across all cloud accounts (-3%)', rate: 0.030, defaultChecked: true, accent: '--accent-cyan' }
    ]
  };

  // Dynamic Renderer for FinOps Levers Grid
  function renderFinOpsLevers(providerKey, workloadKey) {
    const gridEl = document.getElementById('finops-levers-grid');
    const tagEl = document.getElementById('finops-features-domain-tag');
    if (!gridEl) return;

    const pKey = providerKey || (document.getElementById('finops-provider') ? document.getElementById('finops-provider').value : 'aws') || 'aws';
    const wKey = workloadKey || (document.getElementById('finops-workload') ? document.getElementById('finops-workload').value : 'k8s') || 'k8s';

    const provName = FINOPS_PROVIDERS[pKey] || 'Cloud Infrastructure';
    const workName = FINOPS_WORKLOADS[wKey] || 'Enterprise Workload';

    if (tagEl) {
      tagEl.innerText = `Tailored to ${provName} · ${workName} (6 High-Impact Levers)`;
    }

    const comboKey = `${pKey}-${wKey}`;
    const levers = FINOPS_LEVERS_MATRIX[comboKey] || FINOPS_LEVERS_MATRIX[`${pKey}-k8s`] || FINOPS_LEVERS_MATRIX['multi-default'] || FINOPS_LEVERS_MATRIX['aws-k8s'] || [];

    gridEl.innerHTML = levers.map(lever => {
      const checkedAttr = lever.defaultChecked ? 'checked' : '';
      const pctStr = Math.round(lever.rate * 100);
      return `
        <label class="calc-lever-item">
          <input type="checkbox" id="${lever.key}" class="finops-lever-cb calc-checkbox" data-key="${lever.key}" data-rate="${lever.rate}" ${checkedAttr}>
          <div>
            <strong class="text-cyan">${lever.name}</strong>
            <div class="calc-lever-desc">${lever.desc} &bull; <span class="text-emerald font-bold">-${pctStr}% Spend</span></div>
          </div>
        </label>
      `;
    }).join('');

    const cbs = gridEl.querySelectorAll('.finops-lever-cb') || [];
    cbs.forEach(cb => {
      cb.addEventListener('change', updateFinOps);
    });
  }

  // 2. FinOps Calculator Engine
  function updateFinOps() {
    const slider = document.getElementById('finops-spend-slider');
    const display = document.getElementById('finops-spend-display');
    const mSavingsEl = document.getElementById('finops-monthly-savings');
    const aSavingsEl = document.getElementById('finops-annual-savings');
    const paybackEl = document.getElementById('finops-payback-days');

    const bkCompute = document.getElementById('finops-breakdown-compute');
    const bkSpot = document.getElementById('finops-breakdown-spot');
    const bkEgress = document.getElementById('finops-breakdown-egress');

    if (!slider || !mSavingsEl) return;

    const finRate = CURRENCY_RATES[currentCurrency] || CURRENCY_RATES.USD;
    const defaultSpend = finRate.spend_default || 12000;
    const spend = parseFloat(slider.value) || defaultSpend;

    // Calculate dynamic savings rate from checked levers
    let totalSavingsRate = 0;
    let computeRate = 0;
    let spotRate = 0;
    let otherRate = 0;
    const selectedLevers = [];

    document.querySelectorAll('.finops-lever-cb:checked').forEach(cb => {
      const r = parseFloat(cb.getAttribute('data-rate') || 0);
      const k = cb.getAttribute('data-key') || '';
      totalSavingsRate += r;
      if (k.includes('karpenter') || k.includes('autopilot') || k.includes('autoscaler') || k.includes('rightsize') || k.includes('lambda') || k.includes('func') || k.includes('cloudrun') || k.includes('savings')) {
        computeRate += r;
      } else if (k.includes('spot') || k.includes('graviton') || k.includes('arm') || k.includes('cud')) {
        spotRate += r;
      } else {
        otherRate += r;
      }
      const parentLabel = cb.closest('label');
      const strong = parentLabel ? parentLabel.querySelector('strong') : null;
      if (strong) selectedLevers.push(strong.innerText.trim());
    });

    // Baseline minimum if all unchecked
    if (totalSavingsRate <= 0.001) {
      totalSavingsRate = 0.05; // 5% baseline
      computeRate = 0.03;
      otherRate = 0.02;
    }

    const monthlySavings = Math.round(spend * totalSavingsRate);
    const annualSavings = monthlySavings * 12;
    const savingsPercent = (totalSavingsRate * 100).toFixed(1);

    const largeThreshold = currentCurrency === 'INR' ? 2500000 : Math.round(35000 * ((CURRENCY_RATES[currentCurrency] || CURRENCY_RATES.USD).usd_mult || 1.0));
    let paybackDays = '< 45 Days Net ROI';
    if (totalSavingsRate >= 0.30 || spend >= largeThreshold) {
      paybackDays = '< 30 Days Net ROI';
    } else if (totalSavingsRate <= 0.15) {
      paybackDays = '< 60 Days Net ROI';
    }

    if (display) display.innerText = `${formatCurrency(spend, currentCurrency)} / mo`;
    if (mSavingsEl) mSavingsEl.innerText = formatCurrency(monthlySavings, currentCurrency);
    const mSubEl = document.getElementById('finops-monthly-sub');
    if (mSubEl) mSubEl.innerText = `${savingsPercent}% Net Margin Reduction`;
    if (aSavingsEl) aSavingsEl.innerText = formatCurrency(annualSavings, currentCurrency);
    if (paybackEl) paybackEl.innerText = paybackDays;

    const computeFrac = computeRate / totalSavingsRate;
    const spotFrac = spotRate / totalSavingsRate;
    const otherFrac = otherRate / totalSavingsRate;

    if (bkCompute) bkCompute.innerText = `${formatCurrency(monthlySavings * computeFrac, currentCurrency)} / mo (${Math.round(computeFrac * 100)}%)`;
    if (bkSpot) bkSpot.innerText = `${formatCurrency(monthlySavings * spotFrac, currentCurrency)} / mo (${Math.round(spotFrac * 100)}%)`;
    if (bkEgress) bkEgress.innerText = `${formatCurrency(monthlySavings * otherFrac, currentCurrency)} / mo (${Math.round(otherFrac * 100)}%)`;

    // Update FinOps WhatsApp Action CTA
    const waBtn = document.getElementById('finops-whatsapp-btn');
    if (waBtn) {
      const pKey = document.getElementById('finops-provider') ? document.getElementById('finops-provider').value : 'aws';
      const wKey = document.getElementById('finops-workload') ? document.getElementById('finops-workload').value : 'k8s';
      const provName = FINOPS_PROVIDERS[pKey] || 'Cloud Infrastructure';
      const workName = FINOPS_WORKLOADS[wKey] || 'Enterprise Workload';
      const waMsg = encodeURIComponent(
        `*Expedite Informatics - FinOps Cost Reduction Brief*\n` +
        `• Infrastructure Provider: ${provName}\n` +
        `• Workload Architecture: ${workName}\n` +
        `• Monthly Cloud Spend: ${formatCurrency(spend, currentCurrency)} / mo\n` +
        `• Projected Savings: ${formatCurrency(monthlySavings, currentCurrency)} / mo (${savingsPercent}% Net Reduction)\n` +
        `• Annual Capital Preserved: ${formatCurrency(annualSavings, currentCurrency)}\n` +
        `• Payback Horizon: ${paybackDays}\n` +
        `• Active FinOps Vectors: ${selectedLevers.slice(0, 4).join(', ')}${selectedLevers.length > 4 ? ' +' + (selectedLevers.length - 4) + ' more' : ''}\n\n` +
        `Requesting principal FinOps architecture review and non-disruptive arbitration audit.`
      );
      waBtn.href = `https://wa.me/917276122228?text=${waMsg}`;
    }

    // Render Dynamic SVG Spend Comparison Chart
    renderFinOpsSvgChart(spend, monthlySavings, currentCurrency, savingsPercent);
  }

  function renderFinOpsSvgChart(spend, monthlySavings, curr, savingsPercent = '28.4') {
    const container = document.getElementById('finops-svg-chart-container');
    if (!container) return;

    const optSpend = Math.max(0, Math.round(spend - monthlySavings));
    const savingsPctNum = parseFloat(savingsPercent) || 28.4;
    const optPercent = Math.max(10, Math.min(95, 100 - savingsPctNum));
    const greenWidth = Math.round(560 * (optPercent / 100));
    const savedWidth = 560 - greenWidth;
    const spendFormatted = formatCurrency(spend, curr);
    const optFormatted = formatCurrency(optSpend, curr);
    const savFormatted = formatCurrency(monthlySavings, curr);

    container.innerHTML = `
      <div class="calc-diagram-header">
        <span class="text-xs font-bold uppercase text-heading">Autonomous Spend Arbitrage Modeler</span>
        <span class="pill-badge pill-badge-emerald text-xs font-bold">-${savingsPercent}% Net Reduction</span>
      </div>
      <svg viewBox="0 0 560 115" style="width:100%; height:auto; display:block;">
        <defs>
          <linearGradient id="finopsGradRed" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#ef4444" />
            <stop offset="100%" stop-color="#f59e0b" />
          </linearGradient>
          <linearGradient id="finopsGradGreen" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#06b6d4" />
            <stop offset="100%" stop-color="#10b981" />
          </linearGradient>
        </defs>
        <text x="0" y="16" font-size="11" font-weight="700" fill="var(--text-muted)" font-family="var(--font-mono)">Unmanaged Cloud Spend:</text>
        <rect x="0" y="24" width="560" height="22" rx="4" fill="rgba(239, 68, 68, 0.15)" stroke="rgba(239, 68, 68, 0.4)" stroke-width="1" />
        <rect x="0" y="24" width="560" height="22" rx="4" fill="url(#finopsGradRed)" opacity="0.85" />
        <text x="550" y="39" font-size="11" font-weight="700" text-anchor="end" fill="#ffffff" font-family="var(--font-mono)">${spendFormatted} / mo (100%)</text>

        <text x="0" y="72" font-size="11" font-weight="700" fill="var(--text-muted)" font-family="var(--font-mono)">Granularly Optimized Architecture:</text>
        <rect x="0" y="80" width="560" height="22" rx="4" fill="rgba(6, 182, 212, 0.1)" stroke="var(--border-grid)" stroke-width="1" />
        <rect x="0" y="80" width="${greenWidth}" height="22" rx="4" fill="url(#finopsGradGreen)" opacity="0.9" />
        <text x="${Math.max(120, greenWidth - 10)}" y="95" font-size="11" font-weight="700" text-anchor="end" fill="#ffffff" font-family="var(--font-mono)">${optFormatted} / mo (${optPercent.toFixed(1)}%)</text>
        
        <rect x="${greenWidth + 5}" y="80" width="${Math.max(10, savedWidth - 5)}" height="22" rx="4" fill="none" stroke="var(--accent-emerald)" stroke-width="1.5" stroke-dasharray="3,3" />
        <text x="${Math.min(550, greenWidth + Math.round(savedWidth / 2))}" y="95" font-size="10" font-weight="700" text-anchor="middle" fill="var(--accent-emerald)" font-family="var(--font-mono)">+${savFormatted} Saved</text>
      </svg>
    `;
  }

  // Migration Workload Patterns, Destinations & Downtimes
  const MIGRATION_WORKLOAD_TYPES = {
    monolith: 'Legacy Monolithic VM Stack',
    microservices: 'Distributed Containerized Microservices',
    'data-db': 'High-Throughput Database & Lakehouse',
    'enterprise-erp': 'Core Enterprise ERP / Mission-Critical Systems'
  };

  const MIGRATION_DESTINATIONS = {
    aws: 'Native AWS (EKS / Aurora / S3)',
    gcp: 'Google Cloud Platform (GKE / Spanner)',
    azure: 'Microsoft Azure (AKS / Azure SQL)',
    hybrid: 'Hybrid & Private Sovereign Cloud'
  };

  const MIGRATION_DOWNTIMES = {
    zero: 'Canary / Shadow Cutover (Minimal Disruption)',
    window: '< 1 Hour Scheduled Maintenance Window',
    weekend: 'Off-Hours Weekend Cutover Permitted'
  };

  // Granular Workload Migration Levers & Cutover Safeguards (Tailored by Workload Pattern & Cutover Tolerance)
  const MIGRATION_FEATURES_BY_WORKLOAD = {
    monolith: [
      { key: 'mig-strangler-envoy', title: 'Strangler Fig Envoy Routing Proxy & Path Slice', desc: 'Granular canary traffic shifting from monolith to microservices with sub-second rollback', wks: 2, inr: 220000, usd: 2800, accent: '--accent-purple' },
      { key: 'mig-schema-split', title: 'Monolith Schema Split & Foreign Key Decoupling', desc: 'Deconstructs circular database dependencies into isolated service schemas', wks: 3, inr: 320000, usd: 4000, accent: '--accent-cyan' },
      { key: 'mig-container-synthesizer', title: 'Golden VM Image to Docker Container Synthesizer', desc: 'Automated extraction of runtime binaries into lightweight hardened OCI containers', wks: 2, inr: 200000, usd: 2500, accent: '--accent-emerald' },
      { key: 'mig-canary-shifter', title: 'Canary Traffic Shifter with Circuit Breaker Gates', desc: 'Validates 1%, 5%, 25% traffic splits with automated circuit breaker failback', wks: 1, inr: 160000, usd: 2000, accent: '--accent-gold' },
      { key: 'mig-rollback-watchdog', title: 'Rollback Watchdog with Real-Time Session Drain', desc: 'Ensures sticky user sessions gracefully drain during sudden cutover reversals', wks: 1, inr: 120000, usd: 1500, accent: '--accent-purple' },
      { key: 'mig-flyway-zerolock', title: 'Versioned Flyway Database Schema Evolution Mesh', desc: 'Non-blocking additive schema migrations with automated rollback scripts', wks: 1, inr: 140000, usd: 1750, accent: '--accent-cyan' }
    ],
    microservices: [
      { key: 'mig-service-mesh', title: 'Service Mesh Multi-Cluster Traffic Shifting (Istio/Linkerd)', desc: 'mTLS encrypted cross-cluster pod-to-pod routing with weighted canary gates', wks: 2, inr: 260000, usd: 3250, accent: '--accent-purple' },
      { key: 'mig-argocd-diff', title: 'GitOps ArgoCD Manifest Synchronization & Diff Guard', desc: 'Ensures 100% declarative drift-free application delivery across old and new clusters', wks: 1, inr: 180000, usd: 2250, accent: '--accent-cyan' },
      { key: 'mig-secret-sync', title: 'Cross-Cluster Secret Replication via External Secrets Operator', desc: 'Synchronizes Vault/KMS credentials across staging and production namespaces securely', wks: 1, inr: 140000, usd: 1750, accent: '--accent-emerald' },
      { key: 'mig-otel-baseline', title: 'Distributed Tracing Latency Baseline & Verification', desc: 'eBPF distributed trace comparison proving sub-10ms P99 service latency post-cutover', wks: 2, inr: 220000, usd: 2750, accent: '--accent-gold' },
      { key: 'mig-flagger-canary', title: 'Automated Canary Analysis (Flagger) with Metrics Gate', desc: 'Automated Prometheus error-rate and latency gate advancing deployment percentages', wks: 2, inr: 240000, usd: 3000, accent: '--accent-purple' },
      { key: 'mig-split-dns', title: 'Multi-Region Egress NAT & Split-Horizon DNS Synchronization', desc: 'Maintains internal corporate DNS resolution without dropping existing connections', wks: 1, inr: 160000, usd: 2000, accent: '--accent-cyan' }
    ],
    'data-db': [
      { key: 'mig-cdc-debezium', title: 'Debezium / Kafka CDC Continuous WAL Replication Engine', desc: 'Continuous sub-second replication lag with zero table locks on transactional OLTP', wks: 2, inr: 280000, usd: 3500, accent: '--accent-purple' },
      { key: 'mig-active-dualwrite', title: 'Active-Active Dual-Write Transactional Shadow Replay', desc: 'Validates idempotent double-writes and replays production mutation streams', wks: 3, inr: 360000, usd: 4500, accent: '--accent-cyan' },
      { key: 'mig-snowball-seed', title: 'Mass Cold-Data Seed via High-Speed Storage Transfer', desc: 'Pre-seeds historical terabytes offline to minimize active CDC catchup duration', wks: 2, inr: 220000, usd: 2750, accent: '--accent-emerald' },
      { key: 'mig-replica-cutover', title: 'Read-Replica Promotion & DNS CNAME Instant Swing', desc: 'Promotes cross-cloud read replica to primary master in sub-30-second window', wks: 1, inr: 180000, usd: 2250, accent: '--accent-gold' },
      { key: 'mig-checksum-audit', title: 'Row-Level Cryptographic Checksum Reconciler', desc: 'Runs distributed Merkle-tree hashing asserting 100% bit-for-bit data equivalence', wks: 2, inr: 240000, usd: 3000, accent: '--accent-purple' },
      { key: 'mig-pgbouncer-swing', title: 'Dynamic Connection Pool PgBouncer / ProxySQL Swing', desc: 'Drains and pauses client connections for 3 seconds during final transactional cutover', wks: 1, inr: 150000, usd: 1875, accent: '--accent-cyan' }
    ],
    'enterprise-erp': [
      { key: 'mig-hana-standby', title: 'SAP HANA / Oracle High-Availability Hot-Standby Mirror', desc: 'Synchronous local storage mirroring (RPO < 5s cross-region) for enterprise ERP', wks: 3, inr: 380000, usd: 4750, accent: '--accent-purple' },
      { key: 'mig-mock-cutover', title: 'Automated Mock Cutover Rehearsal & Dry-Run Sandbox', desc: 'End-to-end dry run executing all 140 cutover runbook tasks in staging sandbox', wks: 2, inr: 280000, usd: 3500, accent: '--accent-cyan' },
      { key: 'mig-ledger-audit', title: 'Dual-Run Financial Ledger Balancing & Audit Reconciler', desc: 'Automated general-ledger balance verification across legacy and cloud ERP systems', wks: 3, inr: 350000, usd: 4375, accent: '--accent-emerald' },
      { key: 'mig-queue-freeze', title: 'Message Queue Freeze & Transaction Drainage Coordinator', desc: 'Coordinates ERP transaction freeze across upstream payment and billing brokers', wks: 1, inr: 160000, usd: 2000, accent: '--accent-gold' },
      { key: 'mig-data-masking', title: 'Sovereign Data Boundary & Regulatory Compliance Masking', desc: 'Masks sensitive PII across staging replicas compliant with RBI, HIPAA, and DPDP mandates', wks: 2, inr: 240000, usd: 3000, accent: '--accent-purple' },
      { key: 'mig-dr-failback', title: 'One-Click Automated Disaster Recovery & Fallback Trigger', desc: 'Pre-provisioned reverse failover scripts restoring original state if SLAs degrade', wks: 1, inr: 180000, usd: 2250, accent: '--accent-cyan' }
    ]
  };

  // Dynamic Renderer for Migration Safeguards Grid
  function renderMigrationFeatures(workloadTypeKey, downtimeKey, destKey) {
    const gridEl = document.getElementById('mig-features-grid');
    const tagEl = document.getElementById('mig-features-domain-tag');
    if (!gridEl) return;

    const wtKey = workloadTypeKey || (document.getElementById('mig-workload-type') ? document.getElementById('mig-workload-type').value : 'monolith') || 'monolith';
    const dtKey = downtimeKey || (document.getElementById('mig-downtime') ? document.getElementById('mig-downtime').value : 'zero') || 'zero';
    const dstKey = destKey || (document.getElementById('mig-dest') ? document.getElementById('mig-dest').value : 'aws') || 'aws';

    const wlName = MIGRATION_WORKLOAD_TYPES[wtKey] || 'Enterprise Workload';
    const dstName = MIGRATION_DESTINATIONS[dstKey] || 'Target Cloud Destination';
    const dtName = MIGRATION_DOWNTIMES[dtKey] || 'Cutover Tolerance';

    if (tagEl) {
      tagEl.innerText = `Tailored to ${wlName} · ${dstName} (6 Cutover Safeguards)`;
    }

    const features = MIGRATION_FEATURES_BY_WORKLOAD[wtKey] || MIGRATION_FEATURES_BY_WORKLOAD['monolith'] || [];
    gridEl.innerHTML = features.map(feat => {
      return `
        <label class="calc-lever-item">
          <input type="checkbox" id="${feat.key}" class="mig-feature-cb calc-checkbox" data-key="${feat.key}" data-wks="${feat.wks}" data-inr="${feat.inr}" data-usd="${feat.usd}" checked>
          <div>
            <strong class="text-cyan">${feat.title}</strong>
            <div class="calc-lever-desc">${feat.desc} &bull; +${feat.wks}W</div>
          </div>
        </label>
      `;
    }).join('');

    const cbs = gridEl.querySelectorAll('.mig-feature-cb') || [];
    cbs.forEach(cb => {
      cb.addEventListener('change', updateMigration);
    });
  }

  // Workload Migration Patterns & Metadata
  const MIGRATION_PATTERNS = {
    'monolith': {
      badge: 'STRANGLER FIG DECOUPLING',
      badgeClass: 'pill-badge-purple',
      title: 'Strangler Fig Canary Microservice Extraction via Envoy Gateway',
      desc: 'Progressively intercept routing at the edge, peel off domain boundaries into containerized Go/Java 21 services, and run shadow traffic validation before final DNS cutover.',
      safeguard: 'RPO < 5s Cross-Region, RTO < 45s (Automated CDC Rollback)'
    },
    'microservices': {
      badge: 'SERVICE MESH CANARY MIGRATION',
      badgeClass: 'pill-badge-cyan',
      title: 'Multi-Cluster GitOps & Istio Service Mesh Progressive Traffic Shifting',
      desc: 'Deploy declarative ArgoCD manifests across target Kubernetes clusters with eBPF telemetry baselines and automated Flagger canary health validation.',
      safeguard: 'mTLS Zero-Trust Mesh & Sub-10ms P99 Pod Latency Verification'
    },
    'data-db': {
      badge: 'ZERO-LOSS CDC DUAL-WRITE',
      badgeClass: 'pill-badge-emerald',
      title: 'Active-Active Transactional CDC Replication & Dual-Write Replay',
      desc: 'Continuous sub-second WAL replication via Debezium and Kafka, Merkle-tree cryptographic checksum assertions, and PgBouncer connection swinging.',
      safeguard: 'Bit-for-Bit Merkle Verification & Sub-3s Connection Swing'
    },
    'enterprise-erp': {
      badge: 'PARALLEL SPRINT STRANGLER & HOT STANDBY',
      badgeClass: 'pill-badge-gold',
      title: 'Mission-Critical ERP Ledger Mirroring & Dry-Run Mock Sandbox',
      desc: 'Synchronous local block replication with RPO < 5s cross-region target, dry-run rehearsal of cutover runbooks, and regulatory masking.',
      safeguard: 'Ledger Reconciled & Automated Sandbox Rehearsal Gates'
    }
  };

  // 3. Workload Migration Estimator
  function updateMigration() {
    const wtSelect = document.getElementById('mig-workload-type');
    const dstSelect = document.getElementById('mig-dest');
    const wlSelect = document.getElementById('mig-workload-count');
    const dbSelect = document.getElementById('mig-database-size');
    const dtSelect = document.getElementById('mig-downtime');

    const durEl = document.getElementById('mig-duration-val') || document.getElementById('mig-project-duration');
    const costEl = document.getElementById('mig-cost-val') || document.getElementById('mig-project-cost');
    const squadEl = document.getElementById('mig-squad-val') || document.getElementById('mig-squad-size');

    const phTriage = document.getElementById('mig-phase-triage');
    const phStaging = document.getElementById('mig-phase-staging');
    const phCutover = document.getElementById('mig-phase-cutover');

    if (!wlSelect || !dbSelect || !dtSelect || !durEl) return;

    const wt = wtSelect ? wtSelect.value : 'monolith';
    const dst = dstSelect ? dstSelect.value : 'aws';
    const wl = wlSelect.value;
    const db = dbSelect.value;
    const dt = dtSelect.value;

    let baseWeeks = 6;
    let baseCostINR = 750000;
    let baseCostUSD = 9500;
    let baseSquad = 3;

    if (wl === 'medium') {
      baseWeeks += 4;
      baseCostINR += 450000;
      baseCostUSD += 5500;
      baseSquad += 1;
    } else if (wl === 'large') {
      baseWeeks += 8;
      baseCostINR += 1100000;
      baseCostUSD += 14000;
      baseSquad += 3;
    } else if (wl === 'massive') {
      baseWeeks += 14;
      baseCostINR += 2200000;
      baseCostUSD += 28000;
      baseSquad += 5;
    }

    if (db === 'db-medium') {
      baseWeeks += 2;
      baseCostINR += 250000;
      baseCostUSD += 3000;
      baseSquad += 1;
    } else if (db === 'db-large') {
      baseWeeks += 5;
      baseCostINR += 650000;
      baseCostUSD += 8000;
      baseSquad += 2;
    }

    if (dt === 'zero') {
      baseWeeks += 2;
      baseCostINR += 400000;
      baseCostUSD += 5000;
      baseSquad += 1;
    } else if (dt === 'window') {
      baseWeeks += 1;
      baseCostINR += 150000;
      baseCostUSD += 2000;
    }

    // Additional Weeks and Costs from checked granular safeguards
    let featWeeks = 0;
    let featCostINR = 0;
    let featCostUSD = 0;
    const selectedFeatures = [];

    document.querySelectorAll('.mig-feature-cb:checked').forEach(cb => {
      featWeeks += parseFloat(cb.getAttribute('data-wks') || 0);
      featCostINR += parseFloat(cb.getAttribute('data-inr') || 0);
      featCostUSD += parseFloat(cb.getAttribute('data-usd') || 0);
      const parentLabel = cb.closest('label');
      const strong = parentLabel ? parentLabel.querySelector('strong') : null;
      if (strong) selectedFeatures.push(strong.innerText.trim());
    });

    const totalWeeks = baseWeeks + Math.round(featWeeks);
    const totalCostINR = baseCostINR + featCostINR;
    const totalCostUSD = baseCostUSD + featCostUSD;
    const totalSquad = baseSquad;

    const targetWeeks = totalWeeks;
    const p1W = Math.max(2, Math.round(targetWeeks * 0.3));
    const p2W = Math.max(2, Math.round(targetWeeks * 0.45));
    const p3W = Math.max(1, targetWeeks - p1W - p2W);

    durEl.innerText = `${targetWeeks} Weeks`;
    const estMigCost = convertByCurrency(totalCostINR, totalCostUSD, currentCurrency);
    if (costEl) costEl.innerText = formatCurrency(estMigCost, currentCurrency);
    if (squadEl) squadEl.innerText = `${totalSquad} Cloud SREs + 2 Architects`;

    // Dynamic Architecture Pattern Updates
    const patternInfo = MIGRATION_PATTERNS[wt] || MIGRATION_PATTERNS['monolith'];
    const patternBadge = document.getElementById('mig-pattern-badge');
    if (patternBadge) {
      patternBadge.className = 'pill-badge ' + patternInfo.badgeClass;
      patternBadge.innerText = patternInfo.badge;
    }
    const timelineBadge = document.getElementById('mig-timeline-badge');
    if (timelineBadge) {
      timelineBadge.innerText = `Estimated Duration: ${targetWeeks} Weeks`;
    }
    const patternTitle = document.getElementById('mig-pattern-title');
    if (patternTitle) {
      patternTitle.innerText = patternInfo.title;
    }
    const patternDesc = document.getElementById('mig-pattern-desc');
    if (patternDesc) {
      patternDesc.innerText = patternInfo.desc;
    }
    const safeguardVal = document.getElementById('mig-safeguard-val');
    if (safeguardVal) {
      safeguardVal.innerText = patternInfo.safeguard;
    }

    if (phTriage) phTriage.innerText = `${p1W} Weeks (Audit, Discovery & IaC Codification)`;
    if (phStaging) phStaging.innerText = `${p2W} Weeks (Staging Re-Platforming & Load Testing)`;
    if (phCutover) phCutover.innerText = `${p3W} Weeks (Production Canary & Zero-Downtime Swing)`;

    // Update WhatsApp Action Link
    const waBtn = document.getElementById('mig-whatsapp-btn');
    if (waBtn) {
      const wtName = MIGRATION_WORKLOAD_TYPES[wt] || 'Workload Stack';
      const dstName = MIGRATION_DESTINATIONS[dst] || 'Target Cloud';
      const dtName = MIGRATION_DOWNTIMES[dt] || 'Cutover Mode';
      const waMsg = encodeURIComponent(
        `*Expedite Informatics - Workload Migration Assessment*\n` +
        `• Architecture Pattern: ${wtName}\n` +
        `• Destination Cloud: ${dstName}\n` +
        `• Cutover Tolerance: ${dtName}\n` +
        `• Projected Timeline: ${targetWeeks} Weeks\n` +
        `• Estimated Investment: ${formatCurrency(estMigCost, currentCurrency)}\n` +
        `• Dedicated Engineering Squad: ${totalSquad} Senior Engineers\n` +
        `• Selected Cutover Safeguards: ${selectedFeatures.slice(0, 4).join(', ')}${selectedFeatures.length > 4 ? ' +' + (selectedFeatures.length - 4) + ' more' : ''}\n\n` +
        `Requesting principal transition blueprint review and zero-downtime cutover rehearsal.`
      );
      waBtn.href = `https://wa.me/917276122228?text=${waMsg}`;
    }

    // Render Dynamic SVG Migration Gantt Timeline
    renderMigrationGanttChart(targetWeeks, wl, db, dt);
  }

  // Dynamic Phase-by-Phase Cutover Gantt Timeline
  function renderMigrationGanttChart(totalWeeks, wl, db, dt) {
    const container = document.getElementById('mig-svg-gantt-container');
    if (!container) return;

    const p1End = Math.max(2, Math.round(totalWeeks * 0.28));
    const p2Start = Math.max(1, Math.round(p1End * 0.75));
    const p2End = Math.max(p2Start + 2, Math.round(totalWeeks * 0.72));
    const p3Start = Math.max(p2End - 1, Math.round(totalWeeks * 0.68));
    const p3End = totalWeeks;

    const chartLeft = 24;
    const chartWidth = 512;
    const scaleX = chartWidth / totalWeeks;

    const bar1W = Math.max(30, p1End * scaleX);
    const bar2X = p2Start * scaleX;
    const bar2W = Math.max(40, (p2End - p2Start) * scaleX);
    const bar3X = p3Start * scaleX;
    const bar3W = Math.max(40, (p3End - p3Start) * scaleX);

    container.innerHTML = `
      <div class="calc-diagram-header">
        <span class="text-xs font-bold uppercase text-heading">Phase-by-Phase Cutover Gantt Timeline</span>
        <span class="text-xs font-mono text-cyan font-bold">Total Window: ${totalWeeks} Weeks</span>
      </div>
      <svg viewBox="0 0 560 145" style="width:100%; height:auto; display:block;">
        ${Array.from({ length: totalWeeks + 1 }).map((_, i) => {
      const x = chartLeft + i * scaleX;
      return `
            <line x1="${x.toFixed(1)}" y1="18" x2="${x.toFixed(1)}" y2="135" stroke="var(--border-grid)" stroke-width="0.8" stroke-dasharray="2,2" />
            <text x="${x.toFixed(1)}" y="12" font-size="8.5" font-family="var(--font-mono)" fill="var(--text-muted)" text-anchor="middle">W${i}</text>
          `;
    }).join('')}
        
        <!-- Phase 1 -->
        <text x="${chartLeft}" y="32" font-size="10" font-weight="700" fill="var(--text-heading)" font-family="var(--font-mono)">Phase 1: Discovery &amp; Shadow Mesh (W0–W${p1End})</text>
        <rect x="${chartLeft}" y="38" width="${bar1W.toFixed(1)}" height="13" rx="3" fill="var(--accent-purple)" opacity="0.9" />

        <!-- Phase 2 -->
        <text x="${chartLeft}" y="69" font-size="10" font-weight="700" fill="var(--text-heading)" font-family="var(--font-mono)">Phase 2: CDC Dual-Write Sync (W${p2Start}–W${p2End})</text>
        <rect x="${(chartLeft + bar2X).toFixed(1)}" y="75" width="${bar2W.toFixed(1)}" height="13" rx="3" fill="var(--accent-cyan)" opacity="0.9" />

        <!-- Phase 3 -->
        <text x="${chartLeft}" y="106" font-size="10" font-weight="700" fill="var(--text-heading)" font-family="var(--font-mono)">Phase 3: Canary Cutover &amp; Sign-off (W${p3Start}–W${p3End})</text>
        <rect x="${(chartLeft + bar3X).toFixed(1)}" y="112" width="${bar3W.toFixed(1)}" height="13" rx="3" fill="var(--accent-emerald)" opacity="0.9" />
      </svg>
    `;
  }

  // Granular Technical Growth Levers & Performance Features
  const DP_GOAL_FEATURES = {
    'authority': [
      { key: 'dp-schema-org', title: 'Nested Schema.org JSON-LD Knowledge Graph', desc: 'TechArticle, FAQPage, Service, and Organization linked entity graphs', score: 12, inr: 140000, usd: 1750, accent: '--accent-purple' },
      { key: 'dp-aeo-citations', title: 'Structured Knowledge Graph & Rich Snippet Harness', desc: 'Speakable schema & semantic query structuring engineered for search engines', score: 15, inr: 160000, usd: 2000, accent: '--accent-cyan' },
      { key: 'dp-sub1s-cwv', title: 'Sub-1s Mobile LCP Zero-FOUC Performance Pipelining', desc: 'Eliminates render-blocking CSS, optimizes assets, inlines critical styles', score: 16, inr: 180000, usd: 2250, accent: '--accent-emerald' },
      { key: 'dp-eeat-authors', title: 'Verified Executive E-E-A-T Credentials & Provenance', desc: 'Author profile schemas, corporate CIN/GSTIN attestation & case study graphs', score: 10, inr: 110000, usd: 1400, accent: '--accent-gold' },
      { key: 'dp-wcag-a11y', title: 'WCAG 2.2 AA Accessibility & Screen-Reader Auditing', desc: 'ARIA landmarks, keyboard traversal, and screen-reader accessibility certified', score: 8, inr: 95000, usd: 1200, accent: '--accent-purple' },
      { key: 'dp-w3c-semantic', title: 'W3C Semantic HTML5 Landmark & Zero-Hydration Mesh', desc: 'Clean semantic structure without heavy client-side JavaScript hydration lag', score: 9, inr: 105000, usd: 1300, accent: '--accent-cyan' }
    ],
    'inbound': [
      { key: 'dp-mutual-nda', title: 'Client-Side Instant Mutual NDA Compiler & PDF', desc: 'Zero-database bilateral NDA drafting with instant signed PDF export', score: 14, inr: 130000, usd: 1650, accent: '--accent-purple' },
      { key: 'dp-quote-bridge', title: 'Interactive Enterprise Quote Builder & SOW Customizer', desc: 'Self-service scope calculator with 3-phase delivery schedules', score: 18, inr: 190000, usd: 2400, accent: '--accent-cyan' },
      { key: 'dp-wa-dispatch', title: 'High-Intent WhatsApp Direct SRE Dispatch Integration', desc: 'Pre-formatted architectural inquiry dispatch to Principal Architects', score: 12, inr: 110000, usd: 1400, accent: '--accent-emerald' },
      { key: 'dp-anxiety-magnet', title: 'Architecture & SLA Risk Diagnostic Lead Magnet', desc: 'Multi-industry health inspector capturing executive decision-maker intent', score: 15, inr: 150000, usd: 1900, accent: '--accent-gold' },
      { key: 'dp-consent-v2', title: 'Google Consent Mode v2 & Server-Side CAPI Analytics', desc: 'Privacy-first conversion tracking compliant with EU GDPR and DPDP 2023', score: 10, inr: 120000, usd: 1500, accent: '--accent-purple' },
      { key: 'dp-sow-exporter', title: 'Executive PDF Architecture SOW Exporter', desc: 'Generates board-ready engineering scoping briefs directly in browser', score: 11, inr: 135000, usd: 1700, accent: '--accent-cyan' }
    ],
    'global': [
      { key: 'dp-edge-ssr', title: 'Cloudflare Workers Anycast Edge SSR & HTML Streaming', desc: 'Sub-80ms global TTFB worldwide with edge-rendered dynamic templates', score: 16, inr: 180000, usd: 2250, accent: '--accent-purple' },
      { key: 'dp-anycast-cdn', title: 'Global Anycast CDN with Multi-Region Origin Shield', desc: 'Tiered caching shielding origin servers during global traffic spikes', score: 14, inr: 150000, usd: 1900, accent: '--accent-cyan' },
      { key: 'dp-avif-webp', title: 'Autonomous Next-Gen AVIF/WebP Image Conversion Pipeline', desc: '-70% image payload size with zero loss in visual clarity on Retina screens', score: 10, inr: 110000, usd: 1400, accent: '--accent-emerald' },
      { key: 'dp-multiregion-dns', title: 'Geo-DNS Anycast Routing with Sub-50ms Global TTFB', desc: 'Routes European, US, and APAC visitors to nearest local edge point-of-presence', score: 15, inr: 165000, usd: 2100, accent: '--accent-gold' },
      { key: 'dp-edge-waf', title: 'Cloudflare Edge WAF & Bot Mitigation Rate-Limiter', desc: 'Blocks AI content scrapers and malicious layer-7 DDoS traffic at the edge', score: 12, inr: 130000, usd: 1650, accent: '--accent-purple' },
      { key: 'dp-global-uptime', title: '24/7 Global Synthetic Uptime & Latency Probing', desc: 'Continuous multi-continent synthetic probes testing Core Web Vitals hourly', score: 8, inr: 95000, usd: 1200, accent: '--accent-cyan' }
    ]
  };

  // Dynamic Renderer for Digital Presence Features Grid
  function renderDpFeatures(goalKey, industryKey) {
    const gridEl = document.getElementById('dp-features-grid');
    const tagEl = document.getElementById('dp-features-domain-tag');
    if (!gridEl) return;

    const gKey = goalKey || (document.getElementById('dp-goal') ? document.getElementById('dp-goal').value : 'authority') || 'authority';
    const indKey = industryKey || (document.getElementById('dp-industry') ? document.getElementById('dp-industry').value : 'finance') || 'finance';

    const indName = INDUSTRIES[indKey] || 'Enterprise Domain';
    const tagMap = {
      authority: 'Enterprise Technical Authority & Brand Trust',
      inbound: 'Qualified B2B Inbound Lead Conversion',
      global: 'Global Multi-Region Edge Distribution'
    };

    if (tagEl) {
      tagEl.innerText = `Tailored to ${tagMap[gKey] || 'Selected Growth Objective'} · ${indName} (6 Levers Available)`;
    }

    const features = DP_GOAL_FEATURES[gKey] || DP_GOAL_FEATURES['authority'] || [];
    gridEl.innerHTML = features.map(feat => {
      return `
        <label class="calc-lever-item">
          <input type="checkbox" id="${feat.key}" class="dp-feature-cb calc-checkbox" data-key="${feat.key}" data-score="${feat.score}" data-inr="${feat.inr}" data-usd="${feat.usd}" checked>
          <div>
            <strong class="text-emerald">${feat.title}</strong>
            <div class="calc-lever-desc">${feat.desc} &bull; +${feat.score} Pts</div>
          </div>
        </label>
      `;
    }).join('');

    const cbs = gridEl.querySelectorAll('.dp-feature-cb') || [];
    cbs.forEach(cb => {
      cb.addEventListener('change', updateDigitalPresence);
    });
  }

  // 4. Digital Presence Planner
  function updateDigitalPresence() {
    const cwvSelect = document.getElementById('dp-cwv-status');
    const aeoSelect = document.getElementById('dp-aeo-status');
    const goalSelect = document.getElementById('dp-goal');

    const scoreBadge = document.getElementById('dp-score-badge');
    const liftBadge = document.getElementById('dp-lift-badge');
    const maturityVal = document.getElementById('dp-maturity-score');
    const targetLcpVal = document.getElementById('dp-target-lcp');
    const leadLiftVal = document.getElementById('dp-lead-lift');
    const costVal = document.getElementById('dp-cost-val');
    const strategyTitle = document.getElementById('dp-strategy-title');
    const planPoints = document.getElementById('dp-plan-points');

    if (!cwvSelect || !scoreBadge) return;

    const cwv = cwvSelect.value || 'poor';
    const aeo = aeoSelect ? aeoSelect.value : 'none';
    const goal = goalSelect ? goalSelect.value : 'authority';

    // Scoring weights
    const CWV_SCORES = { poor: 18, average: 45, good: 72 };
    const AEO_SCORES = { none: 8, basic: 18, full: 28 };

    // Granular growth features impact
    let featScore = 0;
    let featCostINR = 0;
    let featCostUSD = 0;
    const selectedDpFeats = [];

    document.querySelectorAll('.dp-feature-cb:checked').forEach(cb => {
      featScore += parseFloat(cb.getAttribute('data-score') || 0);
      featCostINR += parseFloat(cb.getAttribute('data-inr') || 0);
      featCostUSD += parseFloat(cb.getAttribute('data-usd') || 0);
      const parentLabel = cb.closest('label');
      const strong = parentLabel ? parentLabel.querySelector('strong') : null;
      if (strong) selectedDpFeats.push(strong.innerText.trim());
    });

    const baseScore = (CWV_SCORES[cwv] || 30) + (AEO_SCORES[aeo] || 15);
    const score = Math.min(99, Math.round(baseScore * 0.55 + featScore));

    // Target LCP metric & sublabel
    let targetLcpValStr = '0.78s';
    let targetLcpSubStr = '-78% Mobile Latency Reduction';
    if (cwv === 'average') {
      targetLcpValStr = '0.85s';
      targetLcpSubStr = '-65% TTFB Compression';
    } else if (cwv === 'good') {
      targetLcpValStr = '0.62s';
      targetLcpSubStr = 'Ultra-Fast Edge Anycast Caching';
    }

    // Growth Lift calculations
    const BASE_CWV_LIFT = { poor: 85, average: 50, good: 20 };
    const BASE_AEO_LIFT = { none: 50, basic: 30, full: 10 };
    const bonusLift = Math.round(featScore * 0.6);
    const combinedLift = (BASE_CWV_LIFT[cwv] || 50) + (BASE_AEO_LIFT[aeo] || 25) + bonusLift;

    let liftValStr = `+${combinedLift}%`;
    let liftSubStr = 'Projected Inbound Pipeline Lift';
    let goalLabel = 'Enterprise Technical Authority & Brand Trust';

    if (goal === 'inbound') {
      liftValStr = `+${combinedLift + 15}%`;
      liftSubStr = 'Organic Pipeline Growth';
      goalLabel = 'Qualified B2B Inbound Lead Conversion';
    } else if (goal === 'authority') {
      liftValStr = `+${combinedLift}%`;
      liftSubStr = 'Technical Authority Lift';
      goalLabel = 'Enterprise Technical Authority & Brand Trust';
    } else if (goal === 'global') {
      liftValStr = `+${Math.max(25, combinedLift - 5)}%`;
      liftSubStr = 'Edge Global Reach Expansion';
      goalLabel = 'Global Multi-Region Edge Distribution';
    }

    // Budget Calculations
    const CWV_BUDGET_INR = { poor: 220000, average: 150000, good: 80000 };
    const AEO_BUDGET_INR = { none: 180000, basic: 120000, full: 60000 };
    const CWV_BUDGET_USD = { poor: 2800, average: 1900, good: 1000 };
    const AEO_BUDGET_USD = { none: 2300, basic: 1500, full: 800 };
    const GOAL_FACTORS = { authority: 1.0, inbound: 1.15, global: 1.30 };

    const goalFactor = GOAL_FACTORS[goal] || 1.0;
    const baseBudgetInr = (CWV_BUDGET_INR[cwv] || 150000) + (AEO_BUDGET_INR[aeo] || 100000);
    const baseBudgetUsd = (CWV_BUDGET_USD[cwv] || 1900) + (AEO_BUDGET_USD[aeo] || 1200);
    const baseBudget = convertByCurrency(baseBudgetInr, baseBudgetUsd, currentCurrency);
    const addedBudget = convertByCurrency(featCostINR, featCostUSD, currentCurrency);
    const totalBudget = Math.round((baseBudget * goalFactor) + addedBudget);

    // Dynamic Roadmap points based on selected growth goal
    let roadmapPointsHtml = '';
    let strategyHeading = '';

    if (goal === 'inbound') {
      strategyHeading = '3-Phase B2B Inbound Lead Acceleration Roadmap';
      roadmapPointsHtml =
        `<li><strong>Phase 1 (Speed &amp; Conversion Velocity):</strong> Eliminate TTFB bottlenecks, optimize critical rendering path, and guarantee sub-1s mobile LCP to minimize bounce rates.</li>` +
        `<li><strong>Phase 2 (Procurement Funnels):</strong> Embed interactive cost calculators, instant client-side mutual NDA compilers, and WhatsApp SRE strategy booking.</li>` +
        `<li><strong>Phase 3 (High-Intent Matrix SEO):</strong> Target reciprocal service-by-industry search queries with high-intent semantic schema pages.</li>`;
    } else if (goal === 'global') {
      strategyHeading = '3-Phase Global Edge & Anycast Latency Roadmap';
      roadmapPointsHtml =
        `<li><strong>Phase 1 (Edge Acceleration):</strong> Deploy Cloudflare Workers SSR edge caching with Anycast routing to deliver &lt;80ms global TTFB worldwide.</li>` +
        `<li><strong>Phase 2 (Multi-Region Schema Architecture):</strong> Implement localized hreflang tags, Geo-DNS routing, and structured Organization graphs across US, EU, and APAC corridors.</li>` +
        `<li><strong>Phase 3 (Edge Resilience):</strong> Implement automated static fallbacks and zero-FOUC stylesheet bundling ensuring 100% uptime for international crawlers.</li>`;
    } else {
      strategyHeading = '3-Phase Technical Authority & Web Performance Roadmap';
      roadmapPointsHtml =
        `<li><strong>Phase 1 (Core Web Vitals):</strong> Zero-FOUC architecture, WebP/SVG asset pipelining, and system font stacks achieving sub-1s LCP score.</li>` +
        `<li><strong>Phase 2 (Semantic Knowledge Graph):</strong> Deploy nested Schema.org JSON-LD entities (Service, TechArticle, FAQPage) for structured search indexing.</li>` +
        `<li><strong>Phase 3 (E-E-A-T Authority):</strong> Author profile schema integration, ISO/SOC verification schemas, and verified case proofs.</li>`;
    }

    // Badge styling based on score
    let scoreBadgeClass = 'pill-badge-crimson';
    let statusLabel = 'Critical Latency Deficit';
    if (score >= 75) {
      scoreBadgeClass = 'pill-badge-emerald';
      statusLabel = 'Industry-Leading Benchmark';
    } else if (score >= 50) {
      scoreBadgeClass = 'pill-badge-gold';
      statusLabel = 'Moderate Modernization Needed';
    }

    scoreBadge.className = 'pill-badge ' + scoreBadgeClass;
    scoreBadge.innerText = `Digital Maturity: ${score}/100 (${statusLabel})`;
    if (liftBadge) liftBadge.innerText = `Projected Lift: ${liftValStr} ${liftSubStr}`;
    if (maturityVal) maturityVal.innerText = `${score}/100`;
    const maturitySub = document.getElementById('dp-maturity-sub');
    if (maturitySub) maturitySub.innerText = statusLabel;

    if (targetLcpVal) targetLcpVal.innerText = targetLcpValStr;
    const targetLcpSub = document.getElementById('dp-target-lcp-sub');
    if (targetLcpSub) targetLcpSub.innerText = targetLcpSubStr;

    if (leadLiftVal) leadLiftVal.innerText = liftValStr;
    const leadLiftSub = document.getElementById('dp-lead-lift-sub');
    if (leadLiftSub) leadLiftSub.innerText = liftSubStr;

    if (costVal) costVal.innerText = formatCurrency(totalBudget, currentCurrency);
    const costSub = document.getElementById('dp-cost-sub');
    if (costSub) costSub.innerText = 'All 3 Implementation Phases';

    if (strategyTitle) strategyTitle.innerText = strategyHeading;
    if (planPoints) planPoints.innerHTML = roadmapPointsHtml;

    const waBtn = document.getElementById('dp-whatsapp-btn');
    if (waBtn) {
      const waMsg = encodeURIComponent(
        `Hi Expedite Informatics Architecture Team,\n\n` +
        `We ran our Web Performance & Core Web Vitals Planner assessment:\n` +
        `* Digital Maturity Score: ${score}/100 (${statusLabel})\n` +
        `* Primary Growth Objective: ${goalLabel}\n` +
        `* Selected Growth Levers: ${selectedDpFeats.join(', ') || 'Standard Baseline'}\n` +
        `* Target Mobile LCP: ${targetLcpValStr} (${targetLcpSubStr})\n` +
        `* Projected Growth Lift: ${liftValStr} ${liftSubStr}\n` +
        `* Estimated Modernization Investment: ${formatCurrency(totalBudget, currentCurrency)}\n\n` +
        `We would like to schedule a web performance and architecture consultation.`
      );
      waBtn.href = `https://wa.me/917276122228?text=${waMsg}`;
    }
  }

  // 5. Enterprise Scope & Instant Quote Estimator Engine
  const QUOTE_SERVICES = {
    'cloud': { name: 'Deterministic Cloud & Platform Engineering', baseINR: 480000, baseUSD: 5800, baseWks: 6, squad: '1 Principal Cloud Architect + 2 Senior SREs' },
    'devops-sre': { name: 'DevOps & Production SRE (K8s & GitOps)', baseINR: 420000, baseUSD: 5200, baseWks: 5, squad: '1 Platform Architect + 2 GitOps SREs' },
    'security': { name: 'Cybersecurity & Zero-Trust Defense', baseINR: 520000, baseUSD: 6400, baseWks: 6, squad: '1 Lead Security Architect + 1 DevSecOps Specialist' },
    'cybersecurity': { name: 'Cybersecurity & Zero-Trust Defense', baseINR: 520000, baseUSD: 6400, baseWks: 6, squad: '1 Lead Security Architect + 1 DevSecOps Specialist' },
    'data-engineering': { name: 'Strategic Data Architectures & Lakehouses', baseINR: 540000, baseUSD: 6600, baseWks: 6, squad: '1 Data Systems Architect + 2 Pipeline Engineers' },
    'ai-agents': { name: 'Enterprise AI & Sovereign Agentic Systems', baseINR: 620000, baseUSD: 7800, baseWks: 7, squad: '1 AI Principal Architect + 2 Prompt/Vector Engineers' },
    'legacy-modernization': { name: 'Legacy Monolith Modernization & Decoupling', baseINR: 680000, baseUSD: 8400, baseWks: 8, squad: '1 Modernization Lead + 2 Fullstack Engineers' },
    'managed-infrastructure': { name: 'Managed Infrastructure & SRE Operations', baseINR: 320000, baseUSD: 4000, baseWks: 4, squad: '2 Dedicated L3 SREs + Shift Lead' },
    'managed-hosting': { name: 'Enterprise Managed Hosting & Sovereign Bare-Metal', baseINR: 350000, baseUSD: 4400, baseWks: 4, squad: '1 Systems Architect + 1 Bare-Metal SRE' },
    'compliance-consulting': { name: 'Continuous Compliance-as-Code (SOC 2/HIPAA)', baseINR: 440000, baseUSD: 5400, baseWks: 5, squad: '1 Principal GRC Architect + 1 Policy Engineer' },
    'digital-transformation': { name: 'Digital Transformation Blueprints', baseINR: 490000, baseUSD: 6000, baseWks: 6, squad: '1 Enterprise TOGAF Architect + 1 Lead Engineer' },
    'quality-engineering': { name: 'Automated Quality Engineering & Playwright HIL', baseINR: 340000, baseUSD: 4200, baseWks: 4, squad: '1 Lead SDET + 1 Automation Engineer' },
    'api-integration': { name: 'High-Throughput API Gateways & Service Mesh', baseINR: 450000, baseUSD: 5500, baseWks: 5, squad: '1 Microservices Architect + 2 Backend Engineers' },
    'edge-iot': { name: 'Identity-First IoT & Industrial Edge Systems', baseINR: 590000, baseUSD: 7200, baseWks: 7, squad: '1 Embedded Systems Architect + 1 Edge Mesh Engineer' },
    'growth-engineering': { name: 'Growth Engineering & Sub-1s CWV', baseINR: 320000, baseUSD: 3900, baseWks: 4, squad: '1 Web Performance Architect + 1 Engineer' },
    'specialized-apps': { name: 'Specialized Web & Mobile Applications', baseINR: 460000, baseUSD: 5700, baseWks: 6, squad: '1 Technical Product Lead + 2 Fullstack Engineers' },
    'platform-engineering': { name: 'Internal Developer Platforms (IDP & Crossplane)', baseINR: 530000, baseUSD: 6500, baseWks: 6, squad: '1 IDP Architect + 2 Backstage/Crossplane Leads' },
    'startup-engineering': { name: 'Startup & Venture Engineering (MVP Acceleration)', baseINR: 380000, baseUSD: 4800, baseWks: 4, squad: '1 Senior Fullstack Tech Lead + 1 Cloud SRE' }
  };

  const QUOTE_SCALES = {
    'small': { name: 'Rapid Starter Sprint (MVP / Audit)', badge: 'RAPID STARTER SPRINT', costMult: 0.60, minWks: 2, maxWks: 4, squadSuffix: '', p1: 'Week 1', p2: 'Weeks 2–3', p3: 'Week 4' },
    'medium': { name: 'Mid-Market Core Platform', badge: 'MID-MARKET CORE SPRINT', costMult: 1.0, minWks: 5, maxWks: 9, squadSuffix: '', p1: 'Weeks 1–2', p2: 'Weeks 3–6', p3: 'Weeks 7–9' },
    'large': { name: 'Enterprise Platform Architecture', badge: 'ENTERPRISE PLATFORM ARCHITECTURE', costMult: 1.85, minWks: 10, maxWks: 14, squadSuffix: ' + 1 QA Lead + 1 DevOps SRE', p1: 'Weeks 1–3', p2: 'Weeks 4–10', p3: 'Weeks 11–14' },
    'hyperscale': { name: 'Sovereign Global Mesh Architecture', badge: 'HYPERSCALE GLOBAL MESH', costMult: 3.4, minWks: 16, maxWks: 24, squadSuffix: ' + Full Dedicated Multi-Disciplinary Pod (5+ Leads)', p1: 'Weeks 1–4', p2: 'Weeks 5–16', p3: 'Weeks 17–24+' }
  };

  const QUOTE_COMPLIANCE = {
    'standard': { name: 'Standard Commercial Baseline', costMult: 1.0, wksAdd: 0, sla: '< 4-Hr Advisory • Up to 99.9% Target' },
    'soc2': { name: 'SOC 2 Type II & ISO/IEC 27001 Readiness Controls', costMult: 1.15, wksAdd: 1, sla: '< 4-Hr Advisory / < 15m P1 SRE • Up to 99.95% Target' },
    'regulated': { name: 'HIPAA / DORA / PCI-DSS v4.0.1 / RBI Control Architecture', costMult: 1.30, wksAdd: 2, sla: '< 15-Min P1 SRE Escalation • Multi-Region HA Target' }
  };

  const QUOTE_ENGAGEMENTS = {
    'milestone': { name: 'Fixed Milestone Scope', costMult: 1.0, note: '3-Phase Contractual Acceptance Gates' },
    'pod': { name: 'Dedicated Engineering Pod', costMult: 0.95, note: 'Monthly Retainer & Scalable SRE Mesh' },
    'advisory': { name: 'Principal Architecture Advisory', costMult: 0.55, note: 'Bi-Weekly Sprint & Design Reviews' }
  };

  const QUOTE_SERVICE_FEATURES = {
    'cloud': [
      { key: 'feat-cloud-multiregion', title: 'Active-Active Multi-Region DR', desc: 'Cross-region Aurora / CockroachDB replication (RPO < 5s, RTO < 45s)', inr: 120000, usd: 1500, wks: 2, accent: '--accent-purple' },
      { key: 'feat-cloud-karpenter', title: 'Karpenter Autonomous FinOps Scaling', desc: 'Spot/Graviton4 instance weighting and dynamic node bin-packing (-28% spend)', inr: 85000, usd: 1100, wks: 1, accent: '--accent-emerald' },
      { key: 'feat-cloud-iac', title: 'Crossplane & OpenTofu Codified IaC', desc: 'Codified Kubernetes-native infrastructure control planes', inr: 95000, usd: 1200, wks: 1.5, accent: '--accent-cyan' },
      { key: 'feat-cloud-transit', title: 'Transit Gateway & DirectConnect Mesh', desc: 'Dedicated low-latency interconnects with strict routing tables', inr: 80000, usd: 1000, wks: 1, accent: '--accent-gold' },
      { key: 'feat-cloud-ephemeral', title: 'Ephemeral Dynamic Staging Environments', desc: 'Automated per-PR namespace spin-up and teardown in CI', inr: 70000, usd: 900, wks: 1, accent: '--accent-purple' },
      { key: 'feat-cloud-otel', title: 'OpenTelemetry Distributed P99 Tracing', desc: 'eBPF metrics, distributed context propagation & Grafana', inr: 70000, usd: 900, wks: 1, accent: '--accent-cyan' }
    ],
    'devops-sre': [
      { key: 'feat-sre-argocd', title: 'ArgoCD Enterprise Multi-Cluster GitOps', desc: 'Declarative continuous reconciliation with automated canary rollback', inr: 90000, usd: 1150, wks: 1.5, accent: '--accent-purple' },
      { key: 'feat-sre-ebpf', title: 'Cilium eBPF CNI & WireGuard Mesh', desc: 'Kernel-level network policy enforcement and transparent pod encryption', inr: 95000, usd: 1200, wks: 1.5, accent: '--accent-cyan' },
      { key: 'feat-sre-pagerduty', title: '< 15-Min P1 SLA PagerDuty & Runbook Automation', desc: 'Automated alert triage & escalating P1 incident paging mesh', inr: 75000, usd: 950, wks: 1, accent: '--accent-emerald' },
      { key: 'feat-sre-chaos', title: 'Chaos Mesh & Failure Injection Testing', desc: 'Automated pod termination, AZ failure, and network latency drills', inr: 85000, usd: 1100, wks: 1, accent: '--accent-gold' },
      { key: 'feat-sre-karpenter', title: 'Karpenter JIT Node Provisioning', desc: 'Instant cluster auto-scaling with zero warm pool over-provisioning', inr: 80000, usd: 1000, wks: 1, accent: '--accent-purple' },
      { key: 'feat-sre-grafana', title: 'Unified Grafana LGTM Observability Stack', desc: 'Loki, Grafana, Tempo, and Mimir full-stack distributed telemetry', inr: 70000, usd: 900, wks: 1, accent: '--accent-cyan' }
    ],
    'cybersecurity': [
      { key: 'feat-sec-spire', title: 'SPIFFE/SPIRE Cryptographic Workload Identity', desc: 'Short-lived X.509 SVID attestation eliminating static cloud API keys', inr: 110000, usd: 1400, wks: 1.5, accent: '--accent-purple' },
      { key: 'feat-sec-vault', title: 'HashiCorp Vault Dynamic Secrets', desc: '15-minute ephemeral database credential leases with auto-revocation', inr: 85000, usd: 1100, wks: 1, accent: '--accent-emerald' },
      { key: 'feat-sec-soar', title: 'Automated SOAR Incident Containment', desc: '<5-min automated IP quarantine, IAM session revoke & packet dump', inr: 95000, usd: 1200, wks: 1.5, accent: '--accent-cyan' },
      { key: 'feat-sec-tetragon', title: 'Tetragon eBPF Real-Time Kernel Security', desc: 'In-kernel syscall auditing, namespace isolation & exploit prevention', inr: 100000, usd: 1250, wks: 1.5, accent: '--accent-gold' },
      { key: 'feat-sec-mfa', title: 'FIDO2 / WebAuthn Hardware MFA Enforcement', desc: 'Phishing-resistant zero-trust access gateway for engineers & admin portals', inr: 75000, usd: 950, wks: 1, accent: '--accent-purple' },
      { key: 'feat-sec-redteam', title: 'Automated Red-Team Breach Simulation', desc: 'Continuous attack-path validation against MITRE ATT&CK enterprise matrices', inr: 105000, usd: 1300, wks: 1.5, accent: '--accent-emerald' }
    ],
    'data-engineering': [
      { key: 'feat-data-debezium', title: 'Debezium Minimal-Lock CDC Streaming', desc: 'Real-time change data capture from OLTP databases into Kafka with minimal lock contention', inr: 95000, usd: 1200, wks: 1.5, accent: '--accent-purple' },
      { key: 'feat-data-iceberg', title: 'Apache Iceberg Lakehouse Architecture', desc: 'ACID transactions, schema evolution, and time travel over S3/GCS parquet', inr: 120000, usd: 1500, wks: 2, accent: '--accent-cyan' },
      { key: 'feat-data-kafka', title: 'Kafka & Apache Flink Stream Processing', desc: 'Sub-second event streaming fabric with sliding-window stateful analytics', inr: 115000, usd: 1450, wks: 2, accent: '--accent-emerald' },
      { key: 'feat-data-clickhouse', title: 'ClickHouse Real-Time Sub-Second OLAP', desc: 'Lightning-fast analytical query engine operating at multi-petabyte scale', inr: 105000, usd: 1300, wks: 1.5, accent: '--accent-gold' },
      { key: 'feat-data-quality', title: 'Great Expectations & dbt Data Quality Gates', desc: 'Automated data contract validation with blocking anomaly alerts in CI/CD', inr: 75000, usd: 950, wks: 1, accent: '--accent-purple' },
      { key: 'feat-data-lineage', title: 'OpenLineage & Marquez Automated Governance', desc: 'End-to-end dataset lineage and column-level provenance tracking', inr: 70000, usd: 900, wks: 1, accent: '--accent-cyan' }
    ],
    'ai-agents': [
      { key: 'feat-ai-rag', title: 'Milvus/Qdrant Hybrid Dense-Sparse Vector RAG', desc: 'Sub-50ms vector similarity search with BM25 keyword reranking & chunking', inr: 125000, usd: 1600, wks: 2, accent: '--accent-purple' },
      { key: 'feat-ai-vllm', title: 'Sovereign vLLM / TensorRT-LLM Inference Mesh', desc: 'Self-hosted air-gapped GPU server cluster with continuous batching', inr: 130000, usd: 1650, wks: 2, accent: '--accent-cyan' },
      { key: 'feat-ai-firewall', title: 'Prompt Injection Firewall & PII Redaction', desc: 'In-line semantic defense guarding against jailbreaks and customer data leakage', inr: 95000, usd: 1200, wks: 1.5, accent: '--accent-emerald' },
      { key: 'feat-ai-langgraph', title: 'Multi-Agent LangGraph Stateful Orchestration', desc: 'Durable multi-agent loops with human-in-the-loop review checkpoints', inr: 115000, usd: 1450, wks: 2, accent: '--accent-gold' },
      { key: 'feat-ai-cache', title: 'Redis Vector Semantic Response Cache', desc: 'Reduces recurring LLM API token expenses by 45% via similarity caching', inr: 80000, usd: 1000, wks: 1, accent: '--accent-purple' },
      { key: 'feat-ai-eval', title: 'Ragas & TruLens Hallucination Evaluation Suite', desc: 'Automated CI regression harness scoring ground truth, faithfulness & relevance', inr: 75000, usd: 950, wks: 1, accent: '--accent-cyan' }
    ],
    'legacy-modernization': [
      { key: 'feat-leg-strangler', title: 'Strangler Fig Envoy Routing Proxy', desc: 'Granular canary traffic shifting from monolith to microservices with minimal cutover disruption', inr: 110000, usd: 1400, wks: 2, accent: '--accent-purple' },
      { key: 'feat-leg-cdc', title: 'Dual-Write Outbox CDC Replication', desc: 'Debezium-powered transactional outbox ensuring high durability during migration', inr: 105000, usd: 1350, wks: 2, accent: '--accent-cyan' },
      { key: 'feat-leg-ddd', title: 'Domain-Driven Bounded Context Extraction', desc: 'Decouples tangled monolithic databases into independent microservice models', inr: 120000, usd: 1500, wks: 2, accent: '--accent-emerald' },
      { key: 'feat-leg-pact', title: 'Pact Consumer-Driven Contract Testing', desc: 'Prevents breaking schema changes across newly decoupled squads and services', inr: 75000, usd: 950, wks: 1, accent: '--accent-gold' },
      { key: 'feat-leg-flyway', title: 'Flyway Versioned Database Migration Mesh', desc: 'Zero-lock automated database schema evolution and rollback pipelines', inr: 70000, usd: 900, wks: 1, accent: '--accent-purple' },
      { key: 'feat-leg-profiling', title: 'Continuous Async Profiler & Thread Dump Mesh', desc: 'Identifies blocking I/O, JVM memory leaks, and CPU hotspots in legacy code', inr: 70000, usd: 900, wks: 1, accent: '--accent-cyan' }
    ],
    'managed-infrastructure': [
      { key: 'feat-ops-hotline', title: '< 15-Minute P1 Critical Escalation SLA', desc: 'Direct escalation paging to senior SRE leads on active managed retainers', inr: 85000, usd: 1100, wks: 1, accent: '--accent-purple' },
      { key: 'feat-ops-selfheal', title: 'SRE Runbook Automation & Self-Healing Nodes', desc: 'Automated pod drain, node replacement, and service restart on health degradation', inr: 90000, usd: 1150, wks: 1.5, accent: '--accent-emerald' },
      { key: 'feat-ops-anomaly', title: 'Predictive Anomaly Detection on Metric Streams', desc: 'Machine learning metric monitors alerting prior to disk exhaustion or memory leaks', inr: 80000, usd: 1000, wks: 1, accent: '--accent-cyan' },
      { key: 'feat-ops-dr-drill', title: 'Automated Quarterly Disaster Recovery Drills', desc: 'Simulated AZ outage failover verification with RPO/RTO compliance reports', inr: 75000, usd: 950, wks: 1, accent: '--accent-gold' },
      { key: 'feat-ops-worm', title: 'Air-Gapped Immutable WORM Ransomware Backups', desc: 'Write-once read-many cloud snapshots isolated from primary IAM credentials', inr: 95000, usd: 1200, wks: 1.5, accent: '--accent-purple' },
      { key: 'feat-ops-dashboard', title: 'Executive Real-Time Uptime & SLA Portal', desc: 'Transparent customer-facing status page with automated webhook telemetry', inr: 65000, usd: 800, wks: 1, accent: '--accent-cyan' }
    ],
    'managed-hosting': [
      { key: 'feat-host-baremetal', title: 'Dedicated Single-Tenant Bare-Metal Hardware', desc: 'Zero hypervisor overhead, dedicated NUMA memory pinning, and raw CPU power', inr: 115000, usd: 1450, wks: 2, accent: '--accent-purple' },
      { key: 'feat-host-ddos', title: '100Gbps+ Layer 3/4/7 DDoS Scrubbing Shield', desc: 'Inline line-rate packet inspection mitigating volumetric attacks without latency', inr: 85000, usd: 1100, wks: 1, accent: '--accent-emerald' },
      { key: 'feat-host-sovereign', title: 'Sovereign In-Country Data Residency Pinning', desc: 'Guaranteed physical hosting strictly inside India (Mumbai/Pune) under Indian laws', inr: 80000, usd: 1000, wks: 1, accent: '--accent-cyan' },
      { key: 'feat-host-raid', title: 'Enterprise NVMe RAID-10 Storage Arrays', desc: 'Sub-microsecond IOPS for latency-sensitive financial and transactional engines', inr: 90000, usd: 1150, wks: 1, accent: '--accent-gold' },
      { key: 'feat-host-interconnect', title: 'Direct Cloud Interconnect & 10GbE Cross-Connect', desc: 'Private fiber cross-connect to AWS DirectConnect / Azure ExpressRoute', inr: 95000, usd: 1200, wks: 1.5, accent: '--accent-purple' },
      { key: 'feat-host-ipmi', title: 'Isolated Out-of-Band IPMI/KVM Enclave', desc: 'Hardware-level remote console access via dedicated encrypted VPN tunnel', inr: 70000, usd: 900, wks: 1, accent: '--accent-cyan' }
    ],
    'compliance-consulting': [
      { key: 'feat-comp-opa', title: 'OPA Gatekeeper & Kyverno In-Cluster Policies', desc: 'Blocks non-compliant Kubernetes manifests and unauthorized root containers at admission', inr: 95000, usd: 1200, wks: 1.5, accent: '--accent-purple' },
      { key: 'feat-comp-worm', title: 'Immutable WORM Cryptographic Audit Vault', desc: 'Append-only audit trail structured for RBI, DORA, and HIPAA control reviews', inr: 100000, usd: 1250, wks: 1.5, accent: '--accent-cyan' },
      { key: 'feat-comp-export', title: '1-Click SOC 2 & ISO 27001 Auditor Evidence Collector', desc: 'Automated CI scripts extracting configuration snapshots and access control proofs', inr: 85000, usd: 1100, wks: 1, accent: '--accent-emerald' },
      { key: 'feat-comp-custodian', title: 'Cloud Custodian Automated Policy Remediation', desc: 'Automatically revokes unencrypted S3 buckets, open security groups, and idle IAM keys', inr: 80000, usd: 1000, wks: 1, accent: '--accent-gold' },
      { key: 'feat-comp-vault', title: 'HashiCorp Vault Ephemeral Token Governance', desc: 'Eliminates permanent credentials with automated short-lived certificate rotation', inr: 85000, usd: 1100, wks: 1, accent: '--accent-purple' },
      { key: 'feat-comp-certin', title: 'CERT-In 6-Hour Security Disclosure Playbook', desc: 'Pre-configured incident response workflow meeting mandatory Indian statutory timelines', inr: 75000, usd: 950, wks: 1, accent: '--accent-cyan' }
    ],
    'digital-transformation': [
      { key: 'feat-dt-togaf', title: 'TOGAF 10 Enterprise Architecture Blueprint', desc: 'Formalized enterprise target-state reference model and transition roadmap', inr: 110000, usd: 1400, wks: 2, accent: '--accent-purple' },
      { key: 'feat-dt-discovery', title: 'Automated Dependency Discovery & Network Mapping', desc: 'Deep-scans on-prem infrastructure to uncover hidden API and database dependencies', inr: 95000, usd: 1200, wks: 1.5, accent: '--accent-cyan' },
      { key: 'feat-dt-landingzone', title: 'Multi-Account Landing Zone (Control Tower)', desc: 'Multi-account AWS/Azure governance structure with centralized billing and security SCPs', inr: 115000, usd: 1450, wks: 2, accent: '--accent-emerald' },
      { key: 'feat-dt-finops', title: 'FinOps Unit Economics & Showback Framework', desc: 'Attribution tagging attributing cloud compute expenditure to specific business lines', inr: 80000, usd: 1000, wks: 1, accent: '--accent-gold' },
      { key: 'feat-dt-rational', title: '6-Rs Application Portfolio Rationalization', desc: 'Systematic workload categorization (Rehost, Replatform, Refactor, Retain, Retire)', inr: 90000, usd: 1150, wks: 1.5, accent: '--accent-purple' },
      { key: 'feat-dt-sow', title: 'Milestone Acceptance Gate & Legal SOW Blueprint', desc: 'Clear technical milestone acceptance criteria protecting stakeholders from scope creep', inr: 70000, usd: 900, wks: 1, accent: '--accent-cyan' }
    ],
    'quality-engineering': [
      { key: 'feat-qa-playwright', title: 'Playwright Parallel Cross-Browser HIL Test Mesh', desc: '500+ end-to-end tests executed concurrently in under 4 minutes with video artifacts', inr: 85000, usd: 1100, wks: 1.5, accent: '--accent-purple' },
      { key: 'feat-qa-k6', title: 'K6 Distributed Load & Stress Simulation Mesh', desc: 'Simulates 100,000 concurrent peak users to validate autoscaling and DB connection pools', inr: 90000, usd: 1150, wks: 1.5, accent: '--accent-cyan' },
      { key: 'feat-qa-contract', title: 'Pact Consumer-Driven Contract Verification', desc: 'Validates API backward compatibility across independently deployed squads', inr: 75000, usd: 950, wks: 1, accent: '--accent-emerald' },
      { key: 'feat-qa-visual', title: 'AI Visual Regression Pixel-Diffing Pipeline', desc: 'Catches accidental styling regressions across 12 responsive mobile/desktop viewports', inr: 70000, usd: 900, wks: 1, accent: '--accent-gold' },
      { key: 'feat-qa-a11y', title: 'WCAG 2.2 AA Automated Accessibility Gate', desc: 'Axe-core automated accessibility barrier detection integrated into every pull request', inr: 65000, usd: 800, wks: 1, accent: '--accent-purple' },
      { key: 'feat-qa-testcontainers', title: 'Testcontainers Ephemeral Integration Harness', desc: 'Runs disposable real Kafka, Postgres, and Redis containers for deterministic testing', inr: 75000, usd: 950, wks: 1, accent: '--accent-cyan' }
    ],
    'api-integration': [
      { key: 'feat-api-envoy', title: 'Envoy / Kong High-Throughput API Gateway', desc: 'Sub-5ms gateway routing with circuit breaking, canary branching, and TLS termination', inr: 95000, usd: 1200, wks: 1.5, accent: '--accent-purple' },
      { key: 'feat-api-grpc', title: 'gRPC & Protocol Buffers Binary Serialization', desc: '10x faster internal service-to-service communication with strong schema typing', inr: 90000, usd: 1150, wks: 1.5, accent: '--accent-cyan' },
      { key: 'feat-api-ratelimit', title: 'Redis Distributed Token-Bucket Rate Limiter', desc: 'Granular DDoS mitigation and tier-based quota throttling per tenant API key', inr: 75000, usd: 950, wks: 1, accent: '--accent-emerald' },
      { key: 'feat-api-oauth', title: 'OAuth 2.1 & OIDC Token Mesh with mTLS', desc: 'Cryptographically verified JWT token exchange with zero-trust inter-service trust', inr: 95000, usd: 1200, wks: 1.5, accent: '--accent-gold' },
      { key: 'feat-api-codegen', title: 'OpenAPI 3.1 & SDK Automated Code Generation', desc: 'Automatically generates fully-typed client SDKs for TypeScript, Python, and Go', inr: 70000, usd: 900, wks: 1, accent: '--accent-purple' },
      { key: 'feat-api-graphql', title: 'Apollo Federation / GraphQL Supergraph', desc: 'Unified API schema orchestrating requests across independent backend services', inr: 90000, usd: 1150, wks: 1.5, accent: '--accent-cyan' }
    ],
    'edge-iot': [
      { key: 'feat-iot-tpm', title: 'Hardware TPM 2.0 Cryptographic Attestation', desc: 'Binds edge device identity and cryptographic tokens to the physical silicon chip', inr: 120000, usd: 1500, wks: 2, accent: '--accent-purple' },
      { key: 'feat-iot-mqtt', title: 'Mutual-TLS MQTT Enterprise Broker Mesh', desc: 'High-concurrency TLS 1.3 message broker handling 250,000+ simultaneous connected devices', inr: 95000, usd: 1200, wks: 1.5, accent: '--accent-cyan' },
      { key: 'feat-iot-offline', title: 'Offline-First Local SQLite/DuckDB Sync', desc: 'Resilient local database storing telemetry during network outages with conflict-free sync', inr: 90000, usd: 1150, wks: 1.5, accent: '--accent-emerald' },
      { key: 'feat-iot-ota', title: 'A/B Dual-Partition Atomic OTA Updates', desc: 'Fail-safe firmware update mesh with automated rollback upon boot verification failure', inr: 110000, usd: 1400, wks: 2, accent: '--accent-gold' },
      { key: 'feat-iot-edge-ai', title: 'Edge AI Inference Engine (ONNX / TensorRT)', desc: 'Real-time on-device machine learning inference without requiring cloud connectivity', inr: 125000, usd: 1600, wks: 2, accent: '--accent-purple' },
      { key: 'feat-iot-compression', title: 'Binary Protocol Egress Compression', desc: 'Reduces recurring cellular SIM card data transfer expenses by up to 70%', inr: 75000, usd: 950, wks: 1, accent: '--accent-cyan' }
    ],
    'growth-engineering': [
      { key: 'feat-gw-cwv', title: 'Sub-1s Mobile LCP & Zero-CLS Performance Pipeline', desc: 'Critical CSS inlining, font-display swap, and priority asset prefetching', inr: 75000, usd: 950, wks: 1, accent: '--accent-purple' },
      { key: 'feat-gw-schema', title: 'Comprehensive Schema.org JSON-LD Knowledge Graph', desc: 'Rich structured data nesting for Organization, Services, FAQs, and Breadcrumbs', inr: 70000, usd: 900, wks: 1, accent: '--accent-cyan' },
      { key: 'feat-gw-workers', title: 'Cloudflare Workers Edge SSR & Geolocation Mesh', desc: 'Sub-50ms TTFB worldwide with localized content rendering at the edge network', inr: 85000, usd: 1100, wks: 1.5, accent: '--accent-emerald' },
      { key: 'feat-gw-images', title: 'Next-Gen AVIF/WebP Dynamic Image Pipeline', desc: 'Automated responsive srcset generation reducing asset payload size by 65%', inr: 65000, usd: 800, wks: 1, accent: '--accent-gold' },
      { key: 'feat-gw-analytics', title: 'Google Consent Mode v2 & Server-Side CAPI Mesh', desc: 'Privacy-compliant conversion tracking bypassing ad-blockers and cookie restrictions', inr: 75000, usd: 950, wks: 1, accent: '--accent-purple' },
      { key: 'feat-gw-isr', title: 'Incremental Static Regeneration (ISR) Web Mesh', desc: 'Instant static page delivery with background revalidation for dynamic content updates', inr: 85000, usd: 1100, wks: 1.5, accent: '--accent-cyan' }
    ],
    'specialized-apps': [
      { key: 'feat-app-crdt', title: 'Offline-First CRDT Data Synchronization', desc: 'Conflict-free replicated data types ensuring seamless offline editing across devices', inr: 115000, usd: 1450, wks: 2, accent: '--accent-purple' },
      { key: 'feat-app-biometric', title: 'Biometric WebAuthn & Secure Enclave Keys', desc: 'Hardware-backed biometric authentication (FaceID / Fingerprint) for mobile & web', inr: 80000, usd: 1000, wks: 1, accent: '--accent-cyan' },
      { key: 'feat-app-push', title: 'Real-Time WebSocket & Push Notification Mesh', desc: 'Low-latency bidirectional data delivery with automatic reconnection and fallback', inr: 75000, usd: 950, wks: 1, accent: '--accent-emerald' },
      { key: 'feat-app-mfe', title: 'Decoupled Micro-Frontend Architecture Shell', desc: 'Independent feature deployments across squads with shared atomic design system', inr: 95000, usd: 1200, wks: 1.5, accent: '--accent-gold' },
      { key: 'feat-app-cross', title: 'Cross-Platform React Native / Flutter Shared Core', desc: 'Over 85% shared business logic between iOS, Android, and Web applications', inr: 110000, usd: 1400, wks: 2, accent: '--accent-purple' },
      { key: 'feat-app-deeplink', title: 'Universal App Links & Deferred Routing Mesh', desc: 'Frictionless inbound deep linking with contextual parameter preservation', inr: 65000, usd: 800, wks: 1, accent: '--accent-cyan' }
    ],
    'platform-engineering': [
      { key: 'feat-idp-backstage', title: 'Spotify Backstage Service Catalog & Templates', desc: 'Centralized developer portal unifying APIs, documentation, and software catalog', inr: 120000, usd: 1500, wks: 2, accent: '--accent-purple' },
      { key: 'feat-idp-crossplane', title: 'Self-Service Cloud Infrastructure APIs via Crossplane', desc: 'Enables engineering teams to provision databases and storage through native Kubernetes CRDs', inr: 115000, usd: 1450, wks: 2, accent: '--accent-cyan' },
      { key: 'feat-idp-golden', title: '1-Click Golden Path Project Scaffolder', desc: 'Standardized service templates with security scanning, CI/CD, and Docker pre-configured', inr: 80000, usd: 1000, wks: 1, accent: '--accent-emerald' },
      { key: 'feat-idp-dora', title: 'DORA Metrics Telemetry & Deployment Insights', desc: 'Automated tracking of Lead Time, MTTR, Change Failure Rate, and Deployment Frequency', inr: 75000, usd: 950, wks: 1, accent: '--accent-gold' },
      { key: 'feat-idp-ephemeral', title: 'Automated Ephemeral PR Environments', desc: 'On-demand disposable Kubernetes environments created per pull request and destroyed on merge', inr: 90000, usd: 1150, wks: 1.5, accent: '--accent-purple' },
      { key: 'feat-idp-quotas', title: 'Role-Based Cloud Quotas & Spend Guardrails', desc: 'Automated budget enforcement preventing developer environments from exceeding cloud limits', inr: 70000, usd: 900, wks: 1, accent: '--accent-cyan' }
    ],
    'startup-engineering': [
      { key: 'feat-su-mvp', title: 'Fast-Track 3-Week Production MVP Architecture', desc: 'Production-ready cloud foundation built specifically for investor demos and pilot customers', inr: 85000, usd: 1100, wks: 1.5, accent: '--accent-purple' },
      { key: 'feat-su-turbo', title: 'Turbo-repo Modular TypeScript Monorepo', desc: 'High-velocity code sharing between frontend, backend, and mobile with fast build caching', inr: 70000, usd: 900, wks: 1, accent: '--accent-cyan' },
      { key: 'feat-su-billing', title: 'Stripe & Razorpay Multi-Currency Subscription Billing', desc: 'SaaS recurring subscription billing with automated invoice webhooks and customer portal', inr: 75000, usd: 950, wks: 1, accent: '--accent-emerald' },
      { key: 'feat-su-analytics', title: 'PostHog & Mixpanel Behavioral Event Funnel', desc: 'User telemetry, conversion funnels, session replays, and feature flag management', inr: 65000, usd: 800, wks: 1, accent: '--accent-gold' },
      { key: 'feat-su-serverless', title: 'Serverless Autoscaling Backend on Edge/Knative', desc: 'On-demand serverless compute scaling dynamically to match traffic spikes', inr: 80000, usd: 1000, wks: 1, accent: '--accent-purple' },
      { key: 'feat-su-cicd', title: 'GitHub Actions Automated Deployments & Preview URLs', desc: 'Fully automated testing, linting, and branch preview deployments on every git commit', inr: 65000, usd: 800, wks: 1, accent: '--accent-cyan' }
    ]
  };
  QUOTE_SERVICE_FEATURES['security'] = QUOTE_SERVICE_FEATURES['cybersecurity'];

  // Overlay dynamic pricing & granular features from build.py EXPEDITE_CATALOG
  if (Array.isArray(CAT.services)) {
    CAT.services.forEach(s => {
      if (!s.slug) return;
      QUOTE_SERVICES[s.slug] = {
        name: s.title,
        baseINR: s.baseINR || 450000,
        baseUSD: s.baseUSD || 5500,
        baseWks: s.baseWks || 6,
        squad: s.squad || '1 Principal Architect + 2 Senior Engineers'
      };
      if (Array.isArray(s.features) && s.features.length) {
        QUOTE_SERVICE_FEATURES[s.slug] = s.features;
      }
    });
    QUOTE_SERVICES['cybersecurity'] = QUOTE_SERVICES['security'];
    QUOTE_SERVICE_FEATURES['cybersecurity'] = QUOTE_SERVICE_FEATURES['security'];
  }

  // Build unified lookup map for all features
  const ALL_QUOTE_FEATURES = {};
  Object.keys(QUOTE_SERVICE_FEATURES).forEach(srv => {
    QUOTE_SERVICE_FEATURES[srv].forEach(feat => {
      ALL_QUOTE_FEATURES[feat.key] = {
        name: feat.title + (feat.desc ? ` (${feat.desc})` : ''),
        title: feat.title,
        desc: feat.desc,
        inr: feat.inr,
        usd: feat.usd,
        wks: feat.wks
      };
      ALL_QUOTE_FEATURES[feat.key.replace('feat-', '')] = ALL_QUOTE_FEATURES[feat.key];
    });
  });

  // Backward compatibility aliases
  ALL_QUOTE_FEATURES['feat-multiregion'] = ALL_QUOTE_FEATURES['feat-cloud-multiregion'];
  ALL_QUOTE_FEATURES['feat-finops'] = ALL_QUOTE_FEATURES['feat-cloud-karpenter'];
  ALL_QUOTE_FEATURES['feat-cdc'] = ALL_QUOTE_FEATURES['feat-leg-cdc'] || ALL_QUOTE_FEATURES['feat-data-debezium'];
  ALL_QUOTE_FEATURES['feat-spire'] = ALL_QUOTE_FEATURES['feat-sec-spire'];
  ALL_QUOTE_FEATURES['feat-vault'] = ALL_QUOTE_FEATURES['feat-sec-vault'];
  ALL_QUOTE_FEATURES['feat-kafka'] = ALL_QUOTE_FEATURES['feat-data-kafka'];
  ALL_QUOTE_FEATURES['feat-hil-qa'] = ALL_QUOTE_FEATURES['feat-qa-playwright'];
  ALL_QUOTE_FEATURES['feat-otel'] = ALL_QUOTE_FEATURES['feat-cloud-otel'];

  const QUOTE_FEATURES = ALL_QUOTE_FEATURES;

  // Dynamic Renderer for Section 5: Granular Architectural Add-Ons
  function renderQuoteFeatures(serviceKey, preselectedKeys = []) {
    const gridEl = document.getElementById('quote-features-grid');
    const tagEl = document.getElementById('quote-features-domain-tag');
    if (!gridEl) return;

    const srvKey = serviceKey || (document.getElementById('quote-service') ? document.getElementById('quote-service').value : 'cloud') || 'cloud';
    const srvInfo = QUOTE_SERVICES[srvKey] || QUOTE_SERVICES['cloud'];
    const indSelect = document.getElementById('quote-industry');
    const indName = indSelect ? (INDUSTRIES[indSelect.value] || 'Enterprise') : 'Enterprise';
    const scaleSelect = document.getElementById('quote-scale');
    const scaleName = scaleSelect ? (QUOTE_SCALES[scaleSelect.value]?.name || 'Scope') : 'Scope';

    if (tagEl && srvInfo) {
      tagEl.innerText = `Tailored to ${srvInfo.name} · ${indName} · ${scaleName}`;
    }

    const features = QUOTE_SERVICE_FEATURES[srvKey] || QUOTE_SERVICE_FEATURES['cloud'] || [];

    gridEl.innerHTML = features.map(feat => {
      const isChecked = preselectedKeys.some(k => {
        if (!k) return false;
        const cleanK = k.toLowerCase().replace('quote-', '').replace('feat-', '');
        const cleanFeatKey = feat.key.toLowerCase().replace('feat-', '');
        return cleanK === cleanFeatKey || cleanFeatKey.endsWith(cleanK);
      });
      const checkedAttr = isChecked ? 'checked' : '';
      return `
        <label class="calc-lever-item">
          <input type="checkbox" id="${feat.key}" class="quote-feature-cb calc-checkbox" data-key="${feat.key}" ${checkedAttr}>
          <div>
            <strong class="text-purple">${feat.title}</strong>
            <div class="calc-lever-desc">${feat.desc} &bull; +${feat.wks}W</div>
          </div>
        </label>
      `;
    }).join('');

    // Attach change listeners to freshly created checkboxes
    const cbs = (gridEl.querySelectorAll ? gridEl.querySelectorAll('.quote-feature-cb') : document.querySelectorAll('.quote-feature-cb')) || [];
    cbs.forEach(cb => {
      cb.addEventListener('change', updateQuoteBuilder);
    });
  }

  function updateQuoteBuilder() {
    const srvSelect = document.getElementById('quote-service');
    const scaleSelect = document.getElementById('quote-scale');
    const compSelect = document.getElementById('quote-compliance');
    const engSelect = document.getElementById('quote-engagement');

    if (!srvSelect || !scaleSelect) return;

    const srvKey = srvSelect.value || 'cloud';
    const scaleKey = scaleSelect.value || 'medium';
    const compKey = compSelect ? compSelect.value : 'standard';
    const engKey = engSelect ? engSelect.value : 'milestone';

    const service = QUOTE_SERVICES[srvKey] || QUOTE_SERVICES['cloud'];
    const scale = QUOTE_SCALES[scaleKey] || QUOTE_SCALES['medium'];
    const compliance = QUOTE_COMPLIANCE[compKey] || QUOTE_COMPLIANCE['standard'];
    const engagement = QUOTE_ENGAGEMENTS[engKey] || QUOTE_ENGAGEMENTS['milestone'];

    // Base cost calculation
    const baseRate = convertByCurrency(service.baseINR, service.baseUSD, currentCurrency);
    let baseline = baseRate * scale.costMult * compliance.costMult * engagement.costMult;

    // Feature toggles - calculates only currently active/rendered checkboxes
    let featCost = 0;
    let featWks = 0;
    const selectedFeatNames = [];

    document.querySelectorAll('.quote-feature-cb:checked').forEach(cb => {
      const key = cb.getAttribute('data-key') || cb.id;
      const feat = ALL_QUOTE_FEATURES[key] || ALL_QUOTE_FEATURES[key.replace('quote-', '')] || ALL_QUOTE_FEATURES[key.replace('feat-', '')];
      if (feat) {
        featCost += convertByCurrency(feat.inr, feat.usd, currentCurrency);
        featWks += feat.wks;
        selectedFeatNames.push(feat.title || feat.name);
      }
    });

    const totalCalculated = baseline + featCost;
    const lowEst = Math.round(totalCalculated * 0.90);
    const highEst = Math.round(totalCalculated * 1.25);
    const costRangeStr = `${formatCurrency(lowEst, currentCurrency)} – ${formatCurrency(highEst, currentCurrency)}`;

    // Duration calculation
    let minWks = Math.round(scale.minWks + (featWks * 0.35));
    let maxWks = Math.round(scale.maxWks + compliance.wksAdd + (featWks * 0.8));
    if (minWks >= maxWks) maxWks = minWks + 2;
    const durationStr = `${minWks}–${maxWks} Weeks`;

    // Squad calculation
    const squadStr = service.squad + scale.squadSuffix;

    // SLA
    const slaStr = compliance.sla;

    // DOM Updates
    const badgeEl = document.getElementById('quote-tier-badge');
    if (badgeEl) badgeEl.innerText = scale.badge;

    const costVal = document.getElementById('quote-cost-val');
    if (costVal) costVal.innerText = costRangeStr;

    const durVal = document.getElementById('quote-duration-val');
    if (durVal) durVal.innerText = durationStr;

    const squadVal = document.getElementById('quote-squad-val');
    if (squadVal) squadVal.innerText = squadStr;

    const slaVal = document.getElementById('quote-sla-val');
    if (slaVal) slaVal.innerText = slaStr;

    // 3-Phase Delivery Schedule breakdown
    const phasesBox = document.getElementById('quote-phases-content');
    if (phasesBox) {
      let p1Duration = scale.p1;
      let p2Duration = scale.p2;
      let p3Duration = scale.p3;

      if (scaleKey === 'small') {
        p1Duration = 'Week 1';
        p2Duration = 'Weeks 2–3';
        p3Duration = 'Week 4';
      } else if (scaleKey === 'hyperscale') {
        p1Duration = 'Weeks 1–4';
        p2Duration = 'Weeks 5–16';
        p3Duration = 'Weeks 17–24+';
      }

      phasesBox.innerHTML = `
        <div class="calc-phase-card border-left-purple">
            <div class="text-xs font-bold text-purple uppercase">Phase 1: Inception &amp; Gap Analysis</div>
            <div class="text-base font-bold text-heading my-xs">${p1Duration}</div>
            <p class="text-sm text-muted m-0 line-normal">VPC baseline auditing, threat modeling, IaC blueprints, and contractual milestone gates.</p>
        </div>
        <div class="calc-phase-card border-left-cyan">
            <div class="text-xs font-bold text-cyan uppercase">Phase 2: Core Engineering &amp; Decoupling</div>
            <div class="text-base font-bold text-heading my-xs">${p2Duration}</div>
            <p class="text-sm text-muted m-0 line-normal">Microservices decoupling, streaming fabrics, zero-trust attestation, and automated test pipelines.</p>
        </div>
        <div class="calc-phase-card border-left-emerald">
            <div class="text-xs font-bold text-emerald uppercase">Phase 3: Staged Canary Cutover</div>
            <div class="text-base font-bold text-heading my-xs">${p3Duration}</div>
            <p class="text-sm text-muted m-0 line-normal">Shadow traffic validation, failover verification tests, and operational handover.</p>
        </div>
      `;
    }

    // Selected scope summary list
    const summaryList = document.getElementById('quote-summary-list');
    if (summaryList) {
      let items = [
        `<strong>Primary Service:</strong> ${service.name}`,
        `<strong>Operating Scope:</strong> ${scale.name}`,
        `<strong>Compliance Guardrail:</strong> ${compliance.name}`,
        `<strong>Delivery Model:</strong> ${engagement.name} (${engagement.note})`
      ];
      if (selectedFeatNames.length > 0) {
        items.push(`<strong>Architectural Add-Ons:</strong> ${selectedFeatNames.join('; ')}`);
      } else {
        items.push(`<strong>Architectural Add-Ons:</strong> Standard baseline architecture`);
      }
      summaryList.innerHTML = items.map(it => `<li>${it}</li>`).join('');
    }

    // Outbound WhatsApp link
    const waBtn = document.getElementById('quote-whatsapp-btn');
    if (waBtn) {
      const waMsg = encodeURIComponent(
        `Hi Expedite Informatics Architecture Team,\n\n` +
        `We configured our scope via your Enterprise Quote Builder:\n` +
        `* Service Pillar: ${service.name}\n` +
        `* Scope Sizing: ${scale.name}\n` +
        `* Compliance Level: ${compliance.name}\n` +
        `* Commercial Model: ${engagement.name}\n` +
        `* Add-On Features: ${selectedFeatNames.join(', ') || 'Standard Baseline'}\n` +
        `* Estimated Timeline: ${durationStr}\n` +
        `* Investment Range: ${costRangeStr}\n` +
        `* Squad Composition: ${squadStr}\n\n` +
        `We would like to review this with a Principal Architect.`
      );
      waBtn.href = `https://wa.me/917276122228?text=${waMsg}`;
    }

    // Outbound Email link
    const emailBtn = document.getElementById('quote-email-btn');
    if (emailBtn) {
      const emailSub = encodeURIComponent(`Architecture Scope & SOW Request: ${service.name} (${scale.name})`);
      const emailBody = encodeURIComponent(
        `Expedite Informatics Engineering Team,\n\n` +
        `We configured the following scope on your Enterprise Quote Builder:\n\n` +
        `• Service Practice: ${service.name}\n` +
        `• Scale Tier: ${scale.name}\n` +
        `• Compliance Standard: ${compliance.name}\n` +
        `• Engagement Model: ${engagement.name}\n` +
        `• Architectural Add-Ons: ${selectedFeatNames.join(', ') || 'None (Standard Baseline)'}\n` +
        `• Target Timeline: ${durationStr}\n` +
        `• Projected Investment: ${costRangeStr}\n` +
        `• Squad Mix: ${squadStr}\n` +
        `• Contractual SLA: ${compliance.sla}\n\n` +
        `Please coordinate an architecture discovery call with a Principal Architect.\n\n` +
        `Organization Name:\n` +
        `Contact Person:\n` +
        `Preferred Timeline:\n`
      );
      emailBtn.href = `mailto:contact@expediteinformatics.com?subject=${emailSub}&body=${emailBody}`;
    }

    // Store active quote context so Lead Modal inherits exact modeled parameters
    window.expediteActiveEstimate = {
      domain: srvKey,
      serviceSlug: srvKey,
      label: `${service.name} • ${costRangeStr} (${durationStr})`,
      summary:
        `Quote Builder Scope:\n` +
        `• Service Practice: ${service.name}\n` +
        `• Operating Scope: ${scale.name} (${durationStr})\n` +
        `• Compliance Standard: ${compliance.name}\n` +
        `• Commercial Model: ${engagement.name}\n` +
        `• Projected Investment: ${costRangeStr}\n` +
        `• Architectural Add-Ons: ${selectedFeatNames.join(', ') || 'Standard Baseline'}`
    };
  }

  // Parse Inbound URL Parameters for Pre-filling Calculators & Diagnostics
  function applyUrlParams() {
    try {
      const params = new URLSearchParams(window.location.search);
      const srvParam = params.get('service') || params.get('practice');
      const indParam = params.get('industry');
      const scaleParam = params.get('scale') || params.get('tier');
      const compParam = params.get('compliance');
      const engParam = params.get('engagement') || params.get('model');
      const featsParam = params.get('features');
      const currParam = params.get('curr') || params.get('currency');

      const upperCurr = currParam ? currParam.toUpperCase() : '';
      if (upperCurr && CURRENCY_RATES[upperCurr]) {
        setCurrency(upperCurr);
      }

      if (indParam) {
        ['diag-industry', 'dp-industry', 'quote-industry'].forEach(selId => {
          const selEl = document.getElementById(selId);
          if (selEl) {
            for (let opt of selEl.options) {
              if (opt.value.toLowerCase() === indParam.toLowerCase()) {
                selEl.value = opt.value;
                break;
              }
            }
          }
        });
      }

      if (srvParam) {
        const normalizedSrv = srvParam.toLowerCase() === 'cybersecurity' ? 'security' : srvParam.toLowerCase();
        const srvEl = document.getElementById('quote-service');
        if (srvEl) {
          for (let opt of srvEl.options) {
            const ov = opt.value.toLowerCase();
            if (ov === normalizedSrv || ov === srvParam.toLowerCase() || ov.includes(normalizedSrv)) {
              srvEl.value = opt.value;
              break;
            }
          }
        }
        const diagAnxEl = document.getElementById('diag-anxiety');
        if (diagAnxEl) {
          const srvToAnx = {
            'cloud': 'cloud-waste',
            'security': 'cyber-compliance',
            'cybersecurity': 'cyber-compliance',
            'data-engineering': 'data-silos',
            'ai-agents': 'ai-hallucination',
            'legacy-modernization': 'legacy-monolith',
            'digital-transformation': 'legacy-monolith',
            'devops-sre': 'platform-friction',
            'platform-engineering': 'platform-friction',
            'edge-iot': 'edge-latency',
            'managed-infrastructure': 'disaster-downtime',
            'managed-hosting': 'disaster-downtime',
            'growth-engineering': 'digital-invisibility',
            'specialized-apps': 'fintech-clearing',
            'quality-engineering': 'platform-friction',
            'api-integration': 'data-silos',
            'startup-engineering': 'digital-invisibility'
          };
          const mappedAnx = srvToAnx[normalizedSrv];
          if (mappedAnx) diagAnxEl.value = mappedAnx;
        }
      }

      if (scaleParam) {
        const scaleEl = document.getElementById('quote-scale');
        if (scaleEl) {
          for (let opt of scaleEl.options) {
            if (opt.value.toLowerCase() === scaleParam.toLowerCase()) {
              scaleEl.value = opt.value;
              break;
            }
          }
        }
      }

      if (compParam) {
        const compEl = document.getElementById('quote-compliance');
        if (compEl) {
          for (let opt of compEl.options) {
            if (opt.value.toLowerCase() === compParam.toLowerCase() || opt.value.toLowerCase().includes(compParam.toLowerCase())) {
              compEl.value = opt.value;
              break;
            }
          }
        }
      }

      if (engParam) {
        const engEl = document.getElementById('quote-engagement');
        if (engEl) {
          for (let opt of engEl.options) {
            if (opt.value.toLowerCase() === engParam.toLowerCase()) {
              engEl.value = opt.value;
              break;
            }
          }
        }
      }

      const activeSrv = (document.getElementById('quote-service') || {}).value || 'cloud';
      const preselectedFeats = featsParam ? featsParam.split(',').map(s => s.trim()) : [];
      renderQuoteFeatures(activeSrv, preselectedFeats);
    } catch (e) {
      console.warn('Error reading URL parameters for Quote Builder:', e);
    }
  }

  // Universal Location Currency Synchronizer (Zero Manual Toggle)
  function syncFinOpsSliderBounds(curr) {
    const rate = CURRENCY_RATES[curr] || CURRENCY_RATES.USD;
    const slider = document.getElementById('finops-spend-slider');
    const minL = document.getElementById('finops-min-label');
    const midL = document.getElementById('finops-mid-label');
    const maxL = document.getElementById('finops-max-label');

    if (slider) {
      const minV = rate.spend_min || 1200;
      const maxV = rate.spend_max || 120000;
      const stepV = rate.spend_step || 1000;
      const defV = rate.spend_default || 12000;
      const midV = curr === 'INR' ? 5000000 : Math.round((maxV / 2) / 1000) * 1000;
      slider.min = String(minV);
      slider.max = String(maxV);
      slider.step = String(stepV);
      slider.value = String(defV);
      if (minL) minL.innerText = formatCurrency(minV, curr);
      if (midL) midL.innerText = formatCurrency(midV, curr);
      if (maxL) maxL.innerText = formatCurrency(maxV, curr);
    }
  }

  function setCurrency(curr) {
    const resolved = CURRENCY_RATES[curr] ? curr : detectDefaultCurrency();
    currentCurrency = resolved;
    syncFinOpsSliderBounds(resolved);

    // Recalculate all tools in the active location currency
    updateDiagnostic();
    updateFinOps();
    updateMigration();
    updateDigitalPresence();
    updateQuoteBuilder();
  }

  // Tab Switcher
  function initTabSwitcher() {
    const tabBtns = document.querySelectorAll('.tools-tab-btn');
    if (!tabBtns.length) return;

    tabBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        tabBtns.forEach(b => {
          b.classList.remove('active');
          b.style.color = 'var(--text-muted)';
          b.style.borderBottom = '3px solid transparent';
        });
        this.classList.add('active');
        this.style.color = 'var(--accent-purple)';
        this.style.borderBottom = '3px solid var(--accent-purple)';

        const toolName = this.getAttribute('data-tool');
        document.querySelectorAll('.tool-panel').forEach(p => p.style.display = 'none');
        const targetPanel = document.getElementById(`panel-${toolName}`);
        if (targetPanel) targetPanel.style.display = 'block';
      });
    });
  }

  // FinOps Preset Spend Buttons
  function initCurrencyToggles() {
    const presetBtns = document.querySelectorAll('.finops-preset-btn');
    presetBtns.forEach(btn => {
      btn.addEventListener('click', function (e) {
        const target = (e && (e.currentTarget || e.target)) || this || btn;
        const slider = document.getElementById('finops-spend-slider');
        if (!slider) return;
        const spendInr = parseFloat(target.getAttribute('data-spend-inr') || '1000000');
        const spendUsd = parseFloat(target.getAttribute('data-spend-usd') || '12000');
        slider.value = String(convertByCurrency(spendInr, spendUsd, currentCurrency));
        updateFinOps();
      });
    });
  }

  // Copy Action Plan Helper
  window.copyDiagnosticPlan = function () {
    const anxietySelect = document.getElementById('diag-anxiety');
    const indSelect = document.getElementById('diag-industry');
    const anxietyKey = anxietySelect ? anxietySelect.value : 'cloud-waste';
    const indKey = indSelect ? indSelect.value : 'finance';
    const data = ANXIETIES[anxietyKey] || ANXIETIES['cloud-waste'];
    const indLabel = INDUSTRIES[indKey] || 'Enterprise';

    const textToCopy =
      `=======================================================\n` +
      `EXPEDITE INFORMATICS ARCHITECTURE DIAGNOSTIC & REMEDIATION PLAN\n` +
      `Industry: ${indLabel}\n` +
      `Risk Focus: ${data.lacuna.split(':')[0]}\n` +
      `=======================================================\n\n` +
      `1. IDENTIFIED ARCHITECTURAL BOTTLENECK & ROOT CAUSE:\n` +
      `${data.lacuna}\n` +
      `${data.rootCause}\n\n` +
      `2. PRESCRIBED IT SOLUTION:\n` +
      `${data.serviceTitle} (${data.serviceSpec})\n` +
      `${data.serviceDesc}\n\n` +
      `3. 12-24 MONTH PREDICTIVE TRAJECTORY:\n` +
      `Status Quo Inaction: ${data.inactionTitle} - ${data.inactionDesc}\n` +
      `Remediated Target: ${data.remedyTitle} - ${data.remedyDesc}\n\n` +
      `4. FUTURE STEPS ROADMAP:\n` +
      `* ${data.p1Title}: ${data.p1Desc}\n` +
      `* ${data.p2Title}: ${data.p2Desc}\n` +
      `* ${data.p3Title}: ${data.p3Desc}\n\n` +
      `5. DELIVERY TIMELINES & VELOCITY FACTORS:\n` +
      `* Standard Delivery Milestones: Phase 1 Triage (1–3W) | Phase 2 Decoupling (4–8W) | Phase 3 Full Mesh (8–12W)\n` +
      `* Key Velocity Factors: Architectural debt density, privileged IAM turnaround SLAs, regulatory compliance audits (CERT-In / DPDP / HIPAA), and CAB review cadences.\n\n` +
      `Contact: Principal Architect (+91 72761 22228) | https://expediteinformatics.com\n` +
      `=======================================================`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(textToCopy).then(() => {
        const copyBtn = document.getElementById('diag-copy-btn');
        if (copyBtn) {
          const originalText = copyBtn.innerText;
          copyBtn.innerText = 'Copied to Clipboard!';
          copyBtn.style.borderColor = 'var(--accent-emerald)';
          copyBtn.style.color = 'var(--accent-emerald)';
          setTimeout(() => {
            copyBtn.innerText = originalText;
            copyBtn.style.borderColor = '';
            copyBtn.style.color = '';
          }, 3000);
        }
      });
    }
  };

  // Executive PDF Exporter
  window.exportToolPDF = async function (toolType) {
    const timestamp = new Date().toISOString();
    const dateFormatted = new Date().toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });

    let docTitle = 'Executive Engineering Report';
    let toolBadge = 'Architecture Assessment';
    let summaryHtml = '';
    let rawContent = `EXPEDITE INFORMATICS EXECUTIVE ASSESSMENT\nType: ${toolType}\nTimestamp: ${timestamp}\n`;

    if (toolType === 'diagnostic') {
      docTitle = 'Strategic Architecture & SLA Risk Diagnostic Report';
      toolBadge = 'Enterprise Architecture & SLA Risk Audit';
      const ind = (document.getElementById('diag-industry') || {}).value || 'finance';
      const scale = (document.getElementById('diag-scale') || {}).value || 'midmarket';
      const anxiety = (document.getElementById('diag-anxiety') || {}).value || 'cloud-waste';
      const infra = (document.getElementById('diag-infra') || {}).value || 'monolith';

      const scoreBadge = (document.getElementById('diag-risk-badge') || {}).innerText || 'Critical Risk: 78/100 Exposure';
      const domainText = (document.getElementById('diag-industry-badge') || {}).innerText || '';
      const paybackText = (document.getElementById('diag-payback-val') || {}).innerText || '';
      const lacuna = (document.getElementById('diag-lacuna-text') || {}).innerText || '';
      const remedyTitle = (document.getElementById('diag-pred-remedy') || {}).innerText || '';
      const remedyDesc = (document.getElementById('diag-pred-remedy-desc') || {}).innerText || '';
      const inactionTitle = (document.getElementById('diag-pred-inaction') || {}).innerText || '';
      const inactionDesc = (document.getElementById('diag-pred-inaction-desc') || {}).innerText || '';
      const p1Title = (document.getElementById('diag-step1-title') || {}).innerText || 'Phase 1: Audit';
      const p1Desc = (document.getElementById('diag-step1-desc') || {}).innerText || '';
      const p2Title = (document.getElementById('diag-step2-title') || {}).innerText || 'Phase 2: Transition';
      const p2Desc = (document.getElementById('diag-step2-desc') || {}).innerText || '';
      const p3Title = (document.getElementById('diag-step3-title') || {}).innerText || 'Phase 3: Governance';
      const p3Desc = (document.getElementById('diag-step3-desc') || {}).innerText || '';
      const totalInv = (document.getElementById('cost-total') || {}).innerText || '';
      const annualSav = (document.getElementById('cost-savings-est') || {}).innerText || '';

      const activeDiagFeats = [];
      document.querySelectorAll('.diag-feature-cb:checked').forEach(cb => {
        const parent = cb.closest('label');
        if (parent) {
          const strong = parent.querySelector('strong');
          if (strong) activeDiagFeats.push(strong.innerText.trim());
        }
      });

      rawContent += `Industry: ${ind} | Scale: ${scale} | Focus: ${anxiety} | Infra: ${infra} | Status: ${scoreBadge} | Investment: ${totalInv}`;

      summaryHtml = `
        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-label">Assessment Status</div>
            <div class="kpi-val" style="font-size:16px; color:#f59e0b;">${scoreBadge}</div>
            <div class="kpi-sub">${domainText}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Remediation Payback</div>
            <div class="kpi-val" style="color:#10b981;">${paybackText}</div>
            <div class="kpi-sub">Scale: ${scale} tier</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Target Architecture Investment</div>
            <div class="kpi-val" style="color:#6366f1;">${totalInv}</div>
            <div class="kpi-sub">Est. Savings: ${annualSav}</div>
          </div>
        </div>
        <div class="section-box">
          <h3>1. Architectural Bottleneck &amp; Exposure Audit</h3>
          <p>${lacuna}</p>
        </div>
        <div class="section-box" style="border-top-color: #6d28d9;">
          <h3>2. Active Remediation Safeguards</h3>
          ${activeDiagFeats.length > 0 ? `<ul style="margin:0; padding-left:18px;">${activeDiagFeats.map(f => `<li><strong>${f}</strong></li>`).join('')}</ul>` : `<p>Standard baseline remediation selected.</p>`}
        </div>
        <div class="section-box">
          <h3>3. Modernization &amp; Remediation Strategy</h3>
          <h4>${remedyTitle}</h4>
          <p>${remedyDesc}</p>
        </div>
        <div class="section-box" style="border-top-color: #ef4444;">
          <h3>4. 12-24 Month Predictive Impact of Inaction</h3>
          <h4>${inactionTitle}</h4>
          <p>${inactionDesc}</p>
        </div>
        <div class="section-box" style="border-top-color: #10b981;">
          <h3>5. 3-Phase Execution Roadmap</h3>
          <p><strong>${p1Title}:</strong> ${p1Desc}</p>
          <p style="margin-top:6px;"><strong>${p2Title}:</strong> ${p2Desc}</p>
          <p style="margin-top:6px;"><strong>${p3Title}:</strong> ${p3Desc}</p>
        </div>
        <div class="section-box" style="border-top-color: #8b5cf6;">
          <h3>6. General Delivery Timelines &amp; Velocity Factors</h3>
          <p><strong>Standard Delivery Milestones:</strong> Phase 1 Triage &amp; Quarantine (1–3 Weeks) &bull; Phase 2 Core Decoupling (4–8 Weeks) &bull; Phase 3 Full Mesh Governance (8–12 Weeks)</p>
          <p style="margin-top:6px;"><strong>Key Velocity Factors:</strong> Architectural debt density, privileged IAM access turnaround SLAs, regulatory compliance audits (CERT-In / DPDP / HIPAA), and CAB review frequency.</p>
        </div>
      `;
    } else if (toolType === 'finops') {
      docTitle = 'Cloud FinOps Cost Optimization & ROI Assessment';
      toolBadge = 'FinOps & Compute Governance Audit';
      const spend = (document.getElementById('finops-spend-slider') || {}).value || '1000000';
      const monthlySavings = (document.getElementById('finops-monthly-savings') || {}).innerText || '₹2,84,000';
      const annualSavings = (document.getElementById('finops-annual-savings') || {}).innerText || '₹34,08,000';
      const payback = (document.getElementById('finops-payback-days') || {}).innerText || '45 Days';
      const computeBk = (document.getElementById('finops-breakdown-compute') || {}).innerText || '';

      const activeFinopsLevers = [];
      document.querySelectorAll('.finops-lever-cb:checked').forEach(cb => {
        const parent = cb.closest('label');
        if (parent) {
          const strong = parent.querySelector('strong');
          if (strong) activeFinopsLevers.push(strong.innerText.trim());
        }
      });

      rawContent += `Spend: ${spend} | Monthly Savings: ${monthlySavings} | Annual: ${annualSavings} | Payback: ${payback}`;

      summaryHtml = `
        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-label">Baseline Spend</div>
            <div class="kpi-val" style="font-size:18px;">${formatCurrency(Number(spend), currentCurrency)} / mo</div>
            <div class="kpi-sub">Pre-optimization infrastructure</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Target Monthly Savings</div>
            <div class="kpi-val" style="color:#10b981;">${monthlySavings}</div>
            <div class="kpi-sub">Dynamic multi-vector reduction</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Annualized Capital Saved</div>
            <div class="kpi-val" style="color:#6366f1;">${annualSavings}</div>
            <div class="kpi-sub">Payback: ${payback}</div>
          </div>
        </div>
        <div class="section-box" style="border-top-color: #06b6d4;">
          <h3>1. Selected FinOps Optimization Vectors</h3>
          ${activeFinopsLevers.length > 0 ? `<ul style="margin:0; padding-left:18px;">${activeFinopsLevers.map(l => `<li><strong>${l}</strong></li>`).join('')}</ul>` : `<p>Baseline right-sizing</p>`}
        </div>
        <div class="section-box">
          <h3>2. Optimization Breakdown</h3>
          <ul>
            <li><strong>Compute Consolidation:</strong> Autonomous bin-packing and spot/savings plan orchestration (${computeBk}).</li>
            <li><strong>Idle Provisioning Reclamation:</strong> Continuous discovery of orphaned EBS volumes, idle ALB listeners, and unattached static IPs.</li>
            <li><strong>Unit Cost Telemetry:</strong> Real-time cost allocation tags mapped directly to product features and microservice endpoints.</li>
          </ul>
        </div>
        <div class="section-box" style="border-top-color: #06b6d4;">
          <h3>3. Implementation Timelines &amp; Savings Realization Factors</h3>
          <p><strong>Standard Delivery Windows:</strong> Phase 1 Audit &amp; Quick Wins (1–2 Weeks) &bull; Phase 2 Karpenter Bin-Packing (3–5 Weeks) &bull; Phase 3 Multi-Account Governance (6–8 Weeks)</p>
          <p style="margin-top:6px;"><strong>Savings Realization Factors:</strong> Active 1-year or 3-year RI/Savings Plan commitments, stateful vs stateless workload ratio, multi-account organizational hierarchy, and engineering tagging adoption.</p>
        </div>
      `;
    } else if (toolType === 'migration') {
      docTitle = 'Enterprise Cloud Migration & Transition Roadmap';
      toolBadge = 'Workload Modernization Feasibility';
      const weeks = (document.getElementById('mig-duration-val') || {}).innerText || '10–12 Weeks';
      const cost = (document.getElementById('mig-cost-val') || {}).innerText || '₹14,50,000';
      const squad = (document.getElementById('mig-squad-val') || {}).innerText || '3 Cloud SREs + 2 Architects';
      const safeguard = (document.getElementById('mig-safeguard-val') || {}).innerText || 'RPO < 5s Cross-Region, RTO < 45s';

      const activeMigFeats = [];
      document.querySelectorAll('.mig-feature-cb:checked').forEach(cb => {
        const parent = cb.closest('label');
        if (parent) {
          const strong = parent.querySelector('strong');
          if (strong) activeMigFeats.push(strong.innerText.trim());
        }
      });

      rawContent += `Timeline: ${weeks} | Cost: ${cost} | Squad: ${squad} | Safeguard: ${safeguard}`;

      summaryHtml = `
        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-label">Target Delivery Timeline</div>
            <div class="kpi-val" style="color:#6366f1;">${weeks}</div>
            <div class="kpi-sub">Phase 1-4 Staged Canary Cutover</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Estimated Transition Cost</div>
            <div class="kpi-val" style="color:#10b981;">${cost}</div>
            <div class="kpi-sub">Fixed milestone scope</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Dedicated Engineering Squad</div>
            <div class="kpi-val" style="font-size:15px; color:#0f172a;">${squad}</div>
            <div class="kpi-sub">Full-lifecycle transition pod</div>
          </div>
        </div>
        <div class="section-box">
          <h3>1. Staged Cutover Safeguard &amp; Target SLA</h3>
          <p>${safeguard}</p>
        </div>
        <div class="section-box" style="border-top-color: #10b981;">
          <h3>2. Selected Cutover Safeguards &amp; Architecture Levers</h3>
          ${activeMigFeats.length > 0 ? `<ul style="margin:0; padding-left:18px;">${activeMigFeats.map(f => `<li><strong>${f}</strong></li>`).join('')}</ul>` : `<p>Standard cutover baseline</p>`}
        </div>
        <div class="section-box" style="border-top-color: #eab308;">
          <h3>3. Delivery Timeline Bands &amp; Cutover Velocity Factors</h3>
          <p><strong>Standard Delivery Timeline Bands:</strong> Sprint Modernization (3–5 Weeks) &bull; Mid-Market Core (6–10 Weeks) &bull; Enterprise Platform (10–14 Weeks) &bull; Tier-1 Distributed Mesh (14–20+ Weeks)</p>
          <p style="margin-top:6px;"><strong>Critical Cutover Velocity Factors:</strong> Multi-terabyte database sharding &amp; CDC lag, zero-downtime shadow testing requirements (+2–3W), monolithic coupling, data residency compliance (RBI/HIPAA), and client UAT sign-off speed.</p>
        </div>
      `;
    } else if (toolType === 'digital-presence' || toolType === 'dp') {
      docTitle = 'Web Performance, Core Web Vitals & Technical Architecture';
      toolBadge = 'Search & Web Performance Health';
      const score = (document.getElementById('dp-maturity-score') || {}).innerText || '75/100';
      const lcp = (document.getElementById('dp-target-lcp') || {}).innerText || '0.78s Target';
      const lift = (document.getElementById('dp-lead-lift') || {}).innerText || '+145% Lift';
      const cost = (document.getElementById('dp-cost-val') || {}).innerText || '₹4,00,000';

      const activeDpFeats = [];
      document.querySelectorAll('.dp-feature-cb:checked').forEach(cb => {
        const parent = cb.closest('label');
        if (parent) {
          const strong = parent.querySelector('strong');
          if (strong) activeDpFeats.push(strong.innerText.trim());
        }
      });

      rawContent += `Digital Maturity: ${score} | Target LCP: ${lcp} | Lift: ${lift} | Cost: ${cost}`;

      summaryHtml = `
        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-label">Digital Maturity Score</div>
            <div class="kpi-val" style="color:#10b981;">${score}</div>
            <div class="kpi-sub">CWV + Performance Aggregate</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Target Mobile LCP</div>
            <div class="kpi-val" style="color:#06b6d4;">${lcp}</div>
            <div class="kpi-sub">Sub-1s zero-layout shift</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Projected Influx Lift</div>
            <div class="kpi-val" style="color:#6366f1;">${lift}</div>
            <div class="kpi-sub">Investment: ${cost}</div>
          </div>
        </div>
        <div class="section-box" style="border-top-color: #8b5cf6;">
          <h3>1. Selected Technical Growth &amp; Performance Levers</h3>
          ${activeDpFeats.length > 0 ? `<ul style="margin:0; padding-left:18px;">${activeDpFeats.map(f => `<li><strong>${f}</strong></li>`).join('')}</ul>` : `<p>Standard SEO baseline</p>`}
        </div>
        <div class="section-box" style="border-top-color: #10b981;">
          <h3>2. Implementation Timelines &amp; Ranking Velocity Factors</h3>
          <p><strong>Standard Delivery Milestones:</strong> Phase 1 Speed &amp; CWV Pipelining (2–3 Weeks) &bull; Phase 2 Semantic Schema Knowledge Graph (3–5 Weeks) &bull; Phase 3 Conversion Bridges &amp; Edge (6–8 Weeks)</p>
          <p style="margin-top:6px;"><strong>Key Velocity Factors:</strong> CMS stack flexibility (SSG/SSR vs monolithic CMS), Anycast CDN edge worker capabilities, search engine crawl budget allocation, and technical E-E-A-T credentials.</p>
        </div>
      `;
    } else if (toolType === 'quote') {
      docTitle = 'Enterprise Architecture Scope of Work (SOW) & Investment Statement';
      toolBadge = 'Deterministic Engineering SOW & Scope Projection';

      const srvEl = document.getElementById('quote-service');
      const scaleEl = document.getElementById('quote-scale');
      const compEl = document.getElementById('quote-compliance');
      const engEl = document.getElementById('quote-engagement');

      const srvName = (srvEl && srvEl.options[srvEl.selectedIndex]) ? srvEl.options[srvEl.selectedIndex].text : 'Cloud & Platform Engineering';
      const scaleName = (scaleEl && scaleEl.options[scaleEl.selectedIndex]) ? scaleEl.options[scaleEl.selectedIndex].text : 'Mid-Market Core Platform';
      const compName = (compEl && compEl.options[compEl.selectedIndex]) ? compEl.options[compEl.selectedIndex].text : 'Standard Commercial Baseline';
      const engName = (engEl && engEl.options[engEl.selectedIndex]) ? engEl.options[engEl.selectedIndex].text : 'Fixed Milestone Scope';

      const costVal = (document.getElementById('quote-cost-val') || {}).innerText || '₹5,80,000 – ₹8,20,000';
      const durVal = (document.getElementById('quote-duration-val') || {}).innerText || '6–8 Weeks';
      const squadVal = (document.getElementById('quote-squad-val') || {}).innerText || '1 Principal Cloud Architect + 2 Senior SREs';
      const slaVal = (document.getElementById('quote-sla-val') || {}).innerText || '< 15-Min P1 SRE Escalation • Scoped Target';

      const activeFeats = [];
      document.querySelectorAll('.quote-feature-cb:checked').forEach(cb => {
        const key = cb.getAttribute('data-key') || cb.id;
        const feat = ALL_QUOTE_FEATURES[key] || ALL_QUOTE_FEATURES[key.replace('quote-', '')] || ALL_QUOTE_FEATURES[key.replace('feat-', '')];
        if (feat) {
          activeFeats.push(feat.desc ? `${feat.title} (${feat.desc})` : feat.title);
        } else {
          const parent = cb.closest('label');
          if (parent) {
            const strong = parent.querySelector('strong');
            if (strong) activeFeats.push(strong.innerText);
          }
        }
      });

      rawContent += `Service: ${srvName} | Scale: ${scaleName} | Compliance: ${compName} | Model: ${engName} | Range: ${costVal} | Duration: ${durVal}`;

      summaryHtml = `
        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-label">Investment Range</div>
            <div class="kpi-val" style="color:#6d28d9; font-size:17px;">${costVal}</div>
            <div class="kpi-sub">${engName.split('(')[0]}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Target Duration</div>
            <div class="kpi-val" style="color:#06b6d4; font-size:18px;">${durVal}</div>
            <div class="kpi-sub">3-Phase Milestone Schedule</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Delivery Team Model</div>
            <div class="kpi-val" style="color:#10b981; font-size:14px; line-height:1.3;">${squadVal}</div>
            <div class="kpi-sub">Principal-Led + Vetted Specialists</div>
          </div>
        </div>

        <div class="section-box" style="border-top-color:#6d28d9;">
          <h3>1. Configured Scope of Work &amp; Architecture Pillars</h3>
          <p><strong>Primary Practice Pillar:</strong> ${srvName}</p>
          <p><strong>Operating Scope &amp; Scale Tier:</strong> ${scaleName}</p>
          <p><strong>Compliance &amp; Governance Standard:</strong> ${compName}</p>
          <p><strong>Engagement Commercial Model:</strong> ${engName}</p>
          <p style="margin-top:6px;"><strong>SLA Commitment:</strong> ${slaVal}</p>
        </div>

        <div class="section-box" style="border-top-color:#06b6d4;">
          <h3>2. Selected High-Resilience Architectural Add-Ons</h3>
          ${activeFeats.length > 0 ? `<ul style="margin:0; padding-left:18px;">${activeFeats.map(f => `<li><strong>${f}</strong></li>`).join('')}</ul>` : `<p>Standard baseline architecture selected without specialized multi-region or streaming add-ons.</p>`}
        </div>

        <div class="section-box" style="border-top-color:#10b981;">
          <h3>3. 3-Phase Milestone Execution Schedule</h3>
          <p><strong>Phase 1: Inception, Architecture Review &amp; Threat Modeling:</strong> IaC foundation, threat vectors, VPC baseline setup, and milestone 1 sign-off.</p>
          <p style="margin-top:6px;"><strong>Phase 2: Core Decoupling, Services Implementation &amp; Mesh:</strong> Microservices decoupling, streaming pipelines, zero-trust cryptographic identities, and automated test passes.</p>
          <p style="margin-top:6px;"><strong>Phase 3: Shadow Traffic, Staged Cutover &amp; SRE Handover:</strong> Canary validation, failover testing, live DNS cutover, runbook documentation, and team enablement.</p>
        </div>

        <div class="section-box" style="border-top-color:#f59e0b;">
          <h3>4. Governance, Data Sovereignty &amp; Zero-VPC Safeguards</h3>
          <ul style="margin:0; padding-left:18px;">
            <li><strong>Zero-VPC Egress:</strong> Source code, secrets, and production telemetry remain strictly inside client-owned cloud VPC tenancies.</li>
            <li><strong>Bilateral Mutual NDA:</strong> Enforced prior to architecture diagram review and discovery interviews.</li>
            <li><strong>Milestone Acceptance Gates:</strong> Invoices billed strictly upon passing predefined technical test suites and milestone acceptance criteria. (Indicative baseline estimates only; final terms governed by executed SOW.)</li>
          </ul>
        </div>
      `;
    }

    const docHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${docTitle} - Expedite Informatics</title>
  <style>
    @page { size: A4; margin: 20mm; }
    body { font-family: 'Segoe UI', system-ui, -apple-system, sans-serif; color: #0f172a; padding: 40px; max-width: 800px; margin: 0 auto; line-height: 1.6; background: #ffffff; }
    .header { border-bottom: 3px solid #6d28d9; padding-bottom: 20px; margin-bottom: 30px; display: flex; justify-content: space-between; align-items: center; }
    .brand { font-size: 24px; font-weight: 800; color: #0f172a; letter-spacing: -0.5px; }
    .subtitle { color: #6d28d9; font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; }
    h1 { font-size: 22px; margin-bottom: 15px; color: #0f172a; text-align: center; }
    .section-title { font-size: 16px; font-weight: 700; color: #0f172a; margin-top: 25px; margin-bottom: 8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; }
    p { margin-bottom: 12px; font-size: 14px; color: #334155; }
    ul { padding-left: 20px; font-size: 14px; color: #334155; }
    li { margin-bottom: 6px; }
    .kpi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin: 24px 0; }
    .kpi-card { background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 4px; padding: 14px; text-align: center; }
    .kpi-label { font-size: 11px; color: #64748b; font-weight: 700; text-transform: uppercase; margin-bottom: 4px; }
    .kpi-val { font-size: 20px; font-weight: 800; color: #0f172a; margin-bottom: 2px; }
    .kpi-sub { font-size: 11px; color: #64748b; }
    .section-box { border-top: 4px solid #6d28d9; background: #f8fafc; padding: 14px 18px; border-radius: 4px; margin-bottom: 18px; border-left: 1px solid #e2e8f0; border-right: 1px solid #e2e8f0; border-bottom: 1px solid #e2e8f0; }
    .section-box h3 { margin: 0 0 8px 0; font-size: 15px; color: #0f172a; font-weight: 700; }
    .section-box h4 { margin: 0 0 6px 0; font-size: 13px; color: #334155; font-weight: 600; }
    .section-box p, .section-box ul { margin: 0; font-size: 13px; color: #475569; }
    .section-box li { margin-bottom: 4px; }
    .footer { margin-top: 40px; font-size: 11px; color: #64748b; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 15px; }
    @media print {
      body { padding: 0; }
      .no-print { display: none; }
    }
  </style>
</head>
<body>
  <div class="no-print" style="margin-bottom: 20px; text-align: right;">
    <button id="print-pdf-btn" type="button" style="background: #6d28d9; color: white; border: none; padding: 10px 20px; border-radius: 20px; font-weight: bold; cursor: pointer;">Print / Save as PDF</button>
  </div>

  <div class="header">
    <div>
      <div class="brand">${SITE_SHORT_BRAND}</div>
      <div class="subtitle">Enterprise Consulting &amp; Cloud Architecture</div>
    </div>
    <div style="text-align: right; font-size: 12px; color: #64748b;">
      <div><strong>Execution Date:</strong> ${dateFormatted}</div>
      <div><strong>Standard:</strong> ISO 27001 / SOC 2 Readiness</div>
    </div>
  </div>

  <h1>${docTitle}</h1>

  ${summaryHtml}

  <div class="section-box" style="border-top-color:#10b981;">
    <h3>Engineering Next Steps &amp; Solution Engagement</h3>
    <p>To schedule a deep-dive architecture review with a Principal Cloud Architect or request tailored IaC blueprints:</p>
    <ul style="margin-top:6px; padding-left:18px;">
      <li>Direct Line: ${SITE_PHONE}</li>
      <li>Architectural Inquiries: ${SITE_EMAIL}</li>
      <li>HQ: ${SITE_HQ_SHORT}</li>
    </ul>
  </div>


  <div class="footer">
    ${SITE_LEGAL_NAME} &copy; ${new Date().getFullYear()} &bull; ${SITE_HQ_SHORT} &bull; Confidential Executive Review Document
  </div>
</body>
</html>`;

    const printWin = window.open('', '_blank');
    if (printWin) {
      printWin.document.write(docHtml);
      printWin.document.close();
      const printBtn = printWin.document.getElementById('print-pdf-btn');
      if (printBtn) {
        printBtn.addEventListener('click', function () {
          printWin.focus();
          printWin.print();
        });
      }
    } else {
      const blob = new Blob([docHtml], { type: 'text/html' });
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `Expedite_${toolType}_Executive_Report.html`;
      document.body.appendChild(link);
      link.click();
      link.remove();
    }
  };

  // Event Handler Router for Delegation
  function handleDynamicEvent(e) {
    const id = e.target.id;
    if (!id) return;

    if (id === 'diag-anxiety' || id === 'diag-industry' || id === 'diag-infra') {
      const anx = document.getElementById('diag-anxiety') ? document.getElementById('diag-anxiety').value : 'cloud-waste';
      renderDiagFeatures(anx);
      updateDiagnostic();
    } else if (id.startsWith('diag-') || (e.target.classList && e.target.classList.contains('diag-feature-cb'))) {
      updateDiagnostic();
    } else if (id === 'finops-provider' || id === 'finops-workload') {
      const p = document.getElementById('finops-provider') ? document.getElementById('finops-provider').value : 'aws';
      const w = document.getElementById('finops-workload') ? document.getElementById('finops-workload').value : 'k8s';
      renderFinOpsLevers(p, w);
      updateFinOps();
    } else if (id.startsWith('finops-') || (e.target.classList && e.target.classList.contains('finops-lever-cb'))) {
      updateFinOps();
    } else if (id === 'mig-workload-type' || id === 'mig-dest' || id === 'mig-downtime') {
      const wt = document.getElementById('mig-workload-type') ? document.getElementById('mig-workload-type').value : 'monolith';
      const dt = document.getElementById('mig-downtime') ? document.getElementById('mig-downtime').value : 'zero';
      const dst = document.getElementById('mig-dest') ? document.getElementById('mig-dest').value : 'aws';
      renderMigrationFeatures(wt, dt, dst);
      updateMigration();
    } else if (id.startsWith('mig-') || (e.target.classList && e.target.classList.contains('mig-feature-cb'))) {
      updateMigration();
    } else if (id === 'dp-goal' || id === 'dp-industry' || id === 'dp-cwv-status' || id === 'dp-aeo-status') {
      const g = document.getElementById('dp-goal') ? document.getElementById('dp-goal').value : 'authority';
      const ind = document.getElementById('dp-industry') ? document.getElementById('dp-industry').value : 'finance';
      renderDpFeatures(g, ind);
      updateDigitalPresence();
    } else if (id.startsWith('dp-') || (e.target.classList && e.target.classList.contains('dp-feature-cb'))) {
      updateDigitalPresence();
    } else if (id === 'quote-service' || id === 'quote-industry' || id === 'quote-scale') {
      const srv = document.getElementById('quote-service') ? document.getElementById('quote-service').value : 'cloud';
      renderQuoteFeatures(srv);
      updateQuoteBuilder();
    } else if (id.startsWith('quote-') || (e.target.classList && e.target.classList.contains('quote-feature-cb'))) {
      updateQuoteBuilder();
    }
  }

  // Attach All Event Listeners (both 'change' and 'input' on all controls)
  function initToolsSuite() {
    initTabSwitcher();
    initCurrencyToggles();

    // 1. Diagnostic listeners (both 'change' and 'input')
    const diagInputs = ['diag-industry', 'diag-scale', 'diag-infra', 'diag-anxiety'];
    diagInputs.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        const handler = function () {
          if (id === 'diag-anxiety' || id === 'diag-industry' || id === 'diag-infra') {
            const val = document.getElementById('diag-anxiety') ? document.getElementById('diag-anxiety').value : 'cloud-waste';
            renderDiagFeatures(val);
          }
          updateDiagnostic();
        };
        el.addEventListener('change', handler);
        el.addEventListener('input', handler);
      }
    });

    // 2. FinOps listeners (both 'input' and 'change')
    const finopsInputs = ['finops-provider', 'finops-workload'];
    finopsInputs.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        const handler = function () {
          const p = document.getElementById('finops-provider') ? document.getElementById('finops-provider').value : 'aws';
          const w = document.getElementById('finops-workload') ? document.getElementById('finops-workload').value : 'k8s';
          renderFinOpsLevers(p, w);
          updateFinOps();
        };
        el.addEventListener('change', handler);
        el.addEventListener('input', handler);
      }
    });

    const finopsSlider = document.getElementById('finops-spend-slider');
    if (finopsSlider) {
      finopsSlider.addEventListener('input', updateFinOps);
      finopsSlider.addEventListener('change', updateFinOps);
    }

    // 3. Migration listeners (both 'change' and 'input')
    const migInputs = ['mig-workload-type', 'mig-dest', 'mig-workload-count', 'mig-database-size', 'mig-downtime'];
    migInputs.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        const handler = function () {
          if (id === 'mig-workload-type' || id === 'mig-dest' || id === 'mig-downtime') {
            const wt = document.getElementById('mig-workload-type') ? document.getElementById('mig-workload-type').value : 'monolith';
            const dt = document.getElementById('mig-downtime') ? document.getElementById('mig-downtime').value : 'zero';
            const dst = document.getElementById('mig-dest') ? document.getElementById('mig-dest').value : 'aws';
            renderMigrationFeatures(wt, dt, dst);
          }
          updateMigration();
        };
        el.addEventListener('change', handler);
        el.addEventListener('input', handler);
      }
    });

    // 4. Digital presence listeners (both 'change' and 'input')
    const dpInputs = ['dp-industry', 'dp-cwv-status', 'dp-aeo-status', 'dp-goal'];
    dpInputs.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        const handler = function () {
          if (id === 'dp-goal' || id === 'dp-industry' || id === 'dp-aeo-status') {
            const g = document.getElementById('dp-goal') ? document.getElementById('dp-goal').value : 'authority';
            const ind = document.getElementById('dp-industry') ? document.getElementById('dp-industry').value : 'finance';
            renderDpFeatures(g, ind);
          }
          updateDigitalPresence();
        };
        el.addEventListener('change', handler);
        el.addEventListener('input', handler);
      }
    });

    // 5. Quote Builder listeners (both 'change' and 'input')
    const quoteInputs = ['quote-service', 'quote-industry', 'quote-scale', 'quote-compliance', 'quote-engagement'];
    quoteInputs.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        const handler = function () {
          if (id === 'quote-service' || id === 'quote-industry' || id === 'quote-scale') {
            const srv = document.getElementById('quote-service') ? document.getElementById('quote-service').value : 'cloud';
            renderQuoteFeatures(srv);
          }
          updateQuoteBuilder();
        };
        el.addEventListener('change', handler);
        el.addEventListener('input', handler);
      }
    });

    // Global Event Delegation for dynamically inserted checkboxes and dropdowns
    document.addEventListener('change', handleDynamicEvent);
    document.addEventListener('input', handleDynamicEvent);

    // Apply URL deep-link parameters and auto-detected location bounds prior to initial renders
    applyUrlParams();
    syncFinOpsSliderBounds(currentCurrency);

    // Initial Renders for all 5 Tools
    const initDiagAnx = document.getElementById('diag-anxiety') ? document.getElementById('diag-anxiety').value : 'cloud-waste';
    renderDiagFeatures(initDiagAnx);
    updateDiagnostic();

    renderFinOpsLevers();
    updateFinOps();

    renderMigrationFeatures();
    updateMigration();

    renderDpFeatures();
    updateDigitalPresence();

    const paramsCheck = new URLSearchParams(window.location.search || '');
    if (!paramsCheck.get('features') && !paramsCheck.get('service') && !paramsCheck.get('practice')) {
      renderQuoteFeatures();
    }
    updateQuoteBuilder();
  }

  // Window exports for explicit global access
  window.renderDiagFeatures = renderDiagFeatures;
  window.updateDiagnostic = updateDiagnostic;
  window.renderFinOpsLevers = renderFinOpsLevers;
  window.updateFinOps = updateFinOps;
  window.renderMigrationFeatures = renderMigrationFeatures;
  window.updateMigration = updateMigration;
  window.renderDpFeatures = renderDpFeatures;
  window.updateDigitalPresence = updateDigitalPresence;
  window.renderQuoteFeatures = renderQuoteFeatures;
  window.updateQuoteBuilder = updateQuoteBuilder;
  window.setCurrency = setCurrency;

  // Initialize on DOMContentLoaded or immediately if ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initToolsSuite);
  } else {
    initToolsSuite();
  }
})();
