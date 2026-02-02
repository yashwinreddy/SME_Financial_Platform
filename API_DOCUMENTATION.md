# API Documentation - SME Financial Platform

## Base URL

```
Development: http://localhost:5000/api
Production: https://your-domain.com/api
```

## Authentication

Currently, the API does not require authentication. This will be added in future versions.

## Endpoints

### 1. Health Check

Check if the API is running.

**Endpoint:** `GET /health`

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2024-02-02T10:30:00.000Z"
}
```

**Status Codes:**
- `200 OK` - Service is healthy

---

### 2. Create Business

Create a new business profile.

**Endpoint:** `POST /businesses`

**Request Body:**
```json
{
  "name": "ABC Manufacturing Ltd",
  "industry": "Manufacturing",
  "size": "Small (11-50 employees)"
}
```

**Response:**
```json
{
  "id": 1,
  "name": "ABC Manufacturing Ltd",
  "industry": "Manufacturing",
  "message": "Business created successfully"
}
```

**Status Codes:**
- `201 Created` - Business created successfully
- `400 Bad Request` - Invalid input data

**Industry Options:**
- Manufacturing
- Retail
- Agriculture
- Services
- Logistics
- E-commerce
- Healthcare
- Technology
- Construction
- Food & Beverage
- Other

**Size Options:**
- Micro (1-10 employees)
- Small (11-50 employees)
- Medium (51-250 employees)

---

### 3. Get All Businesses

Retrieve all business profiles.

**Endpoint:** `GET /businesses`

**Response:**
```json
[
  {
    "id": 1,
    "name": "ABC Manufacturing Ltd",
    "industry": "Manufacturing",
    "size": "Small (11-50 employees)",
    "created_at": "2024-02-02T10:30:00.000Z"
  },
  {
    "id": 2,
    "name": "XYZ Retail Store",
    "industry": "Retail",
    "size": "Micro (1-10 employees)",
    "created_at": "2024-02-02T11:00:00.000Z"
  }
]
```

**Status Codes:**
- `200 OK` - Successfully retrieved businesses

---

### 4. Upload Financial Data

Upload financial data file for processing.

**Endpoint:** `POST /upload-financial-data`

**Content-Type:** `multipart/form-data`

**Request Parameters:**
- `file` (file) - Financial data file (CSV, XLSX, or PDF)
- `business_id` (form field) - ID of the business

**Response:**
```json
{
  "message": "File processed successfully",
  "records": 28,
  "data": [
    {
      "Category": "Revenue",
      "Amount": 1200000,
      "Type": "Income",
      "Date": "2024-01-31"
    },
    // ... first 5 records
  ]
}
```

**Status Codes:**
- `200 OK` - File processed successfully
- `400 Bad Request` - No file provided, invalid file type, or processing error
- `404 Not Found` - Business not found

**Supported File Types:**
- CSV (.csv)
- Excel (.xlsx)
- PDF (.pdf) - Text-based only

**File Size Limit:** 16MB

---

### 5. Assess Financial Health

Analyze financial data and generate comprehensive assessment.

**Endpoint:** `POST /assess-financial-health`

**Request Body:**
```json
{
  "business_id": 1,
  "financial_data": {
    "revenue": 10000000,
    "expenses": 7500000,
    "assets": 5000000,
    "liabilities": 2000000,
    "cash_flow": 100000,
    "net_profit": 2500000,
    "equity": 3000000
  }
}
```

**Response:**
```json
{
  "assessment_id": 1,
  "analysis": {
    "credit_score": 75,
    "risk_level": "Medium",
    "risk_factors": [
      "High operational expenses relative to revenue",
      "Limited cash reserves for unexpected costs"
    ],
    "cost_optimization": [
      "Renegotiate supplier contracts for better terms",
      "Implement energy-efficient practices to reduce utility costs",
      "Automate routine tasks to reduce labor costs"
    ],
    "working_capital": {
      "analysis": "Current working capital position shows adequate liquidity...",
      "recommendations": [
        "Reduce accounts receivable collection period by 10 days",
        "Negotiate extended payment terms with suppliers"
      ]
    },
    "financial_products": [
      {
        "product": "Working Capital Loan",
        "rationale": "To improve cash flow during seasonal fluctuations"
      },
      {
        "product": "Invoice Financing",
        "rationale": "Convert receivables to immediate cash"
      }
    ],
    "forecasting": {
      "revenue_trend": "Projected 15% growth based on current trajectory",
      "expense_trend": "Expenses expected to remain stable with minor increases",
      "key_insights": [
        "Strong Q4 performance expected",
        "Seasonal dip in Q1 anticipated"
      ]
    },
    "tax_optimization": [
      "Maximize Section 80C deductions",
      "Consider accelerated depreciation for equipment",
      "Review GST input tax credit claims"
    ],
    "industry_benchmarking": {
      "strengths": [
        "Above-average profit margin for the industry",
        "Strong asset base"
      ],
      "weaknesses": [
        "Lower inventory turnover than peers",
        "Higher debt-to-equity ratio"
      ],
      "opportunities": [
        "Market expansion potential in tier-2 cities",
        "Digital transformation opportunities"
      ]
    },
    "executive_summary": "ABC Manufacturing Ltd demonstrates solid financial health with a credit score of 75...",
    "action_items": [
      "Implement cost tracking system within 30 days",
      "Renegotiate top 3 supplier contracts",
      "Explore working capital financing options",
      "Set up monthly financial review meetings"
    ]
  }
}
```

**Status Codes:**
- `200 OK` - Assessment completed successfully
- `400 Bad Request` - Missing required fields
- `404 Not Found` - Business not found
- `500 Internal Server Error` - Analysis error

---

### 6. Get Business Assessments

Retrieve all assessments for a specific business.

**Endpoint:** `GET /assessments/{business_id}`

**Path Parameters:**
- `business_id` (integer) - ID of the business

**Response:**
```json
[
  {
    "id": 1,
    "credit_score": 75,
    "risk_level": "Medium",
    "created_at": "2024-02-02T10:30:00.000Z",
    "analysis": {
      // Full analysis object
    }
  },
  {
    "id": 2,
    "credit_score": 78,
    "risk_level": "Medium",
    "created_at": "2024-01-15T09:00:00.000Z",
    "analysis": {
      // Full analysis object
    }
  }
]
```

**Status Codes:**
- `200 OK` - Successfully retrieved assessments
- `404 Not Found` - Business not found

---

### 7. Quick Analysis (Demo)

Perform quick analysis without creating a business profile.

**Endpoint:** `POST /quick-analysis`

**Request Body:**
```json
{
  "business_name": "Sample Business",
  "industry": "Retail",
  "size": "Small",
  "revenue": 1000000,
  "expenses": 750000,
  "assets": 500000,
  "liabilities": 200000,
  "cash_flow": 100000
}
```

**Response:**
```json
{
  "credit_score": 72,
  "risk_level": "Medium",
  "risk_factors": [...],
  "cost_optimization": [...],
  "working_capital": {...},
  "financial_products": [...],
  "forecasting": {...},
  "tax_optimization": [...],
  "industry_benchmarking": {...},
  "executive_summary": "...",
  "action_items": [...]
}
```

**Status Codes:**
- `200 OK` - Analysis completed successfully
- `500 Internal Server Error` - Analysis error

---

## Error Responses

All endpoints return errors in the following format:

```json
{
  "error": "Description of the error"
}
```

**Common Error Status Codes:**
- `400 Bad Request` - Invalid input or missing required fields
- `404 Not Found` - Requested resource not found
- `500 Internal Server Error` - Server-side error

---

## Data Models

### Business

```typescript
{
  id: number;
  name: string;
  industry: string;
  size: string;
  created_at: string; // ISO 8601 datetime
}
```

### Financial Data

```typescript
{
  revenue: number;
  expenses: number;
  assets: number;
  liabilities: number;
  cash_flow: number;
  net_profit?: number;
  equity?: number;
}
```

### Assessment

```typescript
{
  id: number;
  business_id: number;
  financial_data: string; // JSON string
  analysis_results: string; // JSON string
  credit_score: number; // 0-100
  risk_level: "Low" | "Medium" | "High";
  recommendations: string; // JSON string
  created_at: string; // ISO 8601 datetime
}
```

### Analysis Result

```typescript
{
  credit_score: number; // 0-100
  risk_level: "Low" | "Medium" | "High";
  risk_factors: string[];
  cost_optimization: string[];
  working_capital: {
    analysis: string;
    recommendations: string[];
  };
  financial_products: Array<{
    product: string;
    rationale: string;
  }>;
  forecasting: {
    revenue_trend: string;
    expense_trend: string;
    key_insights: string[];
  };
  tax_optimization: string[];
  industry_benchmarking: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
  };
  executive_summary: string;
  action_items: string[];
}
```

---

## Rate Limits

Currently, there are no rate limits implemented. Future versions will include:
- **Free Tier**: 10 requests per minute
- **Professional**: 100 requests per minute
- **Enterprise**: Custom limits

---

## CORS Policy

The API allows requests from:
- `http://localhost:3000` (development)
- `http://localhost` (production frontend)
- Custom domains (configured in deployment)

