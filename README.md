# AI Vendor ROI Tool

A simple MVP to analyze the ROI of an AI vendor in a manufacturing context.

## Features

- **Upload Data**: Upload a CSV file with production data (before and after AI implementation).
- **Financial Analysis**: Calculates yield improvement, scrap reduction, and throughput changes.
- **ROI Recommendation**: Estimates annual financial impact and recommends "Renew", "Renegotiate", or "Cut".
- **Visualizations**: Simple charts and cards to display the metrics.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) with your browser.

4. Download the [sample.csv](http://localhost:3000/sample.csv) from the UI (or find it in `public/sample.csv`) to test.

## CSV Format

The CSV requires the following headers:
- `date`: ISO date string
- `ai_enabled`: 0 for before, 1 for after
- `units_processed`: Number
- `good_units`: Number
- `scrap_units`: Number
- `runtime_hours`: Number
