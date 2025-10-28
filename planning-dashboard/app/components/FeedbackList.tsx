'use client';

import { Feedback } from '@/lib/types';
import { ThumbsUp, ThumbsDown, Minus, MessageSquare } from 'lucide-react';

interface FeedbackListProps {
  feedback: Feedback[];
}

const sentimentConfig = {
  support: {
    icon: ThumbsUp,
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    textColor: 'text-green-700',
    iconColor: 'text-green-600',
    label: 'Support',
  },
  oppose: {
    icon: ThumbsDown,
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    textColor: 'text-red-700',
    iconColor: 'text-red-600',
    label: 'Oppose',
  },
  neutral: {
    icon: Minus,
    bgColor: 'bg-gray-50',
    borderColor: 'border-gray-200',
    textColor: 'text-gray-700',
    iconColor: 'text-gray-600',
    label: 'Neutral',
  },
};

export default function FeedbackList({ feedback }: FeedbackListProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-6">
        <MessageSquare className="w-6 h-6 text-primary-600" />
        <h3 className="text-2xl font-bold text-gray-900">Public Feedback</h3>
        <span className="ml-auto text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
          {feedback.length} comments
        </span>
      </div>

      {feedback.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg border-2 border-dashed border-gray-300">
          <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-500">No feedback submitted yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {feedback.map((item) => {
            const config = sentimentConfig[item.sentiment];
            const Icon = config.icon;

            return (
              <div
                key={item.id}
                className={`${config.bgColor} border-l-4 ${config.borderColor} rounded-r-lg p-4 shadow-sm hover:shadow-md transition-shadow`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-full ${config.bgColor} border ${config.borderColor}`}>
                    <Icon className={`w-5 h-5 ${config.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-gray-900">{item.author}</span>
                        <span className={`text-xs font-semibold px-2 py-1 rounded ${config.textColor} bg-white border ${config.borderColor}`}>
                          {config.label}
                        </span>
                      </div>
                      <span className="text-sm text-gray-500">
                        {new Date(item.date).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    <p className="text-gray-700 leading-relaxed">{item.comment}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
