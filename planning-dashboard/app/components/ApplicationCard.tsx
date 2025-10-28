'use client';

import { PlanningApplication } from '@/lib/types';
import { getSentimentSummary } from '@/data/mockData';
import { Building2, Calendar, MapPin, User, FileText } from 'lucide-react';

interface ApplicationCardProps {
  application: PlanningApplication;
  onSelect: (id: string) => void;
  isSelected: boolean;
}

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  under_review: 'bg-blue-100 text-blue-800 border-blue-300',
  approved: 'bg-green-100 text-green-800 border-green-300',
  rejected: 'bg-red-100 text-red-800 border-red-300',
};

const statusLabels = {
  pending: 'Pending',
  under_review: 'Under Review',
  approved: 'Approved',
  rejected: 'Rejected',
};

export default function ApplicationCard({ application, onSelect, isSelected }: ApplicationCardProps) {
  const sentiment = getSentimentSummary(application.feedback);
  const supportPercentage = sentiment.total > 0
    ? Math.round((sentiment.support / sentiment.total) * 100)
    : 0;

  return (
    <div
      onClick={() => onSelect(application.id)}
      className={`bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer p-6 border-2 ${
        isSelected ? 'border-primary-500 ring-2 ring-primary-200' : 'border-transparent'
      }`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Building2 className="w-5 h-5 text-primary-600" />
            <span className="text-sm font-semibold text-gray-600">{application.reference}</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">{application.title}</h3>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[application.status]}`}>
          {statusLabels[application.status]}
        </span>
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{application.description}</p>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <MapPin className="w-4 h-4" />
          <span>{application.location.address}, {application.location.postcode}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <User className="w-4 h-4" />
          <span>{application.applicant}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4" />
          <span>Submitted: {new Date(application.submittedDate).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <FileText className="w-4 h-4" />
          <span>Type: {application.type}</span>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-gray-700">Public Feedback:</span>
          <span className="text-sm font-bold text-gray-900">{sentiment.total} comments</span>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-green-500 h-full transition-all"
              style={{ width: `${supportPercentage}%` }}
            />
          </div>
          <span className="text-sm font-semibold text-gray-700">{supportPercentage}% support</span>
        </div>
      </div>
    </div>
  );
}
