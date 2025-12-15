# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 15 portfolio/case study website for SK Good Tech, built with React 19, TypeScript, Tailwind CSS 4, and Framer Motion for animations. The site uses the Next.js App Router and showcases client case studies with a content-driven architecture.

## Development Commands

```bash
# Development
npm run dev              # Start dev server with Turbopack

# Build
npm run build            # Production build with Turbopack

# Code Quality
npm run lint             # Run ESLint on all TS/TSX/JS/JSX files
npm run lint:fix         # Auto-fix ESLint issues
npm run format           # Run lint:fix + Prettier formatting
npm run format:commit    # Format code, stage changes, and commit
```

## Architecture

### Content Management System

The site uses a **file-based CMS** where case studies are stored as JSON files:

- **Location**: `src/app/content/cases/*.json`
- **Data Layer**: `src/app/data/cases.ts` provides three key functions:
  - `fetchAllCases()`: Reads all case JSON files from the cases directory
  - `fetchCaseBySlug(slug)`: Fetches a single case by its slug (filename without .json)
  - `getCaseSlugs()`: Returns all case slugs for static generation
- **Types**: All case-related types are defined in `src/app/types/index.tsx`

**Adding New Cases**: Create a new JSON file in `src/app/content/cases/` following the structure in `src/app/example.case.json`. The file structure includes:
- `slug`: Used for URL routing (must match filename without .json)
- `title`, `abstract`, `image`: Display metadata
- `client`: Object with `name` and `description`
- `details`: Object with `industry`, `year`, and `services` array
- `sections`: Array of objects with `title`, `content`, and optional `subpoints` array

### Project Structure

```
src/app/
├── cases/               # Case study pages (dynamic routes)
│   ├── [slug]/page.tsx  # Dynamic case page
│   └── page.tsx         # Cases listing page
├── components/          # Page-level components (Hero, Nav, Footer, etc.)
├── ui/                  # Reusable UI components organized by category
│   ├── buttons/         # Button components
│   ├── cases/           # Case-specific UI components
│   ├── cta/             # Call-to-action components
│   ├── images/          # Image wrapper components
│   ├── list/            # List components
│   └── assets/          # SVG assets and logos
├── Hooks/               # Custom React hooks (navScroll, usesIsActive)
├── utils/               # Utility functions (animations, text formatting)
├── data/                # Data fetching functions
├── types/               # TypeScript type definitions
└── content/             # JSON content files
    └── cases/           # Case study JSON files
```

### Key Design Patterns

1. **Component Organization**: UI components follow a barrel export pattern - each category has an `index.tsx` that re-exports all components from that directory.

2. **Type Definitions**: TypeScript interfaces follow the Interface Segregation Principle, with focused interfaces like `CaseBackgroundProps` and `CaseContentProps` split from the main `CaseDataProps`.

3. **File-based Routing**: Uses Next.js App Router with dynamic routes (`cases/[slug]`) for case studies.

4. **Animation System**: Framer Motion animations are centralized in `src/app/utils/globalAnimations.tsx`.

5. **Custom Hooks**:
   - `navScroll`: Navigation scroll behavior
   - `usesIsActive`: Active state detection (likely for navigation)

## Code Style

- **ESLint Config**: Flat config format (`eslint.config.js`) with TypeScript and Next.js plugins
- **Prettier**: Semi-colons enabled, double quotes, 2-space tabs, 80 char line width
- **Unused Variables**: Prefix with underscore (`_`) to ignore ESLint warnings
- **TypeScript**: Strict mode enabled, targets ES2017
- **Path Aliases**: Use `@/*` to reference `src/*`

## Font Configuration

The project uses two Google Fonts configured in `layout.tsx`:
- **IBM Plex Sans**: Weights 200, 400, 700 (CSS variable: `--font-ibm-plex-sans`)
- **Inter**: Weights 400, 500, 600, 700 (CSS variable: `--font-inter`)

---

## SK Good Tech AB — Company Expertise & Positioning

This section defines the **core expertise, positioning, and credibility signals** of SK Good Tech AB.
Use this as the **source of truth** when generating or updating website content, case studies, and marketing material.

### Company Positioning

SK Good Tech AB is a **specialist AI, Machine Learning, and Data Engineering consultancy** focused on delivering **production-grade systems** for complex, large-scale organisations.

