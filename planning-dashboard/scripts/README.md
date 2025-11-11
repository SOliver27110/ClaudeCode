# Data Import Scripts

This folder contains tools to help you import your own feedback data into the dashboard.

## Files

- **`feedback-template.csv`** - Example CSV template showing the required format
- **`csv-to-json.py`** - Python script to convert CSV to JSON
- **`csv-converter.ts`** - TypeScript script to convert CSV directly to mockData.ts

## Quick Start

### Option 1: Using Python (Easiest)

1. Fill in your data using `feedback-template.csv` as a guide
2. Run the converter:
   ```bash
   python csv-to-json.py your-data.csv
   ```
3. This creates `planning-data.json`
4. Copy the content and replace the array in `/data/mockData.ts`

### Option 2: Using TypeScript

1. Fill in your data using `feedback-template.csv` as a guide
2. Install dependencies:
   ```bash
   npm install -D ts-node @types/node
   ```
3. Run the converter:
   ```bash
   npx ts-node csv-converter.ts your-data.csv
   ```
4. This automatically updates `/data/mockData.ts`

## CSV Format

Your CSV must include these columns:

**Application Details** (repeat for each feedback item):
- `application_id` - Unique ID (e.g., APP-2024-001)
- `application_reference` - Official reference (e.g., P/2024/0156)
- `application_title` - Short descriptive title
- `application_description` - Full description
- `applicant` - Name of applicant/company
- `status` - One of: `pending`, `under_review`, `approved`, `rejected`
- `submitted_date` - Date in YYYY-MM-DD format
- `decision_date` - Date in YYYY-MM-DD format (can be empty)
- `location_address` - Full street address
- `location_postcode` - Postcode/ZIP code
- `location_lat` - Latitude (optional, defaults to 51.5074)
- `location_lng` - Longitude (optional, defaults to -0.1278)
- `type` - Application type (e.g., Retail, Residential, Mixed Use)

**Feedback Details** (unique for each row):
- `feedback_author` - Name of person providing feedback
- `feedback_date` - Date in YYYY-MM-DD format
- `feedback_sentiment` - One of: `support`, `oppose`, `neutral`
- `feedback_comment` - The actual feedback text

## Example CSV

```csv
application_id,application_reference,application_title,applicant,status,submitted_date,location_address,location_postcode,type,feedback_author,feedback_date,feedback_sentiment,feedback_comment
APP-2024-001,P/2024/0156,New Library,City Council,under_review,2024-01-10,123 Main St,SW1A 1AA,Public,Jane Doe,2024-01-15,support,Great idea for the community!
APP-2024-001,P/2024/0156,New Library,City Council,under_review,2024-01-10,123 Main St,SW1A 1AA,Public,John Smith,2024-01-16,oppose,Too expensive for taxpayers
```

## Tips

1. **One row per feedback item** - If an application has 10 feedback comments, it needs 10 rows
2. **Repeat application details** - Copy the same application info for each feedback row
3. **Check your sentiments** - Must be exactly `support`, `oppose`, or `neutral` (lowercase)
4. **Date format** - Always use YYYY-MM-DD (e.g., 2024-01-15)
5. **Quotes in text** - If your comments contain commas, wrap them in double quotes

## Troubleshooting

**"Missing required column" error**
- Make sure your CSV has all required columns
- Check column names match exactly (including underscores)

**"Invalid status/sentiment" error**
- Check you're using valid values: status must be `pending`, `under_review`, `approved`, or `rejected`
- Sentiment must be `support`, `oppose`, or `neutral`

**"Invalid date format" error**
- Dates must be in YYYY-MM-DD format
- Leave `decision_date` empty if no decision yet

**Can't find coordinates?**
- Leave `location_lat` and `location_lng` empty - they'll default to London
- Or use [OpenStreetMap](https://nominatim.openstreetmap.org/) to look up coordinates

## After Converting

1. Restart your development server:
   ```bash
   npm run dev
   ```
2. Refresh your browser
3. Your data should now appear in the dashboard!

For more details, see `/DATA_IMPORT_GUIDE.md`
