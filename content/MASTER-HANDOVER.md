# 🔥 DREAM NOVA — MASTER HANDOVER DOCUMENT
## Claude Code Handover Complet | Février 2026

---

## 🎯 TL;DR

Ce dossier `claude web projects` contient **l'intégralité de l'infrastructure Dream Nova** : 10 projets, 1200+ fichiers, prêts pour Claude Code. Chaque projet a 10 sous-dossiers avec 10+ fichiers fonctionnels.

---

## 📊 ÉTAT DES PROJETS (Février 2026)

| # | Projet | Stack | Avancement | Revenue Model | Priorité |
|---|--------|-------|------------|---------------|----------|
| 1 | **Ariel Kavkom** | HTML/Netlify/Web3Forms | 88% | Panneaux solaires - leads | 🔴 CRITICAL |
| 2 | **Barukh Sagit** | Next.js 16/Supabase/Vercel | 95% | Bijoux luxe - e-commerce | 🔴 CRITICAL |
| 3 | **Esther Ifrah** | Shopify/Next.js/Supabase | 85% | Livres Breslev - e-commerce | 🔴 CRITICAL |
| 4 | **Keren Rabbi Yisrael** | React 18/Vite/Express | ✅ 100% | Donations nonprofit (LIVE) | 🟢 DONE |
| 5 | **Shouk** | Next.js 14/FastAPI | Prototype | Marketplace fruits/légumes | 🟢 MEDIUM |
| 6 | **DreamNova Consult** | Next.js/Stripe/CRM | Active | Agence IA consulting | 🔴 CRITICAL |
| 7 | **Automate Everything** | Docker/Python/Bash | 70% | Infrastructure automation | 🟡 HIGH |
| 8 | **Claude Code** | System prompts/MCP/Rules | 90% | Handover documentation | 🔴 CRITICAL |
| 9 | **Cash Machine Roadmap** | Strategy/Financial MD | 80% | Business strategy | 🟡 HIGH |
| 10 | **Financement** | Grants/Investors/Legal | 60% | Funding pipeline | 🟡 HIGH |

---

## 🏗️ ARCHITECTURE PAR PROJET

### 1. ariel-kavkom/ (104 fichiers)
```
├── src/              # HTML pages (10 pages complètes)
├── assets/css/       # Stylesheets (10 fichiers CSS)
├── assets/js/        # JavaScript (10 scripts)
├── assets/images/    # Placeholders images
├── config/           # Netlify, Web3Forms, SEO
├── docs/             # Documentation complète
├── marketing/        # Google Ads, email, social
├── seo/              # Sitemap, schema.org, keywords
├── testing/          # Lighthouse, a11y, perf tests
└── deployment/       # Scripts deploy, rollback, monitoring
```

### 2. barukh-sagit/ (102 fichiers)
```
├── src/app/          # Next.js 16 App Router
├── src/components/   # React components (Header, Cart, Checkout...)
├── src/lib/          # Supabase, Stripe, i18n, hooks
├── supabase/         # Schema SQL, RLS, migrations, edge functions
├── public/           # PWA manifest, SW, favicons
├── config/           # Next.js, Tailwind, ESLint, Jest, Cypress
├── docs/             # Architecture, API ref, Stripe, SEO
├── marketing/        # Emails (abandon panier, welcome), Meta Pixel
├── scripts/          # Deploy, backup, optimize, seed
└── tests/            # Unit, integration, E2E tests
```
**Supabase ID:** `rhwthxmphohqdawglhfde`

### 3. esther-ifrah/ (102 fichiers)
```
├── src/app/          # Next.js pages
├── src/components/   # BookCard, ShopifyBuyButton, AuthorBio...
├── src/lib/          # Shopify API, Supabase, i18n
├── shopify/          # Theme config, collections, checkout
├── content/          # Catalogue livres Breslev, auteurs, blog
├── config/           # Next.js, Tailwind, Vercel
├── docs/             # Shopify setup, inventory, marketing plan
├── marketing/        # Emails, Google Shopping, WhatsApp
├── scripts/          # Sync Shopify, import books, SEO audit
└── tests/            # Components, API, E2E tests
```
**Supabase ID:** `bxnhuwfabturyayohpht`

