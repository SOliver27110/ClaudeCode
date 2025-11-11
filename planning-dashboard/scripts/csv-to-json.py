#!/usr/bin/env python3
"""
CSV to Dashboard JSON Converter

Converts CSV feedback data to JSON format for the planning dashboard.

Usage:
    python csv-to-json.py input.csv output.json

CSV must have these columns:
- application_id
- application_reference
- application_title
- application_description
- applicant
- status (pending/under_review/approved/rejected)
- submitted_date (YYYY-MM-DD)
- decision_date (YYYY-MM-DD, optional)
- location_address
- location_postcode
- location_lat (optional, defaults to 51.5074)
- location_lng (optional, defaults to -0.1278)
- type
- feedback_author
- feedback_date (YYYY-MM-DD)
- feedback_sentiment (support/oppose/neutral)
- feedback_comment
"""

import csv
import json
import sys
from collections import defaultdict
from datetime import datetime


def parse_csv(csv_file):
    """Parse CSV file and return rows as dictionaries."""
    with open(csv_file, 'r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        return list(reader)


def validate_status(status):
    """Validate and normalize status."""
    valid_statuses = ['pending', 'under_review', 'approved', 'rejected']
    status = status.lower().strip()
    if status not in valid_statuses:
        raise ValueError(f"Invalid status: {status}. Must be one of {valid_statuses}")
    return status


def validate_sentiment(sentiment):
    """Validate and normalize sentiment."""
    valid_sentiments = ['support', 'oppose', 'neutral']
    sentiment = sentiment.lower().strip()
    if sentiment not in valid_sentiments:
        raise ValueError(f"Invalid sentiment: {sentiment}. Must be one of {valid_sentiments}")
    return sentiment


def validate_date(date_str):
    """Validate date format."""
    if not date_str or date_str.strip() == '':
        return None
    try:
        datetime.strptime(date_str, '%Y-%m-%d')
        return date_str
    except ValueError:
        raise ValueError(f"Invalid date format: {date_str}. Must be YYYY-MM-DD")


def convert_csv_to_applications(csv_rows):
    """Convert CSV rows to application data structure."""
    applications = {}
    feedback_counter = defaultdict(int)

    for row in csv_rows:
        app_id = row['application_id'].strip()

        # Create application if it doesn't exist
        if app_id not in applications:
            applications[app_id] = {
                'id': app_id,
                'reference': row['application_reference'].strip(),
                'title': row['application_title'].strip(),
                'description': row['application_description'].strip(),
                'applicant': row['applicant'].strip(),
                'status': validate_status(row['status']),
                'submittedDate': validate_date(row['submitted_date']),
                'decisionDate': validate_date(row.get('decision_date', '')),
                'location': {
                    'lat': float(row.get('location_lat', 51.5074)),
                    'lng': float(row.get('location_lng', -0.1278)),
                    'address': row['location_address'].strip(),
                    'postcode': row['location_postcode'].strip(),
                },
                'type': row['type'].strip(),
                'feedback': []
            }

        # Add feedback item
        feedback_counter[app_id] += 1
        feedback_id = f"fb-{app_id}-{feedback_counter[app_id]:02d}"

        applications[app_id]['feedback'].append({
            'id': feedback_id,
            'applicationId': app_id,
            'author': row['feedback_author'].strip(),
            'date': validate_date(row['feedback_date']),
            'sentiment': validate_sentiment(row['feedback_sentiment']),
            'comment': row['feedback_comment'].strip(),
            'isPublic': True
        })

    return list(applications.values())


def main():
    if len(sys.argv) < 2:
        print("Usage: python csv-to-json.py input.csv [output.json]")
        sys.exit(1)

    input_file = sys.argv[1]
    output_file = sys.argv[2] if len(sys.argv) > 2 else 'planning-data.json'

    try:
        print(f"Reading {input_file}...")
        csv_rows = parse_csv(input_file)

        print(f"Converting {len(csv_rows)} rows...")
        applications = convert_csv_to_applications(csv_rows)

        print(f"Writing to {output_file}...")
        with open(output_file, 'w', encoding='utf-8') as f:
            json.dump(applications, f, indent=2, ensure_ascii=False)

        total_feedback = sum(len(app['feedback']) for app in applications)
        print(f"\n✅ Success!")
        print(f"   Applications: {len(applications)}")
        print(f"   Total feedback: {total_feedback}")
        print(f"\nOutput saved to: {output_file}")

        # Print summary
        print("\n📊 Summary by status:")
        status_counts = defaultdict(int)
        for app in applications:
            status_counts[app['status']] += 1
        for status, count in sorted(status_counts.items()):
            print(f"   {status}: {count}")

        print("\n💬 Sentiment breakdown:")
        sentiment_counts = defaultdict(int)
        for app in applications:
            for fb in app['feedback']:
                sentiment_counts[fb['sentiment']] += 1
        for sentiment, count in sorted(sentiment_counts.items()):
            print(f"   {sentiment}: {count}")

    except FileNotFoundError:
        print(f"❌ Error: File '{input_file}' not found")
        sys.exit(1)
    except KeyError as e:
        print(f"❌ Error: Missing required column: {e}")
        print("\nRequired columns:")
        print("  application_id, application_reference, application_title,")
        print("  application_description, applicant, status, submitted_date,")
        print("  location_address, location_postcode, type,")
        print("  feedback_author, feedback_date, feedback_sentiment, feedback_comment")
        sys.exit(1)
    except ValueError as e:
        print(f"❌ Error: {e}")
        sys.exit(1)
    except Exception as e:
        print(f"❌ Unexpected error: {e}")
        sys.exit(1)


if __name__ == '__main__':
    main()