We help companies move from:
- Experimental or fragmented ML → **reliable, scalable production systems**
- Slow iteration → **measurable, experiment-driven improvement**
- Disconnected data → **AI-ready platforms**
- Ad-hoc solutions → **long-term technical foundations**

**Target Audience:**
- Enterprise customers
- Scale-ups with complex data & AI needs
- Technical and non-technical decision-makers

**Tone:**
- Confident, precise, enterprise-grade, outcome-oriented
- No hype, no buzzwords without substance

### Core Areas of Expertise

#### 1. Machine Learning at Enterprise Scale

SK Good Tech AB designs, builds, and operates **machine learning systems used by millions of users**.

Capabilities include:
- End-to-end ML systems (training, evaluation, deployment, monitoring)
- Ranking, recommendation, and search relevance models
- NLP and language understanding models
- Model evaluation, debugging, and experimentation tooling
- Safe rollouts using large-scale A/B testing
- Performance, latency, and reliability optimisation

Experience includes improving search relevance across **global markets** and deploying ML systems handling **billions of requests per day**.

#### 2. Data Engineering & AI Foundations

We build **robust data platforms** that enable analytics, ML, and AI.

Capabilities include:
- Large-scale batch and streaming data pipelines
- Data modelling and transformations for analytics and ML
- Feature engineering and ML-ready datasets
- Data quality, validation, and observability
- Cloud-native data architectures

We specialise in turning fragmented, heterogeneous data into **trustworthy, production-grade data foundations**.

#### 3. Demand Forecasting, Procurement & Supply Chain AI

We apply AI and ML to **business-critical planning processes**, particularly in retail and commerce.

Capabilities include:
- Demand forecasting across regions, seasons, and product categories
- AI-driven decision support for procurement and inventory planning
- Integration of retail, e-commerce, and supply chain data
- Translating business planning needs into ML systems used in production

Our work supports **real operational decisions**, not just analytical dashboards.

#### 4. LLMs & Applied AI (Practical, Not Experimental)

We enable **LLM-powered workflows** grounded in reliable data.

Capabilities include:
- Integrating LLMs with structured enterprise data
- NLP pipelines for business use cases
- LLM-based analysis, exploration, and decision support
- Evaluation and safety considerations for LLM systems
- Building AI systems that complement existing ML pipelines

Focus is on **useful, production-ready AI**, not demos.

#### 5. Cloud-Native & Production Engineering

We design systems that are **meant to run in production**, at scale.

Capabilities include:
- Cloud-native architectures (GCP-focused)
- ML platforms and pipelines
- Monitoring, observability, and reliability
- Cost-aware system design
- Infrastructure that supports both ML and LLM workloads

### Enterprise Delivery & Ways of Working

SK Good Tech AB is experienced in working inside **large, complex organisations**.

Key strengths:
- Operating effectively in distributed, multi-time-zone teams
- Navigating undocumented or legacy systems
- Identifying ownership and dependencies across teams
- Strong communication with engineers, product, and business stakeholders
- High ownership and ability to deliver independently

We combine **deep technical expertise with strong people skills**.

### Credibility Signals

- Delivered ML improvements impacting **millions of users**
- Worked on systems handling **billions of requests per day**
- Achieved measurable improvements (e.g. **~2% sustained quality gains** at global scale)
- Built and operated ML systems in **regulated environments**
- Supported global retail, fintech, and telecom organisations

**Named Clients:**
- Global consumer technology companies
- H&M Group (retail & supply chain)
- Tink (fintech / open banking)
- Telecom operators

### Technology Stack (Representative)

**Cloud & Infrastructure:**
- Google Cloud Platform (GCP), Cloud Storage, IAM

**Data Engineering:**
- BigQuery, Apache Spark, dbt, Trino/Iceberg, Kafka

**Machine Learning & AI:**
- Python, TensorFlow, PyTorch, scikit-learn
- Feature engineering pipelines
- Time-series and forecasting models

**LLMs & NLP:**
- Large Language Models (LLMs)
- NLP pipelines
- LLM integration with structured data

### What SK Good Tech AB Is Not

- Not a body-shopping consultancy
- Not focused on prototypes without production
- Not a generic "AI hype" vendor

We focus on **systems that work, scale, and deliver measurable value**.

### Website Content Guidelines

When generating or updating website content:
- Instil confidence in technical and business decision-makers
- Clearly communicate enterprise-grade capability
- Emphasise production experience over experimentation
- Highlight real-world impact and scale
- Position SK Good Tech AB as a **trusted AI & ML partner**