---

## Examples

### Example 1: Complete Workflow

```javascript
// 1. Create Business
const createResponse = await fetch('http://localhost:5000/api/businesses', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Tech Startup Inc',
    industry: 'Technology',
    size: 'Small (11-50 employees)'
  })
});
const business = await createResponse.json();

// 2. Assess Financial Health
const assessResponse = await fetch('http://localhost:5000/api/assess-financial-health', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    business_id: business.id,
    financial_data: {
      revenue: 5000000,
      expenses: 4000000,
      assets: 2000000,
      liabilities: 800000,
      cash_flow: 50000
    }
  })
});
const assessment = await assessResponse.json();

// 3. Get Historical Assessments
const historyResponse = await fetch(`http://localhost:5000/api/assessments/${business.id}`);
const assessments = await historyResponse.json();
```

### Example 2: File Upload

```javascript
const formData = new FormData();
formData.append('file', fileInput.files[0]);
formData.append('business_id', '1');

const response = await fetch('http://localhost:5000/api/upload-financial-data', {
  method: 'POST',
  body: formData
});
const result = await response.json();
```

---

## Webhooks (Future Feature)

Future versions will support webhooks for:
- Assessment completion
- Risk level changes
- New financial product recommendations

---

## SDK Support (Planned)

Official SDKs planned for:
- JavaScript/TypeScript
- Python
- Java
- PHP

---

## Support

For API support:
- Documentation: This file
- Issues: GitHub Issues
- Email: api-support@sme-finance.com

---

## Changelog

### Version 1.0.0 (Current)
- Initial API release
- Business management endpoints
- Financial assessment endpoints
- File upload support

### Planned Updates
- Authentication & Authorization
- Rate limiting
- Webhooks
- Batch processing
- Advanced analytics endpoints

---

Last Updated: February 2024
