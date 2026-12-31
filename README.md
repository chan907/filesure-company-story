# FileSure – Company Story

An interactive company intelligence dashboard that transforms structured corporate filing records into an understandable company story, financial insights, chronological events, and data-quality observations.

## Overview

FileSure Company Story helps users understand a company's history and financial performance without manually reviewing every filing.

The application processes company filing data and presents the results through a dashboard with separate sections for company storytelling, financial analysis, timeline exploration, filing search, and data-quality analysis.

**Company analysed:** Tarangini Packaging Private Limited

## Key Features

### 1. Dashboard Overview
- Company overview and key metrics.
- Total filing records and available financial years.
- Latest available revenue and profit.
- Quick navigation to all major sections.

### 2. Company Story
- Generates a concise company narrative from available filing information.
- Highlights important financial developments.
- Explains significant changes in company performance.

### 3. Financial Analysis
- Revenue and profit visualisations.
- Financial-year-wise performance.
- Currency normalisation into Indian Rupees (INR).
- Preservation of negative profit values.

### 4. Company Timeline
- Presents important filing events chronologically.
- Helps users understand the company's recorded history.

### 5. Filing Register
- Search company filing records.
- Filter by filing type and financial year.
- Identify duplicate and revised records.
- Review filing information in a structured table.

### 6. Data Quality and Anomalies
- Detects potential data inconsistencies.
- Identifies duplicate filing identifiers.
- Highlights missing financial information and other configured anomalies.
- Displays explanations and handling decisions for detected issues.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Type safety |
| Vite | Development and build tooling |
| Tailwind CSS | Responsive styling |
| React Router | Dashboard navigation |
| Recharts | Financial visualisations |
| Lucide React | Interface icons |
| Vitest | Automated unit testing |

## Project Structure

```text
filesure-company-story/
├── public/
│   └── data/
│       └── filings.json
├── src/
│   ├── components/
│   │   ├── CompanyStory.tsx
│   │   ├── CompanyTimeline.tsx
│   │   ├── FilingRegister.tsx
│   │   ├── FinancialCharts.tsx
│   │   └── Sidebar.tsx
│   ├── layouts/
│   │   └── DashboardLayout.tsx
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── CompanyStoryPage.tsx
│   │   ├── FinancialAnalysis.tsx
│   │   ├── TimelinePage.tsx
│   │   ├── FilingRegisterPage.tsx
│   │   └── DataQualityPage.tsx
│   ├── services/
│   │   └── dataLoader.ts
│   ├── types/
│   │   ├── filings.ts
│   │   └── dashboard.ts
│   ├── utils/
│   │   ├── anomalyDetection.ts
│   │   ├── companyStory.ts
│   │   ├── financialCalculations.ts
│   │   └── financialCalculations.test.ts
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd filesure-company-story
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite.

## Testing

The project uses Vitest for automated unit testing of financial calculation logic.

Run:

```bash
npm test
```

The current financial calculation test suite contains 14 tests covering:

- Rupees, lakhs and crores conversion.
- Unit normalisation.
- Invalid currency units.
- Invalid numeric values.
- Revised filing selection.
- Multiple revisions.
- Financial-year sorting.
- Negative profit preservation.
- Missing and invalid financial data.

## Production Build

Generate the production build:

```bash
npm run build
```

Run the production preview locally:

```bash
npm run preview
```

## Architecture and Data Handling

The application loads the supplied company filing dataset and processes it through dedicated utility modules.

- `dataLoader.ts` loads the company filing dataset.
- `financialCalculations.ts` normalises financial values and prepares financial records.
- `anomalyDetection.ts` identifies configured data-quality issues.
- `companyStory.ts` generates narrative insights from processed company information.
- React pages present the processed data through reusable components.

Page-level lazy loading is used to reduce the initial JavaScript bundle size.

## Data Quality Considerations

Detected anomalies are presented as observations requiring interpretation. A detected anomaly does not automatically establish that a filing is incorrect or fraudulent.

Financial calculations and narrative insights depend on the supplied dataset and the implemented validation rules. Where reference data is unavailable, the application should distinguish unverified information from confirmed information.

## Deployment

The application can be deployed using Vercel or another platform supporting Vite-based React applications.

For deployment, configure the project with:

- Build command: `npm run build`
- Output directory: `dist`

## Project Purpose

This project was developed as part of the FileSure AI Builder Intern technical assignment.

Its objective is to demonstrate how AI-assisted development, structured data processing, financial analysis, and thoughtful user-interface design can make complex company filing information easier to understand.

---

**Built with React, TypeScript and Vite.**