### 4. keren-rabbi-yisrael/ (102 fichiers)
```
├── src/pages/        # React pages (Donate, Projects, Events...)
├── src/components/   # DonationForm, CurrencySelector, ProgressBar
├── src/lib/          # Stripe, validation, i18n (he/fr/en)
├── server/           # Express API, webhooks, receipt generator
├── config/           # Vite, Tailwind, Stripe products
├── docs/             # Tax receipts, compliance, donation flows
├── content/          # Projects JSON, team, testimonials, events
├── marketing/        # Donation receipts, Google Ads nonprofit
├── scripts/          # Export donors, generate receipts, backup
└── tests/            # Donation, Stripe, currency, E2E tests
```

### 5. shouk/ (102 fichiers)
```
├── frontend/app/     # Next.js 14 pages
├── frontend/components/ # ProductCard, VendorProfile, OrderTracker
├── frontend/lib/     # API client, geolocation, payment
├── backend/api/      # FastAPI routes (products, orders, delivery)
├── backend/models/   # SQLAlchemy models
├── config/           # Docker, Redis, Celery, Nginx
├── docs/             # API docs, vendor onboarding, delivery zones
├── database/         # Schema, migrations, indexes, functions
├── scripts/          # Deploy, seed data, Docker build
└── tests/            # Python pytest (products, orders, vendors)
```

### 6. dreamnova-consult/ (102 fichiers)
```
├── src/app/          # Next.js pages (landing page agence)
├── src/components/   # ServiceCard, PricingTable, AIDemo
├── src/lib/          # Stripe, CRM, analytics
├── templates/        # Diagnostic IA, proposal, retainer, SOW, NDA
├── services/         # 10 services JSON (diagnostic → custom dev)
├── config/           # Next.js, Stripe products, CRM config
├── docs/             # Sales playbook, service catalog, pricing
├── marketing/        # Cold outreach, LinkedIn, Google Ads
├── crm/              # Pipeline, lead scoring, email sequences
└── scripts/          # Generate proposal, send invoice, onboard
```

### 7. automate everything/ (166 fichiers)
```
├── docker/           # Dockerfiles (OpenClaw, Agent Zero, MemuBot)
├── scripts/          # Master setup, deploy, revenue, health check
├── cron-jobs/        # Revenue report, SEO audit, Shabbat shield
├── openclaw-skills/  # Stripe report, monitor, cart recovery, SEO
├── telegram-bot/     # Bot handlers, commands, notifications
├── monitoring/       # Uptime, Grafana, Prometheus, status page
├── email-sequences/  # Welcome, abandon, post-purchase, re-engage
├── backup-system/    # Supabase, Stripe, Shopify, S3 sync
├── seo/              # Meta gen, sitemap, structured data, tracker
└── stripe-setup/     # Setup scripts per projet, webhooks, sync
```

### 8. claude code/ (159 fichiers)
```
├── system-prompts/   # Prompts par client + master + ADHD protocol
├── handover-docs/    # Master handover, credentials, deployment
├── memory/           # CLAUDE.md, decisions, bugs, baselines
├── workflows/        # Deploy, bug fix, onboarding, emergency
├── agents/           # Code reviewer, SEO, deploy, monitoring
├── integrations/     # Vercel, Supabase, Stripe, Shopify, GitHub
├── mcp-configs/      # JSON configs pour chaque MCP server
├── rules/            # Code style, git, security, API standards
├── templates/        # Next.js, HTML, API, component templates
└── commands/         # Deploy, test, backup, build, health check
```

