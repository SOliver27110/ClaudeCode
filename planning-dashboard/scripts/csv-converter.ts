/**
 * CSV to Dashboard Data Converter
 *
 * This script converts CSV files containing planning application feedback
 * into the format needed by the dashboard.
 *
 * Required CSV columns:
 * - application_id
 * - application_reference
 * - application_title
 * - application_description
 * - applicant
 * - status (pending/under_review/approved/rejected)
 * - submitted_date (YYYY-MM-DD)
 * - location_address
 * - location_postcode
 * - location_lat (optional)
 * - location_lng (optional)
 * - type
 * - feedback_author
 * - feedback_date (YYYY-MM-DD)
 * - feedback_sentiment (support/oppose/neutral)
 * - feedback_comment
 */

import * as fs from 'fs';
import * as path from 'path';

interface CSVRow {
  application_id: string;
  application_reference: string;
  application_title: string;
  application_description: string;
  applicant: string;
  status: 'pending' | 'under_review' | 'approved' | 'rejected';
  submitted_date: string;
  decision_date?: string;
  location_address: string;
  location_postcode: string;
  location_lat?: string;
  location_lng?: string;
  type: string;
  feedback_author: string;
  feedback_date: string;
  feedback_sentiment: 'support' | 'oppose' | 'neutral';
  feedback_comment: string;
}

function parseCSV(csvContent: string): CSVRow[] {
  const lines = csvContent.split('\n');
  const headers = lines[0].split(',').map(h => h.trim());

  const rows: CSVRow[] = [];
  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;

    const values = lines[i].split(',').map(v => v.trim().replace(/^"|"$/g, ''));
    const row: any = {};
    headers.forEach((header, index) => {
      row[header] = values[index];
    });
    rows.push(row as CSVRow);
  }

  return rows;
}

function convertCSVToApplications(csvRows: CSVRow[]) {
  const applicationsMap = new Map();

  csvRows.forEach((row, index) => {
    if (!applicationsMap.has(row.application_id)) {
      applicationsMap.set(row.application_id, {
        id: row.application_id,
        reference: row.application_reference,
        title: row.application_title,
        description: row.application_description,
        applicant: row.applicant,
        status: row.status,
        submittedDate: row.submitted_date,
        decisionDate: row.decision_date || null,
        location: {
          lat: parseFloat(row.location_lat || '51.5074'),
          lng: parseFloat(row.location_lng || '-0.1278'),
          address: row.location_address,
          postcode: row.location_postcode,
        },
        type: row.type,
        feedback: [],
      });
    }

    const app = applicationsMap.get(row.application_id);
    app.feedback.push({
      id: `fb-${row.application_id}-${String(index).padStart(2, '0')}`,
      applicationId: row.application_id,
      author: row.feedback_author,
      date: row.feedback_date,
      sentiment: row.feedback_sentiment,
      comment: row.feedback_comment,
      isPublic: true,
    });
  });

  return Array.from(applicationsMap.values());
}

// Example usage:
export function convertCSVFile(csvFilePath: string) {
  const csvContent = fs.readFileSync(csvFilePath, 'utf-8');
  const csvRows = parseCSV(csvContent);
  const applications = convertCSVToApplications(csvRows);

  // Generate the TypeScript file
  const outputContent = `import { PlanningApplication } from '@/lib/types';

export const mockApplications: PlanningApplication[] = ${JSON.stringify(applications, null, 2)};
`;

  fs.writeFileSync(
    path.join(__dirname, 'mockData.ts'),
    outputContent
  );

  console.log(`✅ Converted ${applications.length} applications with ${csvRows.length} total feedback items`);
}

// Run if called directly
if (require.main === module) {
  const csvPath = process.argv[2] || './feedback-data.csv';
  convertCSVFile(csvPath);
}
