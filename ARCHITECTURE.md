# System Architecture - SME Financial Platform

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                          │
│                    (React Frontend - Port 80)                   │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │   Business   │  │  Financial   │  │  Assessment  │         │
│  │    Setup     │  │    Upload    │  │   Results    │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP/HTTPS
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        NGINX PROXY                              │
│                   (Reverse Proxy & SSL)                         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ Proxy Pass
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      BACKEND API LAYER                          │
│                   (Flask + Gunicorn - Port 5000)                │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │               REST API Endpoints                         │  │
│  │  • POST /businesses                                      │  │
│  │  • GET  /businesses                                      │  │
│  │  • POST /upload-financial-data                           │  │
│  │  • POST /assess-financial-health                         │  │
│  │  • GET  /assessments/:id                                 │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              │                                  │
│                              │                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │           Business Logic Layer                           │  │
│  │  • Data Validation                                       │  │
│  │  • File Processing (CSV/XLSX/PDF)                        │  │
│  │  • Financial Calculations                                │  │
│  │  • Analysis Orchestration                                │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                    │                      │
                    │                      │
                    ▼                      ▼
┌──────────────────────────┐  ┌──────────────────────────┐
│   DATABASE LAYER         │  │    AI ANALYSIS ENGINE    │
│   (PostgreSQL)           │  │   (Anthropic Claude)     │
│                          │  │                          │
│  ┌────────────────────┐  │  │  ┌────────────────────┐  │
│  │  Business Table    │  │  │  │  Claude Sonnet 4.5 │  │
│  │  • id              │  │  │  │                    │  │
│  │  • name            │  │  │  │  Analysis Types:   │  │
│  │  • industry        │  │  │  │  • Credit Scoring  │  │
│  │  • size            │  │  │  │  • Risk Assessment │  │
│  │  • created_at      │  │  │  │  • Cost Analysis   │  │
│  └────────────────────┘  │  │  │  • Forecasting     │  │
│                          │  │  │  • Benchmarking    │  │
│  ┌────────────────────┐  │  │  │  • Tax Optimization│  │
│  │ Assessment Table   │  │  │  └────────────────────┘  │
│  │  • id              │  │  │                          │
│  │  • business_id     │  │  │  Output: JSON Analysis   │
│  │  • financial_data  │  │  └──────────────────────────┘
│  │  • analysis_results│  │
│  │  • credit_score    │  │
│  │  • risk_level      │  │
│  │  • created_at      │  │
│  └────────────────────┘  │
└──────────────────────────┘
```

## Data Flow

```
1. User Input
   ↓
2. Frontend Validation
   ↓
3. API Request (POST /assess-financial-health)
   ↓
4. Backend Receives Request
   ↓
5. Validate Business Exists
   ↓
6. Process Financial Data
   ↓
7. Prepare AI Prompt with Context
   ↓
8. Send to Claude AI API
   ↓
9. Claude Analyzes Financial Data
   ↓
10. Receive JSON Analysis
    ↓
11. Parse and Validate Response
    ↓
12. Save to Database
    ↓
13. Return Results to Frontend
    ↓
14. Display in Dashboard & Assessment Views
```

## Component Interaction

```
Frontend Components:
┌─────────────────┐
│ BusinessSetup   │──┐
└─────────────────┘  │
                     │
┌─────────────────┐  │    API Calls
│FinancialUpload │──┼──────────────→  Flask Backend
└─────────────────┘  │
                     │
┌─────────────────┐  │
│   Dashboard     │──┤
└─────────────────┘  │
                     │
┌─────────────────┐  │
│AssessmentResults│──┘
└─────────────────┘
```

## File Upload Flow

```
User Uploads File (CSV/XLSX/PDF)
         ↓
Frontend: File Selection
         ↓
FormData with file + business_id
         ↓
POST /upload-financial-data
         ↓
Backend: Receive File
         ↓
Validate File Type & Size
         ↓
Save to uploads/ directory
         ↓
Process File:
├─ CSV  → pandas.read_csv()
├─ XLSX → pandas.read_excel()
└─ PDF  → Extract text/tables
         ↓
Convert to JSON format
         ↓
Return processed data
         ↓
Frontend: Review & Confirm
         ↓
Submit for Analysis
```

## AI Analysis Pipeline

```
Financial Data Input
         ↓
Build Structured Prompt:
├─ Business Context (industry, size)
├─ Financial Metrics
└─ Analysis Requirements
         ↓
Send to Claude API
         ↓
Claude Processing:
├─ Analyze Revenue Patterns
├─ Calculate Financial Ratios
├─ Assess Credit Worthiness
├─ Identify Risks
├─ Generate Recommendations
└─ Create Action Items
         ↓
Receive JSON Response
         ↓
Validate Response Structure
         ↓
Extract Key Metrics:
├─ Credit Score (0-100)
├─ Risk Level (Low/Medium/High)
├─ Recommendations
└─ Action Items
         ↓