### 9. dream nova cash machine roadmap/ (133 fichiers)
```
├── phase-1-survival/        # Semaine 1-12, actions cash immédiates
├── phase-2-industrialization/ # Templates, scaling, Melea onboarding
├── phase-3-unicorn/         # DNBC MVP, TerraMind, funding, exit
├── client-projects/         # Status par client + pipeline
├── weekly-rhythm/           # Planning lundi-vendredi + KPIs
├── risk-management/         # Risk register, mitigation, contingency
├── financial-projections/   # Month 1-3, Q1, Year 1-3, cash flow
├── pricing-strategy/        # Tiers, value-based, competitor, SaaS
├── competitive-analysis/    # SWOT, competitors, market positioning
└── sales-playbook/          # ICP, scripts, objections, closing, CRM
```

### 10. dream nova financement/ (130 fichiers)
```
├── crowdfunding-jewcer/  # Campaign, rewards, video script
├── documentation/        # Registration, bank, osek murshe, IP
├── french-love-money/    # Pitch famille/amis, legal, tax benefits
├── tnufa-application/    # Application, business plan, milestones
├── financial-models/     # Revenue, costs, unit economics, valuation
├── investor-pitch/       # Deck outline, market size, traction, ask
├── grant-programs/       # Innovation Authority, EU, Jewish grants
├── tax-optimization/     # Israel/France tax benefits, R&D, VAT
├── legal-compliance/     # GDPR, privacy, consumer protection, AML
└── stripe-infrastructure/ # Atlas, payments, subscriptions, fraud
```

---

## 🔑 CREDENTIALS MAP (JAMAIS en clair)

| Service | Email | Usage |
|---------|-------|-------|
| Claude/Stripe | admin@holyrentals.com | Paiements, facturation |
| Gemini/Shopify | dreamaiultimate@gmail.com | E-commerce |
| Cursor/GitHub | codenolimits@gmail.com | Code, repos, CI/CD |
| Dream Nova Consult | dreamnovaultimate@gmail.com | Comms agence |

**⚠️ Tous les secrets dans `.env` uniquement. JAMAIS dans le code.**

---

## 🛠️ STACK TECHNIQUE

| Outil | Budget | Usage |
|-------|--------|-------|
| Claude Code Max | ~$100/m | Dev principal |
| Cursor Pro | ~$20/m | IDE + AI |
| Gemini Ultra | ~$20/m | Recherche, Shopify |
| Vercel Pro | ~$20/m | Hosting Next.js |
| Supabase Free x2 | $0 | Databases |
| Netlify Free | $0 | HTML sites |
| Stripe | Variable | Paiements |
| GitHub Free | $0 | Repos |
| **TOTAL** | **~$220/m** | |

---

## 📅 GUARDRAILS

- **Shabbat (Ven 13h → Sam 20:30 IST):** ZÉRO deploy production
- **Deep Work (08h-12h):** Mode chirurgical, zéro interruption
- **Mardi soir (19h-23h):** Torah study, pas de tâches complexes
- **Sport & Prière:** Non-négociable (infrastructure ADHD)

---

## 🚀 QUICK START CLAUDE CODE

```bash
# 1. Clone le repo
git clone https://github.com/CodeNoLimits/claude-web-projects.git

# 2. Naviguer
cd claude-web-projects

# 3. Voir la structure
find . -maxdepth 2 -type d | head -50

# 4. Commencer par le projet prioritaire
cd barukh-sagit && cat docs/HANDOVER.md
```

---

## 🕎 MISSION 63M$ HAFATSA RABBI NACHMAN

Tout ce travail sert la mission. Chaque euro gagné, chaque système automatisé, chaque client satisfait — c'est de l'infrastructure pour la Hafatsa. Na Nach Nachma Nachman MeUman!

---

*Généré le 13 Février 2026 | David DreamNova | Jérusalem*
*Co-authored with Claude Opus 4.6*
