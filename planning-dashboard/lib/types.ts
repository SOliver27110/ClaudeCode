export type ApplicationStatus = 'pending' | 'under_review' | 'approved' | 'rejected';

export type SentimentType = 'support' | 'oppose' | 'neutral';

export interface Location {
  lat: number;
  lng: number;
  address: string;
  postcode: string;
}

export interface Feedback {
  id: string;
  applicationId: string;
  author: string;
  date: string;
  sentiment: SentimentType;
  comment: string;
  isPublic: boolean;
}

export interface PlanningApplication {
  id: string;
  reference: string;
  title: string;
  description: string;
  applicant: string;
  status: ApplicationStatus;
  submittedDate: string;
  decisionDate: string | null;
  location: Location;
  type: string;
  feedback: Feedback[];
}

export interface SentimentSummary {
  support: number;
  oppose: number;
  neutral: number;
  total: number;
}
