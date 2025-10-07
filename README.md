# Program Dashboard

A professional program tracking dashboard that connects to Google Sheets for real-time data updates.

## Features

- **Real-time Data**: Connects directly to Google Sheets for live data updates
- **Program Grouping**: Automatically groups tasks under their respective programs
- **Sorting**: Click any column header to sort (ascending → descending → reset)
- **Expand/Collapse**: Click program headers to expand or collapse task details
- **Professional UI**: Clean, modern interface with responsive design
- **Read-only**: All data is read-only except for expand/collapse functionality
- **Auto-refresh**: Manual refresh button to get latest data from Google Sheets

## Data Source

The dashboard connects to the Google Sheets document:
- **Sheet ID**: `1u5QU1aI2pDJgc5koh8cLoHpYPDwLSuwe0uun9uhPcRM`
- **Tab**: Programs
- **Columns**: Program, Tasks, Team, Priority, Program Owner, Task Owner, Status, ETA, Completion date, Document Links, Notes

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Make sure your Google Sheet is publicly accessible (View permissions for "Anyone with the link")

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

- **View Programs**: All programs are displayed with their tasks grouped underneath
- **Sort Data**: Click column headers to sort tasks within each program
- **Expand/Collapse**: Click the program header to show/hide task details
- **Refresh Data**: Click the "Refresh" button to get the latest data from Google Sheets
- **Filter by Team**: Use URL parameters like `?tab=Marketing` to filter by team

## Technical Details

- Built with Next.js 15 and React 19
- Uses Tailwind CSS for styling
- Fetches data from Google Sheets via CSV export
- Real-time updates when Google Sheet is modified
- Responsive design for all screen sizes

## Data Structure

The dashboard expects the following columns in your Google Sheet:
1. Program - Program name (used for grouping)
2. Tasks - Task description
3. Team - Team responsible for the task
4. Priority - P0, P1, or P2
5. Program Owner - Owner of the program
6. Task Owner - Owner of the specific task
7. Status - Current status of the task
8. ETA - Expected completion date
9. Completion date - Actual completion date
10. Document Links - Links to relevant documents
11. Notes - Additional notes

## Notes

- The Google Sheet must be publicly accessible for the dashboard to work
- Data updates are reflected immediately when you refresh the dashboard
- All editing should be done in the Google Sheet, not in the dashboard
- The dashboard is optimized for viewing and tracking, not for data entry
