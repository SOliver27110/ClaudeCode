# Planning Application Feedback Dashboard

A modern, interactive web application for viewing planning applications and analyzing public feedback.

## Features

- **Application List View**: Browse all planning applications with filtering by status
- **Detailed Application View**: View comprehensive details about each application
- **Public Feedback**: Read all public comments and feedback on applications
- **Sentiment Analysis**: Visual charts showing support, opposition, and neutral feedback
- **Interactive Charts**: Pie charts and bar charts for sentiment distribution
- **Map View**: Simple map representation showing application locations
- **Responsive Design**: Clean, professional UI built with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd ~/planning-dashboard
   ```

2. Install dependencies (already done):
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
planning-dashboard/
├── app/
│   ├── components/
│   │   ├── ApplicationCard.tsx       # Application list item
│   │   ├── ApplicationDetails.tsx    # Detailed application view
│   │   ├── FeedbackList.tsx          # Feedback comments display
│   │   ├── MapView.tsx               # Simple map view
│   │   └── SentimentChart.tsx        # Sentiment analysis charts
│   ├── layout.tsx                    # Root layout
│   ├── page.tsx                      # Main dashboard page
│   └── globals.css                   # Global styles
├── data/
│   └── mockData.ts                   # Sample planning applications data
├── lib/
│   └── types.ts                      # TypeScript type definitions
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Mock Data

The application includes 5 sample planning applications:

1. **Mixed-Use Development** - 45 residential units with commercial space (Under Review)
2. **New Supermarket Development** - 25,000 sq ft retail space (Pending)
3. **Historic Building Conversion** - 12 apartments in Grade II listed building (Approved)
4. **Residential Estate** - 85 homes development (Under Review)
5. **Solar Farm Development** - 50-acre renewable energy project (Pending)

Each application has 10-15 pieces of public feedback with varying sentiments (support, oppose, neutral).

## Features Breakdown

### Application List
- Filter by status (All, Pending, Under Review, Approved)
- Visual status indicators
- Quick sentiment overview
- Click to select and view details

### Application Details
- Complete application information
- Applicant details and submission dates
- Status indicators with icons
- Type and reference number

### Sentiment Analysis
- Summary statistics with percentages
- Interactive pie chart
- Comparative bar chart
- Color-coded sentiment indicators

### Feedback Section
- All public comments displayed
- Sentiment icons and labels
- Author and date information
- Color-coded by sentiment type

### Map View
- Simple visual representation
- Location coordinates
- External OpenStreetMap link
- Address and postcode display

## Customization

To add real data:

1. Replace mock data in `data/mockData.ts` with API calls
2. Update types in `lib/types.ts` if needed
3. Integrate a real mapping service (Google Maps, Mapbox, Leaflet)
4. Add authentication if required
5. Connect to a backend API

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## License

ISC

## Notes

- The map view is currently a simplified representation. For production use, integrate a proper mapping library.
- All data is currently mock data stored in the application.
- The application is fully responsive and works on mobile, tablet, and desktop devices.
