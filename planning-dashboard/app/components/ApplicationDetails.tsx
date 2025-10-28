'use client';

import { PlanningApplication } from '@/lib/types';
import { getSentimentSummary } from '@/data/mockData';
import { Building2, Calendar, User, FileText, CheckCircle, Clock, XCircle, AlertCircle } from 'lucide-react';
import FeedbackList from './FeedbackList';
import SentimentChart from './SentimentChart';
import MapView from './MapView';

interface ApplicationDetailsProps {
  application: PlanningApplication;
}

const statusConfig = {
  pending: {
    icon: Clock,
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-300',
    label: 'Pending Review',
  },
  under_review: {
    icon: AlertCircle,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-300',
    label: 'Under Review',
  },
  approved: {
    icon: CheckCircle,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-300',
    label: 'Approved',
  },
  rejected: {
    icon: XCircle,
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-300',
    label: 'Rejected',
  },
};

export default function ApplicationDetails({ application }: ApplicationDetailsProps) {
  const sentiment = getSentimentSummary(application.feedback);
  const config = statusConfig[application.status];
  const StatusIcon = config.icon;

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <Building2 className="w-8 h-8 text-primary-600" />
            <div>
              <h2 className="text-3xl font-bold text-gray-900">{application.title}</h2>
              <p className="text-gray-600 mt-1">Reference: {application.reference}</p>
            </div>
          </div>
          <div className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 ${config.borderColor} ${config.bgColor}`}>
            <StatusIcon className={`w-5 h-5 ${config.color}`} />
            <span className={`font-semibold ${config.color}`}>{config.label}</span>
          </div>
        </div>

        <div className="prose max-w-none">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
          <p className="text-gray-700 leading-relaxed">{application.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 pt-6 border-t border-gray-200">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <User className="w-5 h-5 text-gray-500 mt-0.5" />
              <div>
                <span className="text-sm font-semibold text-gray-600">Applicant</span>
                <p className="text-gray-900">{application.applicant}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-gray-500 mt-0.5" />
              <div>
                <span className="text-sm font-semibold text-gray-600">Type</span>
                <p className="text-gray-900">{application.type}</p>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-gray-500 mt-0.5" />
              <div>
                <span className="text-sm font-semibold text-gray-600">Submitted</span>
                <p className="text-gray-900">
                  {new Date(application.submittedDate).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
              </div>
            </div>
            {application.decisionDate && (
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-gray-500 mt-0.5" />
                <div>
                  <span className="text-sm font-semibold text-gray-600">Decision Date</span>
                  <p className="text-gray-900">
                    {new Date(application.decisionDate).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sentiment Chart */}
      <SentimentChart sentiment={sentiment} />

      {/* Map View */}
      <MapView location={application.location} />

      {/* Feedback List */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <FeedbackList feedback={application.feedback} />
      </div>
    </div>
  );
}