Save to Database
         ↓
Return to Frontend
```

## Deployment Architecture

```
┌─────────────────────────────────────────┐
│         Cloud Provider                  │
│    (Render/Heroku/AWS/etc.)            │
│                                         │
│  ┌───────────────────────────────────┐  │
│  │  Container: Frontend              │  │
│  │  - Nginx                          │  │
│  │  - React Build Files              │  │
│  │  - Port: 80/443                   │  │
│  └───────────────────────────────────┘  │
│                                         │
│  ┌───────────────────────────────────┐  │
│  │  Container: Backend               │  │
│  │  - Flask App                      │  │
│  │  - Gunicorn                       │  │
│  │  - Python 3.11                    │  │
│  │  - Port: 5000                     │  │
│  └───────────────────────────────────┘  │
│                                         │
│  ┌───────────────────────────────────┐  │
│  │  Managed Database                 │  │
│  │  - PostgreSQL 15                  │  │
│  │  - Automatic Backups              │  │
│  │  - Port: 5432                     │  │
│  └───────────────────────────────────┘  │
│                                         │
└─────────────────────────────────────────┘
                 │
                 ▼
         External Services
         ┌────────────────┐
         │ Anthropic API  │
         │ (Claude AI)    │
         └────────────────┘
```

## Security Layers

```
┌─────────────────────────────────────────┐
│         Layer 1: Transport              │
│         - HTTPS/TLS 1.3                 │
│         - SSL Certificates              │
└─────────────────────────────────────────┘
                 ▼
┌─────────────────────────────────────────┐
│         Layer 2: Application            │
│         - CORS Configuration            │
│         - Input Validation              │
│         - File Type Checking            │
└─────────────────────────────────────────┘
                 ▼
┌─────────────────────────────────────────┐
│         Layer 3: Data                   │
│         - SQL Injection Prevention      │
│         - XSS Protection                │
│         - Data Encryption at Rest       │
└─────────────────────────────────────────┘
                 ▼
┌─────────────────────────────────────────┐
│         Layer 4: Environment            │
│         - Secrets Management            │
│         - Environment Variables         │
│         - API Key Protection            │
└─────────────────────────────────────────┘
```

## Scalability Model

```
Single Instance:
┌──────┐     ┌──────┐     ┌──────┐
│Client│────▶│Server│────▶│  DB  │
└──────┘     └──────┘     └──────┘

Horizontal Scaling:
                   ┌──────┐
              ┌───▶│Server│───┐
              │    └──────┘   │
┌──────┐    ┌──────┐          │    ┌──────┐
│Client│───▶│  LB  │          ├───▶│  DB  │
└──────┘    └──────┘          │    └──────┘
              │    ┌──────┐   │
              └───▶│Server│───┘
                   └──────┘

With Caching:
                   ┌──────┐
              ┌───▶│Server│───┐
              │    └──────┘   │
┌──────┐    ┌──────┐          │    ┌──────┐
│Client│───▶│  LB  │          ├───▶│  DB  │
└──────┘    └──────┘          │    └──────┘
              │    ┌──────┐   │         ▲
              └───▶│Server│───┘         │
                   └──────┘             │
                        │               │
                        ▼               │
                   ┌──────┐             │
                   │Redis │─────────────┘
                   │Cache │
                   └──────┘
```

---

## Technology Stack Summary

```
┌─────────────────────────────────────────┐
│           PRESENTATION LAYER            │
│                                         │
│  React 18                               │
│  ├─ Components (Business, Upload, etc.) │
│  ├─ Recharts (Visualization)            │
│  ├─ Axios (HTTP Client)                 │
│  └─ CSS (Styling)                       │
└─────────────────────────────────────────┘
                 │
┌─────────────────────────────────────────┐
│           APPLICATION LAYER             │
│                                         │
│  Flask (Python 3.11)                    │
│  ├─ REST API Endpoints                  │
│  ├─ Business Logic                      │
│  ├─ File Processing (Pandas)            │
│  └─ AI Integration (Anthropic SDK)      │
└─────────────────────────────────────────┘
                 │
┌─────────────────────────────────────────┐
│              DATA LAYER                 │
│                                         │
│  PostgreSQL 15                          │
│  ├─ SQLAlchemy ORM                      │
│  ├─ Businesses Table                    │
│  └─ Assessments Table                   │
└─────────────────────────────────────────┘
                 │
┌─────────────────────────────────────────┐
│          INFRASTRUCTURE LAYER           │
│                                         │
│  Docker & Docker Compose                │
│  ├─ Backend Container                   │
│  ├─ Frontend Container                  │
│  └─ Database Container                  │
└─────────────────────────────────────────┘
```

---

This architecture provides:
✅ Separation of Concerns
✅ Scalability
✅ Security
✅ Maintainability
✅ Easy Deployment
✅ High Availability
