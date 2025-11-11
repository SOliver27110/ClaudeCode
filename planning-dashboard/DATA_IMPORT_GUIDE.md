# How to Add Your Own Feedback Data

This guide explains how to replace the mock data with your own planning application feedback.

## Understanding the Data Structure

Each planning application needs:
- **Application Details**: ID, reference, title, description, applicant, status, dates
- **Location**: Address, postcode, coordinates (lat/lng)
- **Feedback Items**: Author, date, sentiment (support/oppose/neutral), comment

## Method 1: Direct Edit (Small Datasets)

### Step 1: Open the data file
Edit `/planning-dashboard/data/mockData.ts`

### Step 2: Replace the applications array
Follow this structure:

```typescript
export const mockApplications: PlanningApplication[] = [
  {
    id: 'APP-2024-001',
    reference: 'P/2024/0156',
    title: 'Your Application Title',
    description: 'Full description of the planning application...',
    applicant: 'Company Name Ltd',
    status: 'pending', // Options: 'pending', 'under_review', 'approved', 'rejected'
    submittedDate: '2024-01-10',
    decisionDate: null, // or '2024-05-15' if decided
    location: {
      lat: 51.5074,
      lng: -0.1278,
      address: '123 High Street',
      postcode: 'SW1A 1AA',
    },
    type: 'Mixed Use', // e.g., 'Retail', 'Residential', 'Commercial'
    feedback: [
      {
        id: 'fb-001-01',
        applicationId: 'APP-2024-001',
        author: 'John Doe',
        date: '2024-01-15',
        sentiment: 'support', // Options: 'support', 'oppose', 'neutral'
        comment: 'I support this application because...',
        isPublic: true,
      },
      // Add more feedback items...
    ]
  },
  // Add more applications...
];
```

## Method 2: CSV Import (Recommended for Large Datasets)

### Step 1: Prepare your CSV file

Use the template: `/planning-dashboard/scripts/feedback-template.csv`

**Required columns:**
- `application_id` - Unique ID (e.g., APP-2024-001)
- `application_reference` - Official reference (e.g., P/2024/0156)
- `application_title` - Short title
- `application_description` - Full description
- `applicant` - Name of applicant/company
- `status` - One of: pending, under_review, approved, rejected
- `submitted_date` - Format: YYYY-MM-DD
- `decision_date` - Format: YYYY-MM-DD (leave empty if no decision)
- `location_address` - Full address
- `location_postcode` - Postcode
- `location_lat` - Latitude (optional, defaults to 51.5074)
- `location_lng` - Longitude (optional, defaults to -0.1278)
- `type` - Application type (e.g., Retail, Residential)
- `feedback_author` - Name of person giving feedback
- `feedback_date` - Format: YYYY-MM-DD
- `feedback_sentiment` - One of: support, oppose, neutral
- `feedback_comment` - The feedback text

### Step 2: Convert CSV to TypeScript

```bash
cd planning-dashboard
npm install -D @types/node ts-node
npx ts-node scripts/csv-converter.ts path/to/your-data.csv
```

This will generate the data file automatically!

## Method 3: Spreadsheet Template (Excel/Google Sheets)

### Using Excel or Google Sheets:

1. Create a spreadsheet with these columns:

| application_id | application_reference | application_title | applicant | status | submitted_date | location_address | location_postcode | type | feedback_author | feedback_date | feedback_sentiment | feedback_comment |
|---|---|---|---|---|---|---|---|---|---|---|---|---|

2. Fill in your data (one row per feedback item)
3. For applications with multiple feedback items, repeat the application details on each row
4. Export as CSV
5. Use Method 2 above to convert to TypeScript

## Method 4: JSON Import

If you have data in JSON format already:

```json
[
  {
    "id": "APP-2024-001",
    "reference": "P/2024/0156",
    "title": "Mixed-Use Development",
    "description": "...",
    "applicant": "Company Ltd",
    "status": "pending",
    "submittedDate": "2024-01-10",
    "decisionDate": null,
    "location": {
      "lat": 51.5074,
      "lng": -0.1278,
      "address": "123 High Street",
      "postcode": "SW1A 1AA"
    },
    "type": "Mixed Use",
    "feedback": [
      {
        "id": "fb-001-01",
        "applicationId": "APP-2024-001",
        "author": "John Doe",
        "date": "2024-01-15",
        "sentiment": "support",
        "comment": "Great project!",
        "isPublic": true
      }
    ]
  }
]
```

Save as `your-data.json` and import it in `mockData.ts`:

```typescript
import rawData from './your-data.json';
export const mockApplications: PlanningApplication[] = rawData;
```

## Method 5: Connect to Database/API (Advanced)

For real-time data, replace the static import in `/planning-dashboard/app/page.tsx`:

```typescript
'use client';

import { useState, useEffect } from 'react';
import { PlanningApplication } from '@/lib/types';

export default function Home() {
  const [applications, setApplications] = useState<PlanningApplication[]>([]);

  useEffect(() => {
    // Fetch from your API
    fetch('https://your-api.com/planning-applications')
      .then(res => res.json())
      .then(data => setApplications(data));
  }, []);

  // Rest of your component...
}
```

## Tips for Coding Feedback

### Sentiment Classification
- **Support**: Positive comments, agrees with application, wants it approved
- **Oppose**: Negative comments, objects to application, wants it rejected
- **Neutral**: Mixed feelings, neither clearly for nor against

### Example Keywords for Coding:
- **Support**: support, approve, excellent, needed, positive, benefit, welcome, good idea
- **Oppose**: oppose, object, reject, unacceptable, concerned, inappropriate, against
- **Neutral**: mixed, concerned but, understand but, conditional, more information needed

### Data Quality Checklist:
- [ ] Each application has a unique ID
- [ ] All dates are in YYYY-MM-DD format
- [ ] Status is one of: pending, under_review, approved, rejected
- [ ] Sentiment is one of: support, oppose, neutral
- [ ] Each feedback item has an author and comment
- [ ] Application IDs in feedback match application IDs

## Getting Coordinates (lat/lng)

If you need to get coordinates for addresses:
1. Use [OpenStreetMap Nominatim](https://nominatim.openstreetmap.org/)
2. Or use Google Maps: right-click on location → "What's here?" → copy coordinates
3. Or leave blank and the converter will use default London coordinates

## After Updating Data

1. Save your changes
2. Restart the development server:
   ```bash
   npm run dev
   ```
3. Refresh your browser

## Need Help?

Common issues:
- **"Cannot find module"** - Make sure file paths are correct
- **"Type error"** - Check your data matches the TypeScript types
- **"Nothing showing"** - Check browser console for errors

---

For questions, check the README.md or create an issue on GitHub.
