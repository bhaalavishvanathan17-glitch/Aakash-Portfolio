# Health Insurance Dashboard

An interactive Power BI dashboard for exploring health insurance plan data — premiums, deductibles, out-of-pocket maximums, and rating areas, with filters by plan, county, and state.

![Dashboard Preview](screenshots/dashboard-health.png)

## Features

- **Plan filter** — dropdown to filter the entire dashboard by `PLAN_ID`
- **Plan details panel** — Plan ID, County, First Issuer Name, and Rating Area for the selected plan
- **Key stats cards** — Age, Metal Level, Tobacco use, Monthly Premium, Deductible, and Pocket Max
- **Monthly Premium** — bar chart comparing premiums across plans
- **Deductible by Country** — scatter comparing deductible vs. out-of-pocket max by county
- **Rating Area by State** — donut chart showing rating area distribution
- **Monthly vs Deductible** — pie chart comparing monthly premium share to deductible
- **Pocket Max vs Country** — bar chart of out-of-pocket max by county
- **Age vs Pocket Max** — scatter plot exploring the relationship between age and out-of-pocket max

## Tech Stack

- **Power BI** (`HEALTH.pbix`) — dashboard and data modeling
- Data source: health insurance plan-level dataset (CSV/Excel — see `/data`)

## Getting Started

### Prerequisites

- [Power BI Desktop](https://powerbi.microsoft.com/desktop/) (free) — Windows only

### Setup

1. Clone the repository
```bash
   git clone https://github.com/Akaashviz/Health-dashboard/edit/main/README.md
   cd health-insurance-dashboard
```
2. Open `Health_Insurance_Dashboard.pbix` in Power BI Desktop
3. If prompted, update the data source path to point to the dataset in `/data`
4. Click **Refresh** to load the latest data

## Project Structure
