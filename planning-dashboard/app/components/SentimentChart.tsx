'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { SentimentSummary } from '@/lib/types';
import { TrendingUp } from 'lucide-react';

interface SentimentChartProps {
  sentiment: SentimentSummary;
}

const COLORS = {
  support: '#10b981',
  oppose: '#ef4444',
  neutral: '#6b7280',
};

export default function SentimentChart({ sentiment }: SentimentChartProps) {
  const pieData = [
    { name: 'Support', value: sentiment.support, color: COLORS.support },
    { name: 'Oppose', value: sentiment.oppose, color: COLORS.oppose },
    { name: 'Neutral', value: sentiment.neutral, color: COLORS.neutral },
  ].filter(item => item.value > 0);

  const barData = [
    { sentiment: 'Support', count: sentiment.support, fill: COLORS.support },
    { sentiment: 'Oppose', count: sentiment.oppose, fill: COLORS.oppose },
    { sentiment: 'Neutral', count: sentiment.neutral, fill: COLORS.neutral },
  ];

  const supportPercentage = sentiment.total > 0
    ? ((sentiment.support / sentiment.total) * 100).toFixed(1)
    : 0;
  const opposePercentage = sentiment.total > 0
    ? ((sentiment.oppose / sentiment.total) * 100).toFixed(1)
    : 0;
  const neutralPercentage = sentiment.total > 0
    ? ((sentiment.neutral / sentiment.total) * 100).toFixed(1)
    : 0;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-6 h-6 text-primary-600" />
        <h3 className="text-2xl font-bold text-gray-900">Sentiment Analysis</h3>
      </div>

      {sentiment.total === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p>No feedback data available</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Summary Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="text-3xl font-bold text-green-700">{sentiment.support}</div>
              <div className="text-sm text-green-600 font-semibold mt-1">Support</div>
              <div className="text-xs text-green-600 mt-1">{supportPercentage}%</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg border border-red-200">
              <div className="text-3xl font-bold text-red-700">{sentiment.oppose}</div>
              <div className="text-sm text-red-600 font-semibold mt-1">Oppose</div>
              <div className="text-xs text-red-600 mt-1">{opposePercentage}%</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="text-3xl font-bold text-gray-700">{sentiment.neutral}</div>
              <div className="text-sm text-gray-600 font-semibold mt-1">Neutral</div>
              <div className="text-xs text-gray-600 mt-1">{neutralPercentage}%</div>
            </div>
          </div>

          {/* Pie Chart */}
          <div>
            <h4 className="text-lg font-semibold text-gray-700 mb-4 text-center">Distribution</h4>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(props: any) => {
                    const { name, percent } = props;
                    return `${name}: ${(percent * 100).toFixed(0)}%`;
                  }}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart */}
          <div>
            <h4 className="text-lg font-semibold text-gray-700 mb-4 text-center">Comparison</h4>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="sentiment" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}
