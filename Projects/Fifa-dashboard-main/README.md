# FIFA 2022 Dashboard

An interactive Power BI dashboard for exploring team-level statistics from the FIFA 2022 World Cup — games played, wins/losses/draws, goals, points, win rate by position, and more, with a per-country drill-down view.

![Dashboard Preview](screenshots/fifa dashboard.png)

## Features

- **Team selector** — quick-access buttons to switch between countries (Argentina, Australia, Belgium, Brazil, Cameroon, Canada, Costa Rica, Croatia, France, and more)
- **Key stats cards** — Games Played, Win, Loss, Draw, and Points for the selected team
- **Win by Position** — bar chart comparing win totals across all competing teams
- **Goals and Played** — combo chart comparing goals scored vs. games played per team
- **Overall Goals** — donut chart breaking down goal share (for, against, etc.)
- **Team Captain** — captain photo and profile for the selected team
- **Position / Goal / Goal Against** table — quick reference stats table
- **Win and Loss by Teams** — scatter plot comparing win/loss counts across teams
- **Flag display** — national flag of the selected team

## Tech Stack

- **Power BI** (`fifa original.pbix`) — dashboard and data modeling
- Data source: FIFA 2022 World Cup match/team statistics (CSV/Excel — see `/data`)

## Getting Started

### Prerequisites

- [Power BI Desktop](https://powerbi.microsoft.com/desktop/) (free) — Windows only

### Setup

1. Clone the repository
```bash
   git clone https://github.com/Akaashviz/Fifa-dashboard/edit/main/README.md
   cd fifa-2022-dashboard
```
2. Open `FIFA_2022_Dashboard.pbix` in Power BI Desktop
3. If prompted, update the data source path to point to the dataset in `/data`
4. Click **Refresh** to load the latest data

## Project Structure
